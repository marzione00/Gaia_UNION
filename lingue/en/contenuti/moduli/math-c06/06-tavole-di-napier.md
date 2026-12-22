---
id: m06
titolo: The tables that shortened calculations
sottotitolo: [sottotitolo] Napier, Briggs, Bürgi and the invention of logarithms between 1614 and 1624
tipo: scoperta
livello: base
minuti: 30
luogo: sito:osservatorio
concetti: definition of logarithm; properties of logarithms; change of base; additive growth and multiplicative growth
fonti: [fonti] J. Napier, Mirifici logarithmorum canonis descriptio (Edinburgh, 1614) and Mirifici logarithmorum canonis constructio (1619); H. Briggs, Logarithmorum chilias prima (1617) and Arithmetica logarithmica (1624); J. Bürgi, Arithmetische und geometrische Progress-Tabulen (Prague, 1620); D. Roegel, reconstructions of the tables of Napier and Briggs, LOCOMAT project, University of Lorraine
---
## [tit] The nuisance of calculation {#fastidio}

In the second observatory of the area, a small stone dome built by the first colonists, a printed copy of a table of logarithms is kept, brought from the Earth as a curiosity. The colony’s archivist shows it to the students with a question: why, for three and a half centuries, did scientists keep on their desks a book full of nothing but numbers? The answer takes us to the beginning of the seventeenth century, when astronomy and navigation required multiplications and divisions of numbers with many digits, done by hand.

An astronomical calculation of the time, such as the prediction of the position of a planet, could require hundreds of multiplications of numbers with seven or eight digits, above all values of trigonometric functions. Every multiplication took minutes of work and could contain mistakes. Astronomers had long been looking for shortcuts. One of these, used at the end of the sixteenth century, turned the product of two sines into a sum of cosines thanks to a trigonometric formula: it was called prosthaphaeresis. It was an idea already pointing in the right direction, because sums are much easier to do than products.

## [tit] The idea of the two progressions {#progressioni}

The idea of logarithms is born of the comparison between two sequences of numbers. In a geometric progression each term is obtained by multiplying the previous one by the same factor: 1, 2, 4, 8, 16, 32, and so on. In an arithmetic progression each term is obtained by adding the same quantity: 0, 1, 2, 3, 4, 5. Putting the two progressions one below the other we notice a correspondence: multiplying two terms of the first corresponds to adding the corresponding terms of the second. For example $4 \cdot 8 = 32$, and below 4, 8 and 32 stand 2, 3 and 5, with $2 + 3 = 5$.

The correspondence had been known for centuries; among others, the German mathematician Michael Stifel had written about it in the sixteenth century. The problem was that progressions with factor 2 are too “sparse”: between 16 and 32 there is no term, and the correspondence is no use for multiplying any numbers whatever. What was needed was a geometric progression with a factor so close to 1 as to have a term close to any number, and someone willing to calculate thousands of its terms.

## [tit] Napier and the description of the wonderful canon {#napier}

John Napier, a Scottish landowner, laird of Merchiston, with a passion for mathematics and theology, devoted about twenty years to this work. In 1614 he published in Edinburgh the *Mirifici logarithmorum canonis descriptio*, the “description of the wonderful canon of logarithms”: about ninety pages of tables and fifty or so of explanation. The word *logarithmus*, invented by him, joins the Greek terms for “ratio” and “number”.

Napier’s logarithms were not the ones we use today. They were designed for the trigonometric functions, and they had a base that today we would call close to $1/e$, with a scale that made the calculations awkward in some cases. In the *Descriptio* Napier kept silent about the way in which he had calculated the tables; the explanation appeared in 1619, two years after his death, in the *Mirifici logarithmorum canonis constructio*, edited by his son Robert with additions by Henry Briggs. But the idea worked, and its success was immediate. The mathematician Edward Wright translated the work into English at once, and the translation was published in 1616; Kepler saw a copy in 1617 and used it for his calculations of the planetary orbits.

## [tit] Briggs and base ten {#briggs}

Henry Briggs, professor of geometry at Gresham College in London, read the *Descriptio* with enthusiasm and in 1615 travelled all the way to Scotland to meet Napier. From their conversations came a decisive change: to choose logarithms such that the logarithm of 1 would be 0 and that of 10 would be 1. With this choice the logarithms of 10, 100, 1000 equal 1, 2, 3, and the logarithms of numbers that differ only in the position of the decimal point differ by a whole number. A single table, with the logarithms of the numbers between 1 and 10, is enough for all numbers.

In 1617 Briggs published a first table, the *Logarithmorum chilias prima*, with the decimal logarithms of the numbers from 1 to 1000, and in 1624 the *Arithmetica logarithmica*, with the fourteen-digit logarithms of the numbers from 1 to 20,000 and from 90,000 to 100,000. The gap between 20,000 and 90,000 was filled in 1628 by the Dutch publisher Adriaan Vlacq. The tables of Briggs and Vlacq, with the errors corrected as they were discovered, lie at the origin of almost all the tables printed in the following three centuries.

## [tit] Bürgi, the inventor in the shade {#burgi}

In the same period a Swiss clockmaker and instrument maker, Jost Bürgi, in the service of the emperor in Prague, had arrived independently at a very similar idea. His tables, called *Arithmetische und geometrische Progress-Tabulen*, were published in Prague in 1620, in incomplete form and without the promised explanation. Historians believe that Bürgi had constructed his tables before Napier’s publication, perhaps years before, but that he made them known late. The case of Bürgi is a frequent one in the history of science: an idea ripe at the same moment in several places, and the credit goes to whoever publishes first and with the greatest clarity.

## [tit] How a table was used {#uso}

To multiply $3.456$ by $78.9$ with a table of decimal logarithms one proceeded like this. The logarithms of the two numbers were looked up in the table: about 0.5386 and 1.8971. They were added: 2.4357. In the table one looked for the number whose logarithm is 0.4357, that is about 2.727, and multiplied it by $10^2$, because the integer part of the logarithm was 2. The result, about 272.7, was ready in a few minutes, with a precision that depended on the number of digits of the table. Division was done with a subtraction, the square root by halving the logarithm.

Pierre-Simon Laplace, almost two centuries later, wrote that logarithms, by shortening their labours, had doubled the life of astronomers. The expression is a deliberate exaggeration, but it conveys the idea of the saving. The tables remained in use until the 1970s, when electronic pocket calculators made them superfluous. The module on the slide rule tells of the other form in which logarithms accompanied calculations for three centuries.

## [tit] What this story teaches {#lezione}

The history of logarithms shows a feature of mathematics: an abstract idea, the correspondence between progressions, becomes important when someone turns it into a usable tool. Napier supplied the idea and the first tables; Briggs made it practical with base ten; an army of human computers, often anonymous, spread it with more and more precise tables. It also shows how tools change science: without logarithms Kepler’s calculations of the orbits would have been much slower, and the astronomical navigation of the following centuries much less safe.

For the colonists of {{pianeta}}, who have computers in every instrument, the observatory’s table is a curiosity. But the property that made it useful, the transformation of products into sums, remains at the centre of many modern techniques, from the representation of data on a logarithmic scale to the way in which computers handle very large and very small numbers.

## Check questions {#controllo}

::: esercizio [blocco] The one-page table [base]
Why, with Briggs’s base ten, is a table of the logarithms of the numbers between 1 and 10 enough for calculating the logarithm of any positive number?
>>> soluzione
Every positive number is written as a number between 1 and 10 times a power of ten. By the property of the product, its logarithm is the logarithm of the number between 1 and 10 plus the exponent of the power of ten. For example $\log_{10} 2727 = \log_{10} 2.727 + 3$.
:::

::: esercizio [blocco] A root with the table [medio]
How was $\sqrt[3]{50}$ calculated with a table of decimal logarithms, knowing that $\log_{10} 50 \approx 1.699$?
>>> soluzione
By the property of the power, $\log_{10}\sqrt[3]{50} = \frac13\log_{10} 50 \approx 0.5663$. One then looked in the table for the number with that logarithm, about 3.684. A cube root, laborious to calculate by hand, became a division by three.
:::
