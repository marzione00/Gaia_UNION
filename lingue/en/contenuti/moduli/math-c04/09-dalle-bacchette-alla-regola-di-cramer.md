---
id: m09
titolo: From counting rods to Cramer's rule
sottotitolo: [sottotitolo] At the camp of the first expedition, the problem of the three kinds of grain from the Nine Chapters on the Mathematical Art opens the history of linear systems, from the columns of counting rods to the determinants of Seki and Leibniz, to the rule published by Cramer and to the elimination used by Gauss for an asteroid
tipo: scoperta
livello: base
minuti: 25
luogo: sito:spedizione
concetti: linear systems and position of the lines; substitution, comparison and elimination; Cramer's method; from the text to the equation
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Proportions and systems” and “Comparing elimination, substitution and Cramer”; Jiuzhang suanshu, chapter 8, with the commentary by Liu Hui (263); Gabriel Cramer, Introduction à l’analyse des lignes courbes algébriques, Geneva, 1750; Colin Maclaurin, A Treatise of Algebra, London, 1748
c-anni: 39
---
## [tit] The expedition’s samples {#campioni}

The first expedition arrived {{anni|0}} years ago to prepare the founding of {{colonia}}. Eleven people lived here for a few months to choose the site, measuring the soil, the water and the radiation. Of the camp only the hulls of the living modules survive, deformed and half buried in the dust. The laboratory notebooks are kept in the colony’s archive, and Ortensia Balestrieri shows a page of them to the class: to know the composition of a soil sample the geologists measured three different quantities, each influenced by three components, and obtained a system of three equations in three unknowns.

Livia Righini asks who invented systems. Ortensia answers that the question has an answer two thousand years long, and that it begins with a Chinese book.

## [tit] The three kinds of grain {#grano}

The Nine Chapters on the Mathematical Art, in Chinese Jiuzhang suanshu, are a collection of problems with their solutions, compiled in China between the second century BC and the first century AD from older materials. The mathematician Liu Hui wrote a commentary on them in 263, explaining and justifying the procedures. The eighth chapter is entitled fangcheng, a term that denotes a rectangular arrangement of numbers, and is devoted to what we call linear systems today.

The first problem of the chapter says, in essence: three bundles of top-grade grain, two of medium grade and one of low grade give 39 measures of grain; two top bundles, three medium and one low give 34; one top bundle, two medium and three low give 26. How much does one bundle of each grade yield? In modern language,
$$\begin{cases}3x+2y+z=39\\2x+3y+z=34\\x+2y+3z=26.\end{cases}$$
Chinese calculators laid out the coefficients with bamboo rods on a board, each equation in a column, and then subtracted multiples of one column from the others to make zeros appear, until they obtained a column with a single unknown. It is, step by step, the method of elimination, extended to three equations. The book’s answer is $9\tfrac14$ measures for the top grain, $4\tfrac14$ for the medium and $2\tfrac34$ for the low.

The procedure sometimes produced negative numbers in the intermediate columns, and the Nine Chapters, in the same chapter, give the rules for adding and subtracting them, telling the red rods from the black ones. It is one of the oldest known treatments of negative numbers, born of a need in calculation.

## [tit] The columns to the very end {#colonne}

Livia wants to follow the rod procedure to the end, and Ortensia guides her. We start from the third equation, the one with coefficient 1 in front of $x$, and use it to eliminate $x$ from the other two. Subtracting three times the third from the first we obtain $4y+8z=39$; subtracting twice the third from the second we obtain $-y-5z=-18$, that is $y+5z=18$. The system has been reduced to two equations in two unknowns.

Now we eliminate $y$. From the second of the new equations, $y=18-5z$; substituting into the first, $72-20z+8z=39$, that is $12z=33$ and $z=2.75$. Going back, $y=18-13.75=4.25$, and from the third of the starting equations $x=26-2\cdot4.25-3\cdot2.75=9.25$. These are precisely the values in the book.

The procedure has the structure of a staircase: each step removes one unknown and one equation, until a single one is left; then we climb back up, substituting backwards. Chinese calculators carried it out by moving rods, electronic computers carry it out by moving numbers in memory, and the sequence of the operations is the same.

## [tit] From Japan to Geneva {#determinanti}

For centuries systems were solved by elimination, without general formulas. In the seventeenth century two mathematicians, very far from each other, discovered that the solution could be expressed with certain combinations of products of the coefficients. In Japan, Seki Takakazu described in 1683 a method that contains determinants. In Europe, Gottfried Wilhelm Leibniz wrote of them in 1693 in a letter to the Marquis de l’Hôpital, using numerical indices for the coefficients, a very modern idea in notation.

In 1748 came out the Treatise of Algebra by the Scotsman Colin Maclaurin, who had died two years earlier, with the rule for systems of two and three equations. In 1750 the Genevan mathematician Gabriel Cramer, in a book on algebraic curves, stated it for any number of unknowns: each unknown is a quotient, with the same denominator for all and a numerator obtained by replacing one column of coefficients with the constant terms. Cramer needed it to find the curve that passes through given points, a problem that leads to a linear system. The rule took his name, even though Maclaurin had published it first.

## [tit] Gauss’s elimination {#gauss}

Cramer’s rule is elegant, but for many unknowns it requires an enormous number of multiplications. At the beginning of the nineteenth century Carl Friedrich Gauss, to calculate the orbit of the asteroid Pallas from the observations of several years, had to solve systems with six unknowns, and he did so with an orderly procedure of elimination, in substance the same as in the Nine Chapters. Today the method bears his name, Gaussian elimination, and it is the one that computers use to solve systems with thousands of unknowns. The geologists of the first expedition, with their systems of three equations, probably used exactly that.

## What remains {#bilancio}

The history of systems shows a path that is frequent in mathematics: a practical procedure, born for problems of harvests and measures, is explained, then generalised in a formula, and finally rediscovered as the most efficient way to calculate. The columns of rods and the tables of modern computers carry out the same idea: combining equations to eliminate unknowns. In the geologists’ notebook, beside the system of the samples, someone had drawn a table of numbers arranged in columns, as on a Chinese board.

## Check questions {#controllo}

::: esercizio [blocco] Checking the grain [base]
Check that $x=9.25$, $y=4.25$ and $z=2.75$ solve the system of the three kinds of grain.
>>> soluzione
First equation: $27.75+8.5+2.75=39$. Second: $18.5+12.75+2.75=34$. Third: $9.25+8.5+8.25=26$. All three are satisfied.
:::

::: esercizio [blocco] The first step with the rods [base]
Subtract from the first equation of the grain the third multiplied by 3. Which unknown disappears, and which equation do you obtain?
>>> soluzione
The third multiplied by 3 is $3x+6y+9z=78$. Subtracting it from the first we obtain $-4y-8z=-39$, that is $4y+8z=39$: the unknown $x$ has disappeared. It is the same type of step that Chinese calculators carried out on the columns of rods.
:::

::: esercizio [blocco] An ancient problem [base]
Two bundles of top grain and one low bundle give 21 measures; one top bundle and two low ones give 15. Write and solve the system.
>>> soluzione
The system is $2x+y=21$, $x+2y=15$. Multiplying the second by 2 and subtracting the first we obtain $3y=9$, so $y=3$ and $x=9$. Check: $18+3=21$ and $9+6=15$.
:::
