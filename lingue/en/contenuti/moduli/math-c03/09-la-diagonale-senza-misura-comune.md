---
id: m09
titolo: The diagonal without a common measure
sottotitolo: [sottotitolo] Among the bent modules of the first expedition’s camp, the story of how Greek mathematicians discovered that the side and the diagonal of a square have no common unit, and of how the root of two was approximated, written and finally defined
tipo: scoperta
livello: base
minuti: 25
luogo: sito:spedizione
concetti: irrational numbers; square root and nth root; Heron's method; approximation and significant figures
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraph “Estimating and comparing radicals”; tablet YBC 7289, Yale Babylonian Collection; Aristotle, Prior Analytics, I, 23; Euclid, Elements, books V and X; Hero of Alexandria, Metrica, I, 8; Christoff Rudolff, Coss, 1525; Richard Dedekind, Stetigkeit und irrationale Zahlen, 1872
c-anni: 21
---
## [tit] A square of stakes {#picchetti}

The camp of the first expedition was set up {{anni|0}} years ago by ten people, who lived here for a few months to choose the site of {{colonia}}: they measured the soil, the water and the radiation. Of their modules the hulls are left, bent and covered in dust. The stakes that marked out the sampling area are left too, a square with a side of one hundred metres and its two diagonals traced by a wire.

Elena Castagnola brings her class here. She asks Nora Buscaglia to measure the side and the diagonal with the rangefinder: the side turns out to be 100.00 m, the diagonal 141.42 m. The ratio, read on the display, is 1.4142. Elena then asks whether there is a unit of measurement, perhaps a tiny one, that fits a whole number of times both into the side and into the diagonal. If the side contained 1000 of these units and the diagonal 1414, the ratio would be the fraction $1414/1000$. The answer to this question kept mathematicians busy for more than two thousand years.

## [tit] The tablets of Babylon {#babilonia}

Long before the Greeks, Babylonian scribes knew how to calculate the diagonal of a square. A clay tablet kept at Yale University, catalogued as YBC 7289 and datable to the Old Babylonian period, between the nineteenth and the seventeenth century BC, shows a square with its diagonals. Along one diagonal is engraved, in sexagesimal digits, the number 1;24,51,10, that is
$$1+\frac{24}{60}+\frac{51}{60^2}+\frac{10}{60^3}\approx1.4142130.$$
The value of $\sqrt2$ is 1.4142136: the Babylonian approximation is off by less than one millionth. Below it appears the product by 30, the length of the side, that is the diagonal of that very square. The scribes did not ask themselves whether the number was exact; they needed a value for calculating fields and canals, and they had found it with a precision that today would satisfy many engineers.

## [tit] The Greek discovery {#grecia}

For the Pythagoreans, in the sixth and fifth centuries BC, the structure of the world was made of whole numbers and of their ratios, and any two segments had to have a common measure. The discovery that the side and the diagonal of the square are incommensurable shook this view. The ancient sources are late and partly legendary: one tradition attributes the discovery to Hippasus of Metapontum and tells that he was punished for having divulged it, but no contemporary document confirms the story. Some historians believe that the discovery was made with the regular pentagon, where the ratio of diagonal to side is the golden ratio.

The form of the Greek proof is known from Aristotle, who in the Prior Analytics quotes it as an example of reasoning by contradiction: if the diagonal were commensurable with the side, an odd number would turn out to be equal to an even one. In modern language, if $\sqrt2=p/q$ with $p$ and $q$ coprime, then $p^2=2q^2$ is even, so $p$ is even; but then $q^2$ is even, and $q$ is even too, against the hypothesis that the fraction was in lowest terms.

The answer to Elena’s question is therefore negative: no unit, however small, fits a whole number of times both into the side and into the diagonal. The rangefinder shows 1.4142 because every measurement has a finite number of digits, and any number with a finite number of decimal digits is a fraction.

## [tit] From proportions to numbers {#proporzioni}

Greek mathematics reacted by separating geometric magnitudes from numbers. In the fourth century BC Eudoxus of Cnidus built a theory of proportions valid for incommensurable magnitudes too, the one that Euclid sets out in book V of the Elements. Book X, the longest in the work, classifies whole families of irrational magnitudes obtained from nested square roots, like nested radicals. For centuries $\sqrt2$ was considered only the ratio of two segments, without the status of a number.

In the meantime people went on calculating it. Hero of Alexandria, in the first century AD, describes in the Metrica the procedure for approximating $\sqrt{720}$: choose the nearest perfect square, $729=27^2$, divide 720 by 27 obtaining $26\tfrac23$, take the mean of 27 and $26\tfrac23$ and obtain $26\tfrac56$. By repeating the step the approximation improves as much as we like, and it is the same method that computers still use today.

## [tit] The symbol and the definition {#simbolo}

Medieval mathematicians wrote the root with a word or with a letter, often a capital R, from the initial of the Latin radix. The sign $\sqrt{\ }$ appears in print in 1525, in the algebra treatise Coss by the German Christoff Rudolff. In 1637 René Descartes, in the Géométrie, added the horizontal line above the radicand, which shows how far the root extends.

A rigorous definition of the irrational numbers arrived only in the nineteenth century. In 1872 Richard Dedekind published a short essay on continuity and irrational numbers, in which every real number is defined by the way it divides the rationals into two classes: $\sqrt2$ is the point of separation between the positive rationals whose square is less than 2 and those whose square is greater. With that definition the root of two finally became a number like the others, with rules of calculation that can be proved.

## [tit] A proof with a drawing {#disegno}

Elena also shows a geometric proof, close to the way in which the Greeks reasoned. Suppose that the side $s$ and the diagonal $d$ of a square are whole multiples of one and the same unit. Marking off the side along the diagonal, starting from a vertex, we obtain a leftover segment of length $d-s$, which is also a multiple of the unit. With that segment we can build a smaller square, whose side is $d-s$ and whose diagonal is $2s-d$, both still multiples of the unit. The procedure is repeated on the small square, and then on a smaller one still, without ever stopping. But a succession of smaller and smaller squares, with sides that are whole multiples of a fixed unit, must end after a finite number of steps, because the sides cannot fall below the unit. The contradiction shows that the common unit is impossible. It is the same idea as in the proof with even and odd numbers, translated into segments.

## What remains {#bilancio}

Nora writes down in her exercise book three answers to the initial question. The Babylonian scribes had a very precise value without raising the problem of exactness. The Greeks proved that an exact value in the form of a fraction does not exist, and the proof remains valid for ever, whatever the instruments. Dedekind explained what the number $\sqrt2$ is, then. The camp’s rangefinder, like every instrument, will always give a fraction: irrationality is a fact that is proved and that no measurement can reveal.

## Check questions {#controllo}

::: esercizio [blocco] The tablet [base]
Use the Babylonian value 1.4142130 to work out the diagonal of a square of side 30 and compare it with the value obtained from $30\sqrt2$. By how much do they differ?
>>> soluzione
The Babylonian value gives $30\cdot1.4142130\approx42.42639$; the exact value $30\sqrt2$ is about 42.42641. The difference is about two hundred-thousandths, that is less than one millionth relative to the result.
:::

::: esercizio [blocco] A measurement and a fraction [base]
Why is the ratio 1.4142 read on the rangefinder a rational number? What does the sentence “the diagonal is incommensurable with the side” mean, then?
>>> soluzione
A number with a finite number of decimal digits can be written as a fraction, here $14142/10000$. The sentence says that the exact ratio $\sqrt2$ of diagonal to side is different from any fraction; the measurement gives only a rational approximation of it, the more precise the more digits the instrument provides.
:::

::: esercizio [blocco] Hero’s method [base]
Apply Hero’s procedure to $\sqrt{50}$ starting from 7. What is the first approximation you obtain?
>>> soluzione
We divide 50 by 7, obtaining about 7.1429, and take the mean with 7: the result is about 7.0714. The value of $\sqrt{50}$ is about 7.0711, so the first step already gives three correct decimal places.
:::
