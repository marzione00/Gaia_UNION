---
id: m04
titolo: The address of a plant
sottotitolo: [sottotitolo] In the membrane greenhouses every plant has an address made of a row and a place; the image explains what Cartesian coordinates are, why the order of the numbers matters and why moving the origin changes the addresses without changing the distances, and it shows where it stops working
tipo: analogia
livello: base
minuti: 25
luogo: sito:serre
concetti: Cartesian coordinates; distance between two points; midpoint; geometric locus
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Coordinate, distanze e punti medi” and “Equazioni di luoghi e appartenenza”
c-fl: flux
---
## [tit] The rows of the greenhouses {#file}

In the Domus vitreae Orara eight growers produce food for {{colonia}}. The star, a yellow dwarf, gives at this distance a flux of energy {{fl|2}} times that which the Earth receives from the Sun, and lamps with red and blue light make up what is missing. The greenhouses are large membranes stretched over a light framework, and inside the plants grow in orderly rows.

Isotta Vannucci, the grower in charge, keeps a register in which every plant has an address: the number of the row, counted from the entrance, and the number of the place along the row, counted from the left-hand aisle. The tomato plant that gives her most trouble is in row 7, place 12. Ludmilla Ghislieri brings the class here to explain coordinates, and Fulvio Gherardesca remarks that Isotta’s register is already a Cartesian plane.

## [tit] Two numbers, one place {#coppia}

An address such as “row 7, place 12” works because two numbers are enough to identify a point on a surface: one says how far we go from the entrance, the other how far we move sideways. In the Cartesian plane the same thing happens: the origin is the corner we start from, the $x$ axis is the direction of the places, the $y$ axis that of the rows, and the point is the pair $(12,7)$.

The order of the numbers matters. “Row 7, place 12” and “row 12, place 7” are two different plants, and Isotta has learned to her cost that swapping them sends the water to the wrong plant. In the Cartesian plane $(12,7)$ and $(7,12)$ are different points, symmetric about the bisector of the first quadrant. This is why we speak of an ordered pair.

## [tit] Moving the origin {#origine}

During the extension of the greenhouse, Isotta had to add three rows in front of the old entrance. All the addresses changed: row 7 became row 10. The plants, however, stayed in their places, and the distance between two plants stayed the same. Moving the origin changes the coordinates of every point by the same quantity, and leaves unchanged the differences between coordinates, and therefore the distances. In analytic geometry this is called a translation of the axes, and the course book uses it to bring the centre of a circle or of an ellipse to the origin, where the equation is simpler.

The choice of the origin is a convention, like the choice of the entrance from which to count the rows. A good cartographer chooses it where it makes the calculations simplest, and writes it on the map so that the reader knows where the numbers start from.

## [tit] The distance between two plants {#distanza}

Isotta has to lay an irrigation pipe from the plant in row 7, place 12, to the one in row 3, place 9. The places are 50 centimetres apart and the rows 50 centimetres. The displacement is of 3 places and 4 rows, that is 1.5 metres and 2 metres; the pipe, stretched in a straight line above the plants, is $\sqrt{1.5^2+2^2}=2.5$ metres long, by Pythagoras’ theorem. Walking along the aisles, which follow the rows and the places, Isotta covers $1.5+2=3.5$ metres instead.

The two distances answer different questions: how much pipe is needed, how far one walks. Analytic geometry usually uses the first, the straight-line distance, because it stays the same however the axes are oriented: if the greenhouse were built diagonally, the pipe would still be 2.5 metres long, while the walk along the aisles would change.

The midpoint also has a practical meaning. Isotta wants to put a humidity sensor halfway between the two plants: the mean of the places, 10.5, and the mean of the rows, 5, give the address of the sensor, even though it falls between two plants.

## [tit] A third coordinate {#spazio}

In Isotta’s greenhouses some seedlings stand on shelves at different heights, and the register has a third column: the height of the shelf. Ludmilla points out that three numbers are needed for an address in space, and that the order still matters: place, row, height. The distance can be extended too. Between the seedling at $(2;3;0.5)$ and the one at $(8;11;2)$, in metres, the displacement on the floor has components 6 and 8, and the distance measured on the floor is $\sqrt{36+64}=10$ metres. This segment and the difference in height of 1.5 metres are the legs of a second right-angled triangle, a vertical one, and Pythagoras’ theorem, applied a second time, gives

$$d=\sqrt{6^2+8^2+1.5^2}=\sqrt{102.25}\approx10.11\ \text{metres}.$$

The formula in space has the same structure as the one in the plane, with one more square under the root. Fulvio remarks that the difference in height matters little when it is small compared with the horizontal displacements, here eleven centimetres in ten metres, and a great deal when the two seedlings stand one above the other.

## [tit] Where the address is not enough {#limiti}

Ludmilla asks the class to look for the limits of the analogy. The first is that the addresses of the plants are whole numbers, while Cartesian coordinates are real numbers: the sensor at place 10.5 is missing from Isotta’s register and yet has perfectly well-defined coordinates in the plane. The Cartesian plane is continuous, the greenhouse is made of places.

The second limit concerns negative numbers. In the greenhouse there are no rows before the entrance, while in the Cartesian plane negative coordinates indicate the points on the other side of the axes. After the extension, Isotta could have numbered the new rows $-1$, $-2$ and $-3$, instead of changing all the addresses. She preferred to avoid it, fearing that her colleagues would get confused, while in the Cartesian plane negative coordinates are the norm.

The third limit is that an address identifies a plant and says nothing about the relations between plants. Analytic geometry goes further: with coordinates it describes whole figures. The phrase “all the plants two metres from the sensor” becomes an equation, that of a circle, and the phrase “all the plants on the diagonal of the greenhouse” becomes the equation of a line. Isotta’s register lists points; analytic geometry writes the rules that the points obey.

## What remains {#bilancio}

Cartesian coordinates are addresses: an ordered pair of numbers identifies a point, and the order of the numbers matters. Moving the origin changes the addresses and leaves the distances unchanged. The straight-line distance is calculated with Pythagoras’ theorem, and the midpoint with the mean of the coordinates. The analogy stops where the plane becomes continuous, where negative numbers appear and where equations describe whole figures instead of single points. Isotta, at the end of the lesson, writes the coordinates of the sensor in the register with a decimal point: place 10.5, row 5.

## Check questions {#controllo}

::: esercizio [blocco] A swapped address [base]
A plant is in row 4, place 9. Write its coordinates with the $x$ axis along the places and the $y$ axis along the rows. Which plant would receive the water if someone swapped the two numbers?
>>> soluzione
The coordinates are $(9,4)$. Swapping the numbers we obtain $(4,9)$, that is the plant in row 9, place 4: a different plant, in the opposite half of the greenhouse.
:::

::: esercizio [blocco] The added rows [base]
If five rows are added in front of the entrance and everything is renumbered, how do the coordinates of the plants $(3,6)$ and $(8,2)$ change? Does their distance change?
>>> soluzione
The rows increase by 5: the plants become $(3,11)$ and $(8,7)$. The differences of the coordinates remain 5 and $-4$, so the distance remains $\sqrt{25+16}=\sqrt{41}$ units.
:::

::: esercizio [blocco] Pipe and aisle [base]
Between two plants there is a difference of 6 places and 8 rows, with places and rows half a metre apart. How much pipe is needed in a straight line and how far does one walk along the aisles?
>>> soluzione
The displacements are 3 metres and 4 metres. The pipe is $\sqrt{9+16}=5$ metres long, the walk along the aisles $3+4=7$ metres.
:::
