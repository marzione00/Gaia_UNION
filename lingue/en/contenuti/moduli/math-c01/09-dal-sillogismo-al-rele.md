---
id: m09
titolo: From the syllogism to the relay
sottotitolo: Story of a discovery told at the camp of the first expedition, among the instruments that measured soil, water and radiation, to follow logic from Aristotle to Boole and from Boole to Shannon’s circuits, that is, the long journey that turned reasoning into calculation
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: propositions and open statements; connectives and truth tables; quantifiers
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”; G. Boole, The Mathematical Analysis of Logic, Cambridge, 1847, and An Investigation of the Laws of Thought, London, 1854; G. Frege, Begriffsschrift, Halle, 1879; C. E. Shannon, A Symbolic Analysis of Relay and Switching Circuits, Transactions of the American Institute of Electrical Engineers 57, 1938, from the thesis of 1937 at the Massachusetts Institute of Technology
---
## The camp of the three {#campo}

Thirty-seven years ago three people of the first expedition lived for some months in this camp to choose the place where {{colonia}} would rise. They measured the soil, the water and the radiation, and every evening they transmitted the data to the ship in orbit. The shells of their modules are still here, bent by the wind and grey with dust. In one of them Dario Pescarolo has found the board of a radiation counter: a plate with dozens of tiny components, each of which, explains Matilde Ferrabosco, carries out a logical operation. The board decided whether a pulse was a true particle or noise, combining signals with “and”, “or” and “not”.

Matilde tells how an idea born to judge arguments ended up inside an electronic board. The story lasts more than two thousand years.

## Aristotle and the form of reasoning {#aristotele}

Aristotle, who lived between 384 and 322 BC, studied in the Prior Analytics the syllogisms, arguments in which a conclusion follows from two premises. “Every human being is mortal; every Greek is a human being; therefore every Greek is mortal.” The decisive discovery was that the correctness of the step depends only on the form of the sentences, whatever their subject: replacing “human being”, “mortal” and “Greek” with any other words, the argument remains valid. In the Metaphysics Aristotle also formulated the principle of non-contradiction, according to which a thing cannot both be and not be in the same sense, which still today supports every proof by contradiction.

For about two thousand years the logic studied in European universities was Aristotle’s, enriched by the medieval logicians. It was a discipline of words, taught together with rhetoric. The dream of treating it as a calculation, expressed by Gottfried Wilhelm Leibniz at the end of the seventeenth century, remained a dream.

## George Boole and the algebra of logic {#boole}

George Boole was born in Lincoln, in England, in 1815, the son of a shoemaker with a passion for optical instruments. He taught himself Latin, Greek and mathematics, and at sixteen was already teaching in a school to support his family. In 1847 he published a little book, The Mathematical Analysis of Logic, in the same year in which Augustus De Morgan published his Formal Logic. In 1849 he became professor of mathematics at Queen’s College in Cork, in Ireland, although he had no degree, and in 1854 he published his major work, An Investigation of the Laws of Thought.

Boole’s idea was to treat classes of objects as if they were numbers. He denoted by $x$ the class of the objects with a property and by $xy$ the class of those that have both properties, that is, the intersection. Taking the same class twice changes nothing, and so a law holds that is unknown to ordinary arithmetic:
$$x\cdot x=x.$$
Among numbers only 0 and 1 satisfy it, and Boole concluded that logic is an algebra with only two values: 1 for the universe, or for the true, and 0 for the empty class, or for the false. Negation becomes $1-x$, and the principle of non-contradiction is written as an equation,
$$x(1-x)=0,$$
which says that nothing belongs both to a class and to its complement. Reasoning became solving equations.

## Augustus De Morgan {#demorgan}

In the same year as Boole’s little book there came out the Formal Logic of Augustus De Morgan, who gave his name to the two laws on the negation of conjunction and disjunction. De Morgan had been born in 1806 in Madurai, in India, where his father was serving in the army of the East India Company, and in 1828, at twenty-one, he became the first professor of mathematics of the new university of London, today’s University College. He was a celebrated teacher and a tireless polemicist, and with Boole he kept up a friendship and a correspondence that lasted all their lives.

De Morgan was also interested in relations between objects, such as “being the father of” or “being greater than”, which Aristotle’s logic did not know how to treat. He noted that an argument such as “every horse is an animal, so every head of a horse is a head of an animal” is evidently correct and escapes the form of the syllogism. The logic of relations, developed later by Peirce and by Frege, is the one needed to write sentences such as “for every number there exists a greater number”, where a relation links two quantified variables.

## Frege and quantifiers {#frege}

Boole’s algebra treated connectives well, and struggled with sentences such as “every number has a successor”, in which a variable runs over a whole set. In 1879 Gottlob Frege published in Halle the Begriffsschrift, a “concept writing”, where quantifiers appear for the first time as formal tools, with precise rules for combining and negating them. Frege’s notation was two-dimensional and awkward; the symbol $\exists$ was introduced by Giuseppe Peano at the end of the nineteenth century, the symbol $\forall$ by Gerhard Gentzen in 1935. With quantifiers logic could at last express the definitions of mathematical analysis, such as that of limit.

## From classes to switches {#shannon}

For almost a century Boole’s algebra remained a subject for philosophers and mathematicians. In 1886 the American logician Charles Sanders Peirce observed in a letter that logical operations could be carried out with electrical circuits, and the observation remained isolated.

In 1937 Claude Shannon, a twenty-one-year-old student at the Massachusetts Institute of Technology, defended a master’s thesis entitled A Symbolic Analysis of Relay and Switching Circuits, published the following year. Shannon worked with relays, switches operated by an electromagnet, used in telephone exchanges and in the first calculating machines. He noted that two switches in series let the current through only if they are both closed, like conjunction; two switches in parallel let it through if at least one is closed, like disjunction. A relay circuit was therefore an expression of Boole’s algebra, and simplifying the expression meant saving relays.

Shannon’s thesis is considered the birth certificate of the logical design of digital circuits. The electronic computers built in the following decades carry out every operation, even an addition, by combining billions of logic gates that perform “and”, “or” and “not”. The board found by Dario contains the same idea in miniature.

## What remains {#bilancio}

The story has four stages. Aristotle discovered that the validity of an argument depends on its form. Boole turned that form into a two-valued algebra, where conjunction is a product and negation is $1-x$. Frege added quantifiers, and with them the possibility of speaking of infinitely many objects together. Shannon showed that Boole’s algebra describes switching circuits. Dario puts the board back in the module from which he took it: it is a relic of the expedition, and so it will remain.

## Check questions {#controllo}

::: esercizio Boole’s law [base]
Check that $x\cdot x=x$ holds for $x=0$ and $x=1$ and for no other real number.
>>> soluzione
$0\cdot0=0$ and $1\cdot1=1$. From $x^2=x$ there follows $x(x-1)=0$, which has only the solutions 0 and 1. For example $2\cdot2=4\neq2$.
:::

::: esercizio Series and parallel [base]
Two switches $A$ and $B$ are in series, and the group is in parallel with a third switch $C$. Which logical expression describes the passage of the current? Does current pass with $A$ closed, $B$ open and $C$ closed?
>>> soluzione
The expression is $(A\wedge B)\vee C$. With $A$ closed, $B$ open and $C$ closed the series is interrupted, while the branch of $C$ lets the current through: the expression is true.
:::
