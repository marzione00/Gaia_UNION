---
id: m02
titolo: Distributivity does the sums
sottotitolo: [sottotitolo] Field chapter at an automatic weather station, where a technician has to work out by hand the areas of panels and frames, to see how the distributive property generates the product of two polynomials, where the special products come from and how Pascal’s triangle gives the powers of a binomial
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:stazione
concetti: distributive property; operations with monomials and polynomials; notable products; Pascal's triangle and powers of a binomial; identity and checking by expansion
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraph “Distributivity generates products”; B. Pascal, Traité du triangle arithmétique, Paris, 1665; N. Tartaglia, General trattato di numeri et misure, Venice, 1556
c-te: Teq-273.15
c-gh: Tc-te
c-fr: (1.2+0.2)^2-1.2^2
c-fr2: 4*1.2*0.1+4*0.1^2
---
## [tit] A broken calculator {#stazione}

The Statio tempestatum Paar works on its own on an islet north of the lagoon, and the technicians of {{colonia}} visit it once a month. It records a mean ground temperature of {{Tc|0}} °C and a pressure of {{pBar|2}} bar; the greenhouse effect of such a dense atmosphere raises the temperature by about {{gh|0}} degrees above the radiative equilibrium value, which would be around {{te|0}} °C. This time Ermanno Castelvetro is accompanied by Lucilla Arcangeli, who has to write a report for school. The job is to replace the solar panels damaged by the last storm and to remake the protective frames.

The calculator in the maintenance kit has got wet and will not turn on. Ermanno stays calm: for the day’s calculations paper, a pencil and a property that Lucilla has known since primary school are enough.

## [tit] From distributivity to the product of polynomials {#distributiva}

The distributive property says that multiplying a number by a sum is the same as multiplying it by each addend and adding: $a(b+c)=ab+ac$. Applied twice, it gives the rule for multiplying two polynomials: multiply every term of the first by every term of the second, then collect like terms. For example
$$(x+2)(x+3)=x(x+3)+2(x+3)=x^2+3x+2x+6=x^2+5x+6.$$
There are four partial products, because each of the two polynomials has two terms. A rectangular panel with sides $x+2$ and $x+3$ is divided into four smaller rectangles: a square $x$ by $x$, two rectangles $x$ by 3 and $x$ by 2, and a small rectangle 2 by 3. The sum of the four areas is exactly $x^2+3x+2x+6$. The drawing holds for positive lengths, while the algebraic equality holds for every real number $x$, because the distributive property holds for all numbers.

The number of partial products grows with the number of terms: a trinomial times a trinomial gives nine. It is then best to organise the calculation in a table, with the terms of one polynomial along the rows and those of the other along the columns, and to fill each cell with the corresponding product. The degree of the product is the sum of the degrees of the factors: $(2x^2-x+1)(x^3+4)$ has degree five, because the term of highest degree is $2x^2\cdot x^3=2x^5$, and no other partial product can cancel it.

## [tit] The square of a binomial {#quadrato}

The frames of the station’s panels are square: a square panel of side $a$ is edged by a strip of width $b$ on two sides, and the whole forms a square of side $a+b$. The total area is
$$(a+b)^2=(a+b)(a+b)=a^2+ab+ba+b^2=a^2+2ab+b^2.$$
The term $2ab$ counts the two rectangles of the strip, each with area $ab$, and the small square $b^2$ is the corner. Forgetting the double product is the most common mistake in algebra, and a single example is enough to unmask it: $(1+1)^2=4$, while $1^2+1^2=2$. The square of a difference is obtained by replacing $b$ with $-b$:
$$(a-b)^2=a^2-2ab+b^2.$$

With these formulas Ermanno works out in his head the squares he needs. An area of $103^2$ square centimetres becomes $(100+3)^2=10{,}000+600+9=10{,}609$; an area of $98^2$ becomes $(100-2)^2=10{,}000-400+4=9604$. Lucilla checks with long multiplication and finds the same numbers, taking three times as long. The method works because 100 is a number whose square is known without calculation, and the same holds for any multiple of ten.

::: figura calcolo-math-c02
{"w":420,"h":330,"items":[{"t":"poly","pts":[[90,40],[265,40],[265,215],[90,215]],"c":"body","close":1,"w":2},{"t":"text","p":[177.5,133.5],"s":"a²","c":"ax","size":20,"a":"middle","i":true},{"t":"poly","pts":[[265,40],[345,40],[345,215],[265,215]],"c":"force","close":1,"w":2},{"t":"text","p":[305,133.5],"s":"ab","c":"ax","size":20,"a":"middle","i":true},{"t":"poly","pts":[[90,215],[265,215],[265,295],[90,295]],"c":"force","close":1,"w":2},{"t":"text","p":[177.5,261],"s":"ab","c":"ax","size":20,"a":"middle","i":true},{"t":"poly","pts":[[265,215],[345,215],[345,295],[265,295]],"c":"force3","close":1,"w":2},{"t":"text","p":[305,261],"s":"b²","c":"ax","size":17,"a":"middle","i":true},{"t":"text","p":[177.5,28],"s":"a","c":"muted","size":17,"a":"middle","i":true},{"t":"text","p":[72,132.5],"s":"a","c":"muted","size":17,"a":"middle","i":true},{"t":"text","p":[305,28],"s":"b","c":"muted","size":17,"a":"middle","i":true},{"t":"text","p":[72,260],"s":"b","c":"muted","size":17,"a":"middle","i":true},{"t":"text","p":[217.5,321],"s":"(a + b)² = a² + 2ab + b²","c":"ax","size":15,"a":"middle"}]}
---
The square of side $a+b$ is divided into a square $a^2$, two rectangles $ab$ and a square $b^2$. The two regions $ab$ are the double product.
:::

## [tit] Sum times difference {#differenza}

Another product turns up often:
$$(a+b)(a-b)=a^2-ab+ab-b^2=a^2-b^2.$$
The two mixed products cancel, and the difference of the squares is left. Ermanno makes clever use of it: $49\cdot51=(50-1)(50+1)=2500-1=2499$, and $97\cdot103=(100-3)(100+3)=10{,}000-9=9991$. The rule works whenever two numbers are symmetric about a number whose square is easy to know.

The product also has a geometric interpretation, for $a>b>0$. From a square of side $a$ a small square of side $b$ is removed at one corner; the figure that remains is cut into two rectangles which, put back together, form a rectangle with sides $a+b$ and $a-b$. The areas coincide, and it is the same identity read with a pair of scissors.

## [tit] Special products in disguise {#travestiti}

In real calculations the special products rarely turn up with the letters $a$ and $b$. The square $(3x-2y)^2$ is the square of a difference with $a=3x$ and $b=2y$, and equals $9x^2-12xy+4y^2$: the double product is $2\cdot3x\cdot2y$, and anyone who works it out as $2\cdot3\cdot2$ has forgotten the letters. The product $(x^2-3)(x^2+3)$ is a sum times a difference with $a=x^2$, and equals $x^4-9$. The square of a trinomial is obtained as the square of a binomial in which one of the two terms is itself a sum: setting $a+b=s$, we have $(s+c)^2=s^2+2sc+c^2$, and expanding
$$(a+b+c)^2=a^2+b^2+c^2+2ab+2ac+2bc.$$
There are three double products, one for each pair of terms. Recognising the structure before starting saves lines of calculation and reduces sign errors, because a known formula is expanded instead of multiplying term by term.

## [tit] The cube of a binomial and the triangle {#cubo}

The cubic tanks of the station call for the cube of a binomial. Multiplying the square by one more factor $a+b$:
$$(a+b)^3=(a^2+2ab+b^2)(a+b)=a^3+3a^2b+3ab^2+b^3.$$
Replacing $b$ with $-b$ gives the cube of a difference, $(a-b)^3=a^3-3a^2b+3ab^2-b^3$, with alternating signs: the odd powers of $-b$ are negative, the even ones positive. A cubic tank with a side of 2 m and walls 0.1 m thick has an internal volume of $(2-0.2)^3$ cubic metres, and the formula allows it to be worked out as $8-2.4+0.24-0.008=5.832$.\n\nThe coefficients 1, 3, 3, 1 have a regularity that is easier to see when the coefficients of the successive powers are written in rows:

| $n$ | coefficients of $(a+b)^n$ |
|---|---|
| 0 | 1 |
| 1 | 1 1 |
| 2 | 1 2 1 |
| 3 | 1 3 3 1 |
| 4 | 1 4 6 4 1 |
| 5 | 1 5 10 10 5 1 |

Every row begins and ends with 1, and every number inside is the sum of the two numbers above it in the previous row: the 6 in the fourth row comes from $3+3$, the 10 in the fifth from $4+6$. The reason is distributivity: multiplying $(a+b)^3$ by $a+b$, the term $a^2b^2$ is obtained in two ways, from $3a^2b\cdot b$ and from $3ab^2\cdot a$, and the two coefficients are added.

In Italy the table is called Tartaglia’s triangle, after the mathematician from Brescia Niccolò Fontana, known as Tartaglia, who published it in the General trattato di numeri et misure of 1556. In France and in English-speaking countries it is called Pascal’s triangle, after the Traité du triangle arithmétique by Blaise Pascal, which came out in 1665. The table was however known much earlier in Persia, in China and in India: a Chinese mathematician, Yang Hui, illustrated it in 1261, and the Chinese tradition attributes it to an even earlier author. The chapter on combinatorics will explain the meaning of its numbers, which count the ways of choosing some objects from a group.

With the triangle one can write at once $(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4$, and work out $11^4=(10+1)^4=10{,}000+4000+600+40+1=14{,}641$. Lucilla notices that the digits of $11^4$ are exactly the numbers in the fourth row.

## [tit] The area of a frame {#cornice}

The first real calculation of the day concerns the frames. Each square panel has a side of 1.2 m and has to be edged by a frame 0.1 m wide on all four sides. The outer square therefore has a side of $1.2+2\cdot0.1=1.4$ m, and the area of the frame is the difference between the outer square and the panel:
$$1.4^2-1.2^2\approx{{fr|2}}\ \text{m}^2.$$
Ermanno prefers a general formula. With panel side $a$ and frame width $b$, the area of the frame is
$$(a+2b)^2-a^2=a^2+4ab+4b^2-a^2=4ab+4b^2.$$
The term $4ab$ counts the four strips along the sides, the term $4b^2$ the four small squares in the corners. With $a=1.2$ and $b=0.1$ we find again $0.48+0.04$, that is about {{fr2|2}} square metres. The formula also shows that, if the width of the frame is doubled, the area more than doubles, because the term $4b^2$ is multiplied by four. For the station’s twenty-four frames Lucilla multiplies by 24 and obtains the material to order from the store.

## [tit] Identities and checks {#verifica}

An equality between two expressions that holds for every value of the letters is called an identity. The special products are identities, and this is proved by expanding one side until the other is obtained. Substituting a number is a useful but incomplete check. The false equality $(x+1)^2=x^2+1$ is true for $x=0$, and a check made only with zero would let it pass; with $x=1$, however, it gives $4=2$, and it falls. An equality that is true for one value may be false for the others; an identity requires the expansion, or an argument that holds for every value.

Ermanno has a rule for numerical checks: never use 0 or 1, which make too many different expressions equal, because $0^n=0$ and $1^n=1$ for every $n$. A number such as 2 or 3, which brings out the coefficients, is better.

## What remains {#bilancio}

At the end of the day Lucilla has filled in a table of panels and frames with some fifteen areas, all worked out by hand. In her report she writes that distributivity generates every product of polynomials, that the special products are particular cases to be recognised at a glance, and that Pascal’s triangle gives the coefficients of any power of a binomial. She adds a sentence of Ermanno’s: formulas save time only for those who know where they come from, because only they notice when one of them is used badly. Before leaving, Ermanno puts up in the station a laminated sheet with the special products and the first six rows of the triangle, hung next to the electrical panel, for the next technician who finds the calculator wet. At the bottom of the sheet Lucilla adds in pencil the numerical check with 2.

## Check questions {#controllo}

::: esercizio [blocco] Expanding in order [medio]
Expand $(2x-3)(x^2+x-4)$ and state the degree of the result.
>>> soluzione
The six partial products are $2x^3$, $2x^2$, $-8x$, $-3x^2$, $-3x$, $12$. Collecting terms: $2x^3-x^2-11x+12$, of degree three. The check with $x=2$ gives $1\cdot2=2$ on the left and $16-4-22+12=2$ on the right.
:::

::: esercizio [blocco] Special products in your head [medio]
Work out $61^2$, $39^2$ and $62\cdot58$ in your head, writing down the special product you used.
>>> soluzione
$61^2=(60+1)^2=3600+120+1=3721$; $39^2=(40-1)^2=1600-80+1=1521$; $62\cdot58=(60+2)(60-2)=3600-4=3596$.
:::

::: esercizio [blocco] The fifth row [medio]
Use the triangle to expand $(x-1)^5$.
>>> soluzione
The coefficients are 1, 5, 10, 10, 5, 1, with alternating signs because $b=-1$: $x^5-5x^4+10x^3-10x^2+5x-1$. The check with $x=2$ gives 1 on the left and $32-80+80-40+10-1=1$ on the right.
:::
