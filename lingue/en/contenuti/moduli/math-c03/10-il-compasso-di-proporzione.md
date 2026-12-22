---
id: m10
titolo: The proportional compass
sottotitolo: [sottotitolo] Among the ruins of the Pharus Tone a surveyor uses the copy of an instrument by Galileo, two hinged arms with scales divided according to square roots, to enlarge a plan, take roots and find mean proportionals without doing a single calculation
tipo: strumento
livello: applica
minuti: 30
luogo: sito:faro
concetti: scaling laws; square root and nth root; powers with rational exponents; estimating and comparing radicals
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Estimating and comparing radicals” and “Powers with rational exponents”; Galileo Galilei, Le operazioni del compasso geometrico et militare, Padua, 1606; Museo Galileo, Florence, record of the geometric and military compass
c-us: 1400/299792458*1e6
---
## [tit] The ruins of the beacon {#faro}

The Pharus Tone guided the ships of the first expedition towards the site of the colony. It collapsed twenty years ago, when {{colonia}} switched on a beacon of its own and nobody repaired it any more. Radio waves cover the 1.4 kilometres between the beacon and the base in about {{us|1}} microseconds, and for years that delay was the first number the colony’s pupils calculated.

Tiziano Ravizza has to prepare the plan of the ruins for the archive. He has a laser survey, accurate to the centimetre, but he has also brought a brass instrument made in the colony’s workshop, a copy of a seventeenth-century object: two arms about thirty centimetres long, joined by a hinge, with scales engraved along each arm. It is Galileo Galilei’s geometric and military compass, and Tiziano uses it to show Nora Buscaglia that roots can also be calculated with a ruler.

## [tit] The history of the instrument {#storia}

Galileo developed the compass in Padua in the last years of the sixteenth century, while he was teaching mathematics at the university. From 1599 a craftsman, Marc’Antonio Mazzoleni, lived in his house and built the instruments. In 1606 Galileo had the manual printed, Le operazioni del compasso geometrico et militare, in sixty copies, sold privately together with the instruments. The compass served to solve without written calculations the practical problems of those who designed fortifications, aimed cannons or divided land.

## [tit] The principle: similar triangles {#principio}

The two arms start from the hinge and can be opened at will. Two points at the same distance from the hinge, one on each arm, form an isosceles triangle with the hinge; when the arms are opened by a certain angle, all these triangles have the same angle at the vertex and are therefore similar. The distance between the two points, measured with a pair of dividers, is proportional to their distance from the hinge. If the points marked with the number $n$ are at a distance $s(n)$ from the hinge, and if the opening has been set so that between the two points $n$ there is a distance $L$, then between the two points $m$ the distance is
$$L\cdot\frac{s(m)}{s(n)}.$$
Everything depends on how the scales are engraved. On one pair of lines, which Galileo calls arithmetic, the points are equally spaced, $s(n)$ is proportional to $n$, and the instrument carries out the rule of three. On another pair, the geometric lines, the point marked $n$ is at a distance from the hinge proportional to $\sqrt n$, from 1 up to 50. On a third pair, the stereometric lines, the distances are proportional to cube roots.

## [tit] First operation: enlarging a plan {#pianta}

The base of the beacon was a square of concrete, and on the expedition’s old plan it is drawn with a side of 4 cm. Tiziano wants a new drawing in which the base takes up an area three times as large, so that he can write notes in it. Doubling or tripling the side would be wrong, because the area grows with the square of the lengths: the new side must be $4\sqrt3\approx6.93$ cm.

With the compass the operation takes a few seconds. Tiziano takes the side of 4 cm with the dividers and opens the arms until the points fall on the two points 10 of the geometric lines. Then, without touching the opening, he measures the distance between the two points 30, and transfers it to the paper: it is the side of the square of triple area, because the ratio of the distances is $\sqrt{30}/\sqrt{10}=\sqrt3$. The choice of 10 and 30 is arbitrary, only the ratio matters; 5 and 15 could have been used, or 12 and 36. In the same way an area is halved, by passing from the points 40 to the points 20, or the side is found of a square equivalent to the sum of two squares.

## [tit] Second operation: taking a root {#radice}

In Galileo’s manual one operation is devoted to taking the square root. Tiziano repeats it like this. He chooses a perfect square present on the scale, for example 16, and sets the opening so that between the two points 16 there are 4 units of a linear scale, for example 4 cm. Now the distance between the points $n$ is
$$4\ \text{cm}\cdot\sqrt{\frac n{16}}=\sqrt n\ \text{cm}.$$
Between the points 40 Nora measures 6.3 cm, and $\sqrt{40}\approx6.32$. The precision is that of the drawing, about a millimetre, that is two significant figures or little more. For numbers greater than 50 we first divide by a known square: $\sqrt{450}=\sqrt{9\cdot50}=3\sqrt{50}$, and multiply the reading by 3.

## [tit] Third operation: the mean proportional {#media}

A rectangular plot beside the ruins measures 9 m by 25 m, and Tiziano wants to know the side of the square with the same area. The side is the mean proportional between the two sides, $\sqrt{9\cdot25}=15$ m. With the compass it is found in two moves. We take with the dividers the segment that represents the side of 9 m at the scale of the drawing and open the arms until that segment falls between the two points 9 of the geometric lines. The distance between the points 25 is then $9\cdot\sqrt{25/9}=15$ units of the drawing, that is precisely $\sqrt{9\cdot25}$: the instrument has multiplied the two numbers and taken the root at the same moment. In the manual Galileo also describes the construction of two mean proportionals between two segments, the problem that requires cube roots, using the stereometric lines.

## [tit] What an old instrument teaches {#bilancio}

Tiziano’s laser survey gives the lengths with many more digits. The compass, however, makes visible a law that the laser hides: lengths are to one another as the roots of areas, and engraving a scale according to $\sqrt n$ means building a small machine that applies that law. In the dedication Galileo called his book almost a mathematical joke, but the instrument was successful precisely because it turned roots, feared by many, into an operation with the points of a pair of dividers.

Before leaving the beacon, Nora uses the geometric lines for a check in reverse: she measures the side of the square she has drawn, transfers it between the points 30 and reads the original side between the points 10. The return to the starting point confirms that the operation was carried out well.

## Check questions {#controllo}

::: esercizio [blocco] An area five times as large [medio]
With the geometric lines you want to draw a square with five times the area of a square of side 3 cm. Between which points can you set the opening and between which can you read the result? How long should the new side be?
>>> soluzione
The opening can be set between the points 8 and the reading taken between the points 40, or between 10 and 50: only the ratio 5 matters. The new side is $3\sqrt5\approx6.7$ cm. Anyone who answers 15 cm multiplies the side by 5 and obtains an area twenty-five times as large.
:::

::: esercizio [blocco] The root of 75 [medio]
The compass goes up to 50. How can you use it to estimate $\sqrt{75}$? What value do you expect?
>>> soluzione
We factorise $75=25\cdot3$, so $\sqrt{75}=5\sqrt3$: we read $\sqrt3$ on the scale calibrated as in the text and multiply by 5, obtaining about 8.66. The trick works with any number beyond the scale, provided that we find a perfect square that divides it.
:::

::: esercizio [blocco] Lengths and volumes [medio]
To make the volume of a tank eight times as large, keeping its shape, which lines of the compass are needed? By how much do the lengths grow, and what would be obtained by using the geometric lines by mistake?
>>> soluzione
If the shape stays the same, the volume grows as the cube of the lengths. For a volume eight times as large the lengths must grow by $\sqrt[3]8=2$, so a scale engraved according to cube roots is needed. With the geometric lines we would obtain a factor $\sqrt8\approx2.83$, suited to multiplying an area by eight.
:::
