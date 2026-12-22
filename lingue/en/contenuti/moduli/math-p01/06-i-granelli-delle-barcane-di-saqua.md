---
id: m06
titolo: The grains of the Saqua barchans
sottotitolo: How many questions with a yes or no answer are needed to identify a single grain in a dune? An estimate of the number of grains with powers of ten, the logarithm to base 2 that reduces an enormous uncertainty to a few questions, the time of the towers of Hanoi with sixty-four discs and the growth of the Catalan numbers
tipo: stima
livello: applica
minuti: 35
luogo: raro:barcane
concetti: decision tree and lower bound; binary search and order of the cost; towers of Hanoi and optimality; Catalan numbers
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs “Trovare un numero con poche domande” and “Parentesi, cammini e alberi: i numeri di Catalan”, with the sub-paragraph “Una regola ricorsiva può contenere un’intera famiglia”; the measurements of the dune are rounded estimates
---
## One grain among all of them {#domanda}

At the Arenae Saqua six crescent-shaped dunes, from 2.8 to 6.5 m high, advance slowly, pushed by the wind, which here almost always blows from the south. Taoni plays with the sand of the highest dune and sets the class a riddle: if she secretly chooses a grain of the dune, how many questions with a yes or no answer are needed, at most, to find it?

Cesira Bellincioni recalls the result of the Vaten outpost: with $k$ questions at most $2^k$ possibilities are distinguished, and halving at each question reaches this limit. The number of questions is therefore the smallest $k$ with $2^k$ at least equal to the number of grains. It remains to estimate how many grains a dune contains.

## The volume of the dune {#volume}

The highest dune measures 6.5 m at its highest point. Taoni paces it out and finds that the base covers roughly a square with sides of 60 m, horns included. The thickness of the sand goes from zero at the edges to 6.5 m on the crest; as the mean thickness the class chooses a third of the maximum height, about 2 m, which is that of a cone-shaped heap. The volume is therefore about $60\cdot60\cdot2=7200$ m³.

None of these numbers is precise. The base might be 40 m as well as 70 m, the mean thickness 1.5 m as well as 3 m. Cesira proposes taking the uncertainty into account at the end, with an overall factor.

## The grains in a cubic metre {#granelli}

Dune sand has grains of about a quarter of a millimetre. A spherical grain with a diameter of $0.25$ mm has a volume of about $\tfrac{\pi}{6}\,(0.25\cdot10^{-3})^3\approx8\cdot10^{-12}$ m³. Between one grain and another there are gaps, and in loose sand the grains occupy about 60% of the volume. In one cubic metre there are therefore about $0.6/(8\cdot10^{-12})\approx7\cdot10^{10}$ grains, seventy billion.

The whole dune contains about $7200\cdot7\cdot10^{10}\approx5\cdot10^{14}$ of them, five hundred thousand billion. Taoni repeats the calculation for the six dunes together, the others being smaller than the first, and arrives at a few million billion grains in the whole dune field.

## Forty-nine questions {#domande}

To identify one grain among $5\cdot10^{14}$ we need $k$ questions with $2^k\ge5\cdot10^{14}$. The class uses the rule $2^{10}\approx10^3$: $2^{40}\approx10^{12}$, $2^{48}\approx2.8\cdot10^{14}$, $2^{49}\approx5.6\cdot10^{14}$. 49 questions are enough. A search that asked “is it this one?” grain by grain would require, in the worst case, five hundred thousand billion questions.

Now Cesira returns to the uncertainty. The volume of the dune may be wrong by a factor of 3, the diameter of the grains by a factor which, cubed, changes the count by a factor of 8. Combining the two uncertainties, the lowest and the highest estimates of the number of grains differ by a factor of about 24. It seems an enormous uncertainty, but on the number of questions it weighs little: a factor of 24 corresponds to $\log_2 24\approx4.6$ questions. The answer lies between 47 and 52 questions, and 49 is the central estimate.

Taoni observes that the logarithm compresses the uncertainty: being wrong by a factor of 10 in the number of grains changes the answer by little more than three questions. This is why the cost of binary search can be estimated well even when the size of the problem is known only as an order of magnitude.

## Questions about the coordinates {#coordinate}

To make the strategy concrete, the class imagines dividing the dune with imaginary planes. The first question asks whether the grain is in the north half or in the south half, the second whether it is in the east or the west half of the remaining piece, the third whether it is in the upper or the lower half, and so on, alternating the three directions. Each question halves the volume in which the grain may lie. After 49 questions the remaining volume is about $7200/2^{49}$ m³, that is about $1.3\cdot10^{-11}$ m³, just larger than a grain: the questions have reduced the dune to a single cell with a single grain inside.

## The digits of a number {#cifre}

Nazzareno Pagliarani adds another way of reading the same result. To number all the grains of the dune in base 2 numbers of 49 binary digits are needed, because a positive integer $N$ has $\lfloor\log_2N\rfloor+1$ binary digits. The 49 questions are simply the 49 digits of the grain’s number, asked for one at a time. Written in base ten, the same numbers have 15 digits.

Nazzareno then brings a comparison that concerns computers. A program that performs one operation for each number from 1 to $N$ takes $N$ steps; if the input is the number $N$ written with $k$ binary digits, those steps are about $2^k$, a quantity that is exponential in the length of the input. A program that asks for the digits one at a time takes instead $k$ steps.

## Sixty-four discs {#hanoi}

The discussion of powers of 2 leads the class to the towers of Hanoi. With 64 discs the recursive procedure requires $2^{64}-1$ moves, and the module on the stromatolites proves that no procedure can do better. With the rule $2^{10}\approx10^3$ we have $2^{64}=2^4\cdot2^{60}\approx16\cdot10^{18}$; the exact value is about $1.8\cdot10^{19}$.

At one move per second, without ever stopping, $1.8\cdot10^{19}$ seconds would be needed. An Earth year has about $3.16\cdot10^7$ seconds, so the game would last about $5.8\cdot10^{11}$ Earth years, almost six hundred billion years, more than forty times the age of the universe, estimated at about 13.8 billion years. On the planet, where a year lasts {{year|0}} days, the years would be more than nine hundred billion. Taoni notes the contrast with the dune: 49 questions are enough for one grain among five hundred thousand billion, because each question halves the cases; 64 discs are enough for a game that would never end, because each extra disc doubles the moves.

## How fast the Catalan numbers grow {#catalan}

To the Catalan numbers, which count the frames of the greenhouses of Rilo, Cesira applies the same way of looking. For large $n$ a good estimate is $C_n\approx4^n/(n\sqrt{\pi n})$. For $n=10$ the estimate gives about 18,700 against the exact value of 16,796, 11% more; for $n=20$ it gives about $6.9\cdot10^9$ against $6.56\cdot10^9$, 6% more. The relative error decreases as $n$ grows. The Catalan numbers grow almost like $4^n$: every extra pair of parentheses multiplies the strings by a little less than four.

## What remains {#bilancio}

The number of questions with a yes or no answer needed to identify one object among $N$ is the smallest $k$ with $2^k\ge N$, about $\log_2N$. The logarithm compresses the uncertainty: an error of a factor of 10 in $N$ changes the answer by little more than three questions, and an estimate by orders of magnitude is enough. The powers of 2 also work in the other direction, and the moves of the towers of Hanoi double with every disc added. Taoni puts back into the dune the grain she had chosen, and nobody will find it again with fewer than 47 questions.

## Check questions {#controllo}

::: esercizio A grain of fine sand [medio]
If the grains had a diameter of 0.125 mm, half the one estimated, how would the number of grains change? And the number of questions?
>>> soluzione
The volume of a grain is divided by 8, so the grains become 8 times as many, about $4\cdot10^{15}$. The questions increase by $\log_2 8=3$, and become 52.
:::

::: esercizio A million test tubes [medio]
How many questions are needed to identify one object among a million? And among a billion?
>>> soluzione
$2^{19}=524{,}288<10^6\le2^{20}$: 20 questions. For a billion, $2^{30}\approx1.07\cdot10^9$: 30 questions.
:::

::: esercizio Thirty discs [medio]
How long would the game of the towers of Hanoi last with thirty discs, at one move per second?
>>> soluzione
$2^{30}-1\approx1.07\cdot10^9$ moves, that is about $1.07\cdot10^9$ seconds: about 34 Earth years.
:::
