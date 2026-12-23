---
id: m09
titolo: From Maurolico's odd numbers to Cantor's infinities
sottotitolo: In the camp of the first expedition, four stories about how people learned to reason about infinitely many cases; the sum of the odd numbers proved in Messina, the towers of Hanoi sold with a legend, the triangulations counted in a letter by Euler and the infinities of different sizes discovered by Cantor
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: principle of induction; towers of Hanoi and optimality; Catalan numbers; countable sets; diagonal argument; algebraic and transcendental numbers
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”; Francesco Maurolico, Arithmeticorum libri duo (written in 1557, printed in Venice in 1575); Blaise Pascal, Traité du triangle arithmétique (1654, published in 1665); Édouard Lucas, La tour d’Hanoï (1883); letter from Leonhard Euler to Christian Goldbach of 4 September 1751; Georg Cantor, Ueber eine Eigenschaft des Inbegriffes aller reellen algebraischen Zahlen (1874)
---
## The numbers of the samples {#campioni}

Twenty-three years ago twelve people lived for some months in the modules of which today only the shells remain, bent and dusty, at the Castrum primae expeditionis. Their task was to choose the site of the colony {{colonia}}, and to choose it they collected and analysed hundreds of samples of soil and water. Nazzareno Pagliarani has found in the archive the register of the samples: to each one a number, in the order of collection, 1, 2, 3, up to the last.

Taoni observes that the register could have gone on without end, if the expedition had stayed. Cesira Bellincioni takes the opportunity to tell how mathematics learned to reason about collections without end, that is infinite lists, statements true for all numbers, objects to be counted without listing them.

## In Messina, for all the odd numbers {#maurolico}

Francesco Maurolico, a mathematician and astronomer from Messina, wrote in 1557 the two books of arithmetic that were printed in Venice in 1575, the year of his death. In one of the first statements of the book he asserts that the sum of the first odd numbers, starting from 1, is the square of their number: it is the rule of the pebbles arranged in squares. His proof passes from one square to the next by adding an odd number, and for this reason many historians recognise in it one of the first proofs by induction, even though Maurolico does not describe the method in general.

About a century later, in 1654, Blaise Pascal wrote the treatise on the arithmetical triangle, published in 1665, after his death. To prove the properties of the numbers of the triangle Pascal used an argument that explicitly separates the two parts: the property holds for the first row, and if it holds for one row it holds for the next. Taoni notes that they are the initial case and the step. Cesira adds that similar ideas are also found in earlier mathematicians, and that the history of induction is made of many partial contributions before the complete formulation.

## A game sold with a legend {#lucas}

In 1883 one could buy in Paris a game of eight wooden discs, presented as a pastime brought from the Far East by a certain Professor N. Claus de Siam. The name was an anagram of “Lucas d’Amiens”: the inventor was the mathematician Édouard Lucas, a teacher in a Paris lycée, known for his studies on numbers. The instructions told a legend, invented as well: in a temple in Benares, under a dome that marked the centre of the world, priests moved sixty-four golden discs between three diamond needles, according to the rules of the game, and when they had finished the world would disappear.

As a joke Lucas offered an enormous prize to anyone who moved by hand a tower of sixty-four storeys. He knew that the moves needed are $2^{64}-1$, more than eighteen billion billion. The legend and the prize made visible, in the form of a game, the difference between a recursive rule, simple to state, and the enormous number of steps it produces.

## Triangles counted by letter {#euler}

On 4 September 1751 Leonhard Euler, who was then working in Berlin, wrote a letter to his friend Christian Goldbach, in Saint Petersburg. Among other things he put a problem to him: in how many ways can a convex polygon be divided into triangles by diagonals that do not cross? Euler had counted the cases by hand up to polygons with about ten sides, and had found a formula, without being able to prove it. Goldbach answered by observing that the expression that collects all those numbers, already present in the letter, satisfies a quadratic equation: it is the idea of the formal series, the same as in the chapter on the greenhouses of Rilo.

Some years later Johann Andreas von Segner, another correspondent of Euler’s, published in 1758 the recurrence obtained by fixing one side as the base. In 1838 the mathematician Eugène Catalan, born in Bruges, showed that the same numbers count the ways of placing parentheses in a product, and the sequence then took his name. Cesira adds that, as early as the 1730s, the Mongolian mathematician Minggatu, in the service of the Chinese court, had met these numbers in formulas of trigonometry, in a book published only a century later.

## Infinities of different sizes {#cantor}

In November 1873 the German mathematician Georg Cantor, who taught in Halle, wrote a question to his friend Richard Dedekind: can the real numbers be put in correspondence with the natural numbers, like the rational ones? On 7 December he wrote to him again to say that the answer was negative: he had a proof. The following year he published an article of a few pages, whose title concerned a property of the real algebraic numbers: these can be listed, while the real numbers cannot. It followed that transcendental numbers exist.

The existence of transcendental numbers was already known. Joseph Liouville had proved it in 1844, and in 1851 he had built explicit examples. In 1873 Charles Hermite had proved that the number $e$ is transcendental, and in 1882 Ferdinand von Lindemann would prove the same for $\pi$. Cantor’s argument was different: it showed that the transcendental numbers are the rule, and the algebraic ones the exception, without examining any number in particular. In 1891 Cantor gave a second, shorter proof, the one with the diagonal.

Taoni observes that the four stories go in the same direction, from checks made one by one to arguments that treat the infinite as an object. Nazzareno notes that the expedition’s register, with its numbered samples, lies entirely on the countable side: even going on for ever, every sample would have had its number.

## What remains {#bilancio}

Induction was born as a way of passing from one case to the next, before being formulated as a principle. The towers of Hanoi made popular a recursive rule and the growth of its powers of 2. The Catalan numbers were found several times, by counting triangles, parentheses, terms of a series. Cantor showed that infinities have different sizes and that transcendental numbers exist in uncountable quantity. Before leaving the camp, the class photographs the last page of the register of the samples.

## Check questions {#controllo}

::: esercizio Lucas’s legend [base]
If the priests of the legend moved one disc per second, how many years would the work last? Use $2^{64}\approx1.8\cdot10^{19}$ and about $3.2\cdot10^7$ seconds in a year.
>>> soluzione
$1.8\cdot10^{19}/3.2\cdot10^7\approx5.6\cdot10^{11}$ years, more than five hundred billion years.
:::

::: esercizio Euler’s polygons [base]
Euler found that a pentagon is divided in 5 ways and a hexagon in 14. In how many ways is a heptagon divided?
>>> soluzione
With the recurrence, $C_5=C_0C_4+C_1C_3+C_2C_2+C_3C_1+C_4C_0=14+5+4+5+14=42$.
:::

::: esercizio Maurolico’s rule [base]
Check the rule of the odd numbers for $n=6$ and write the step from the square of side 6 to that of side 7.
>>> soluzione
$1+3+5+7+9+11=36=6^2$. Adding the next odd number, $36+13=49=7^2$, like $6^2+2\cdot6+1=7^2$.
:::
