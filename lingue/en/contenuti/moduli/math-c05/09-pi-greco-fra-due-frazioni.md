---
id: m09
titolo: Pi between two fractions
sottotitolo: [sottotitolo] Beside the collapsed radio beacon, the story of inequalities: Archimedes enclosing pi between two fractions with polygons of ninety-six sides, the signs for less than and greater than printed in 1631, their variants with the equals sign and the inequalities that support the calculus of the nineteenth century
tipo: scoperta
livello: base
minuti: 25
luogo: sito:faro
concetti: order and direction of the inequality; intervals, intersection and union; notable inequalities; discrete quantities and integer solutions
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Order, transformations and domain” and “From the condition to the real line”; Archimedes, Measurement of a Circle, proposition 3; Thomas Harriot, Artis analyticae praxis, London, 1631; Augustin-Louis Cauchy, Cours d’analyse, Paris, 1821
c-us: 2200/299792458*1e6
---
## [tit] A beacon and a bracket {#faro}

The Pharus Isri guided the ships of the first expedition towards the site of {{colonia}}. It collapsed thirty-two years ago, when the colony switched on a beacon of its own and nobody repaired it any more. Radio waves cover the 2.2 kilometres between the beacon and the base in about {{us|1}} microseconds. Sveva Chiaramonti tells the class that the expedition’s pilots knew their distance from the beacon only approximately, because the receiver gave a value with an uncertainty, and the position of the ship lay inside an interval. With two beacons, the ship lay in the intersection of two bands.

Galeazzo Malaspina remarks that an interval is an honest way of saying what one knows: a number lies between a minimum and a maximum. Sveva answers that the idea is ancient, and that its most celebrated example concerns the most famous number in geometry.

## [tit] Two beacons, one interval {#due-fari}

Galeazzo wants to try the pilots’ idea with an example. Two beacons stand on the same straight line, the first at point 0 and the second at point 3.8, in kilometres. The receiver of a ship on the line indicates a distance from the first beacon between 2.1 and 2.3 kilometres, and a distance from the second between 1.4 and 1.6. The first piece of information says that the position $x$ is in $[2.1;2.3]$. The second says that $1.4\le|x-3.8|\le1.6$; on the side of the first beacon, that is with $x<3.8$, this means $3.8-1.6\le x\le3.8-1.4$, that is $[2.2;2.4]$. The position lies in the intersection of the two intervals, $[2.2;2.3]$: an uncertainty of one hundred metres instead of the two hundred of each beacon taken alone.

The example shows why two imprecise measurements are worth more than one: the intersection of two intervals is at most as wide as the narrower of the two, and is often narrower. It is the same principle with which Archimedes squeezed pi between two polygons closer and closer to each other.

## [tit] Archimedes and the polygons {#archimede}

In the third century BC Archimedes of Syracuse tackled the ratio of the circumference of a circle to its diameter, the number that today is called pi. Instead of looking for its exact value, he proved two inequalities. He inscribed in the circle a regular hexagon, whose perimeter is easy to calculate, then doubled the number of sides: twelve, twenty-four, forty-eight, ninety-six. He did the same with circumscribed polygons. The perimeter of every inscribed polygon is less than the circumference, that of every circumscribed polygon is greater, and as the sides increase the two perimeters approach each other.

With polygons of ninety-six sides, in the treatise Measurement of a Circle, Archimedes obtained
$$3+\frac{10}{71}<\pi<3+\frac17,$$
that is, in decimal form, $3.1408<\pi<3.1429$. The value of pi, 3.14159, lies in between, and the width of the interval is about two thousandths. Archimedes worked without decimal notation and with square roots approximated by hand, and at each step he chose the approximations in the right direction: from below for the inscribed polygon, from above for the circumscribed one. A single approximation in the wrong direction would have invalidated the inequality.

The fraction $22/7$, that is $3+\tfrac17$, is still today the approximation of pi that many people remember. It comes from this upper limit.

## [tit] After Archimedes {#dopo}

The method of polygons was pushed much further. In the fifth century the Chinese mathematician Zu Chongzhi enclosed pi between 3.1415926 and 3.1415927, and proposed the fraction $355/113$, correct to the sixth decimal place. In 1596 Ludolph van Ceulen, in Leiden, calculated twenty digits with polygons of an enormous number of sides, and later added more. Each step tightened the interval, and each result was a pair of proven inequalities. Only in the eighteenth century did infinite series offer faster methods, and in 1761 Johann Heinrich Lambert proved that pi is irrational: no fraction equals it, and every fraction can only approximate it from one side or the other.

## [tit] The signs of order {#segni}

Archimedes wrote inequalities in words. The signs $<$ and $>$ appeared in print in 1631, in the algebra treatise Artis analyticae praxis, published ten years after the death of the English mathematician Thomas Harriot. The book was prepared by Walter Warner and by other editors from Harriot’s manuscripts, and some historians believe that the final form of the signs is due precisely to the editors. The equals sign, two parallel strokes, had been introduced in 1557 by the Welshman Robert Recorde.

Non-strict inequalities took longer. John Wallis, in 1670, used signs with a horizontal line above the less than and the greater than; the French mathematician Pierre Bouguer, in 1734, wrote the less than and the greater than with two lines below, a form similar to the one still used in many texts. The version with a single line, $\le$ and $\ge$, spread later.

Galeazzo notes that the inequality signs arrived after those of the operations: notation follows use, and the use of inequalities grew above all when mathematics began to deal with approximations and limits.

## [tit] The inequalities of calculus {#analisi}

At the beginning of the nineteenth century mathematical analysis, that is the study of functions, of limits and of derivatives, needed more solid foundations. Bernard Bolzano, in 1817, and Augustin-Louis Cauchy, in the Cours d’analyse of 1821, rewrote the definitions using inequalities: saying that a sequence approaches a number means that, however small a tolerance we choose, from a certain point onwards all the terms are less than the tolerance away from that number. It is an inequality with an absolute value, $|a_n-L|<\varepsilon$, the same form that describes a temperature band in a greenhouse.

In the same book Cauchy proved for any number of terms the inequality between the arithmetic mean and the geometric mean, with an argument that goes from pairs to groups of four, of eight, and then comes back. Inequalities thus became a central tool of mathematics, and remain so: a large part of modern analysis consists in proving that one quantity is less than another.

## What remains {#bilancio}

An inequality says less than an equality and is often enough: Archimedes did not know the exact value of pi and could prove in which interval it lay. The signs we use today were born in the seventeenth and eighteenth centuries, long after the idea. In the nineteenth century inequalities became the language in which limits are defined. Before leaving the beacon, Galeazzo works out how long a radio signal would take to travel along the circumference of a circle of one kilometre radius, and writes the answer as an interval, using Archimedes’ two limits.

## Check questions {#controllo}

::: esercizio [blocco] Archimedes’ limits [base]
Write in decimal form, with four digits, the two limits $3+\tfrac{10}{71}$ and $3+\tfrac17$, and check that 3.1416 lies between them.
>>> soluzione
$10/71\approx0.1408$, so the lower limit is about 3.1408; $1/7\approx0.1429$, so the upper one is about 3.1429. Since $3.1408<3.1416<3.1429$, the value 3.1416 lies in the interval.
:::

::: esercizio [blocco] The circumference in an interval [base]
Using Archimedes’ limits, between which values does the length of a circumference of diameter 10 metres lie?
>>> soluzione
The length is $\pi\cdot10$. Multiplying the chain $3.1408<\pi<3.1429$ by 10, positive, the direction is preserved: the circumference lies between 31.408 and 31.429 metres.
:::

::: esercizio [blocco] The direction of the approximations [base]
Why did Archimedes have to approximate the perimeters of the inscribed polygons from below and those of the circumscribed ones from above?
>>> soluzione
The inscribed perimeter serves as a lower limit for pi: approximating it from below makes it smaller still, and the inequality stays true. The circumscribed one serves as an upper limit, and has to be approximated from above. An approximation in the opposite direction might go beyond the true value and make the inequality false.
:::
