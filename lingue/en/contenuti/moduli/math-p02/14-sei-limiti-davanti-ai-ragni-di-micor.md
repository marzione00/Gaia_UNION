---
id: m14
titolo: Six limits in front of the Micor spiders
sottotitolo: In front of patterns of channels carved by the gas jets of every spring, six points where linear tools stop; a threshold that no line describes, an anomalous value that shifts least squares, an almost singular system that amplifies errors, a star shape that principal components do not see, integer decisions and fixed costs, and intervals that are too cautious
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:ragni
concetti: least squares and orthogonal projection; determinant as an area factor; principal components; linear programming and certificates; interval arithmetic and robust choices; median and mean as optimal choices
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “L’area spiega il determinante”, “Tre misure, due parametri e una proiezione”, “Le stesse direzioni in una nuvola di misure”, “Una regione costruita con semipiani” and “Misure incerte e calcoli con intervalli”; the measurements of the jets are invented
---
## Patterns on the ground {#ragni}

At the Aranei Micor five networks of dark furrows can be seen, up to 31 m across, each starting from a centre like the spokes of a wheel. Every spring the carbon dioxide ice that covers the ground, transparent as glass, lets the light through, which warms the soil from below; the gas that forms at the base builds up until it breaks the cover and comes out violently, carrying dark dust with it and cutting the furrows. On Mars, in the regions near the south pole, probes have photographed very similar patterns. Brunella Zanardelli, who studies them together with the meteorites, has brought the class of the colony {{colonia}} to see them, and Romilda Ferracuti takes the opportunity for a lesson on the limits of linear tools.

## First limit: a threshold {#soglia}

Brunella recorded, for seven days of spring, the stellar energy that reached the ground and the number of jets observed. On the first four days, with little light, there were no jets; then the jets appeared, more and more numerous: 0, 0, 0, 0, 3, 6, 9 with increasing energies from 1 to 7 in the units of the instrument. Fosca Benvenuti works out the least squares line and finds a slope of 1.5 and an intercept of about $-3.4$.

The line predicts about $-1.9$ jets on the first day: a negative number of jets, without meaning. The deviations, moreover, have a regular shape: positive at the ends, negative in the middle. Romilda explains that deviations with a systematic pattern indicate a model that is wrong as well as imprecise. The phenomenon has a threshold: below a certain energy the layer of ice holds, above it breaks, and from there the jets grow. A line cannot describe a threshold. A model with two pieces would be needed, zero and then a line, with the threshold among the unknowns.

## Second limit: an anomalous value {#anomalo}

On one of the days with a lot of light the instrument, half covered by the dust of a jet, recorded an energy much lower than the true one. Fosca tries repeating the calculation with that wrong value and sees the line tilt visibly. The criterion of squares weighs every deviation with its square: a deviation ten times as large as the others counts a hundred times as much. A single anomalous value may shift the line more than all the other data together.

Romilda recalls the outpost’s meteorites and the place for the tools in the greenhouses: the median resists extreme data because it minimises the sum of the distances instead of that of their squares. There are similar criteria for lines, which minimise the sum of the absolute values of the deviations, but the calculation is no longer reduced to a projection and a linear system. The choice of the criterion has a price in both directions.

## Third limit: an almost singular system {#singolare}

To locate the centre of a web, Lamberto Lucchesini extended two almost parallel channels, described by the lines $x+y=2$ and $x+1.01y=2.01$. Their meeting point is $(1;1)$. An error of one centimetre in the position of a channel changes the second constant term from 2.01 to 2.02, and the meeting point jumps to $(0;2)$: more than a metre of shift for one centimetre of error.

The determinant of the system is $1\cdot1.01-1\cdot1=0.01$. The parallelogram built on the columns is almost flat, the two lines almost parallel, and inverting the matrix means dividing by 0.01: the errors of the data are multiplied by about a hundred. Romilda stresses that the calculation is exact and the answer unusable. An almost singular system is cured with better data, because more digits in the calculation leave the problem intact: two channels that meet at a wider angle are needed.

## Fourth limit: a star {#stella}

Fosca wants to sum up the shape of a web with principal components. She takes points along five channels of equal length, which leave the centre every 72°, and works out the matrix $X^{T}X$. She finds two equal eigenvalues: no direction is favoured, and every line through the centre explains exactly half of the spread. The principal components say that the cloud has no direction of elongation.

And yet the shape is perfectly evident: a five-pointed star. Romilda explains that principal components look only at the sums of the products of the coordinates, that is at the shape of the ellipse that approximates the cloud; for five equal and regularly spaced rays that ellipse is a circle. A non-linear structure, such as a star, a ring or a spiral, may remain invisible to linear tools. Other tools are needed, for example the distances from the centre and the angles.

## Fifth limit: integers and fixed costs {#interi}

Agenore Mancinelli, who uses linear programming for the shifts of the mine, brings two difficulties. The outings of the rovers are whole numbers, and the optimum of a linear problem may have fractional coordinates which, once rounded, violate a constraint; looking for the best integer point is a different problem and in general a much harder one. Moreover, switching on the milling machine costs a fixed amount, independent of how much ice is extracted: the cost is zero if the machine stays off and jumps to a positive value as soon as it is switched on. Such a cost is not linear, and the region of the advantageous choices loses its convexity. Romilda confirms that linear methods can still serve, but as parts of more complex procedures.

## Sixth limit: intervals that are too cautious {#intervalli}

Lamberto has added ten measurements of the thickness of the ice, each with an error of at most 1 cm. Interval arithmetic gives an error of at most 10 cm for the sum, and the result is certain. But for the error really to reach 10 cm, all ten measurements would have to be wrong in the same direction and by the maximum, a rare coincidence if the errors are independent. With probabilistic hypotheses about the errors, the typical error of the sum would grow like the square root of ten, about 3 cm.

Romilda specifies that intervals guarantee without assigning probabilities, and the guarantee has a cost in caution. When a decision has to be protected, like the work site under the seracs, the worst case is the right criterion; when a realistic estimate of many independent errors is wanted, statistics is needed, with stated hypotheses about their distribution.

## What remains {#bilancio}

A line does not describe a threshold, and systematic deviations reveal it. Least squares are sensitive to anomalous data. A system with a determinant close to zero amplifies errors, and should be improved with different data. Principal components see only the linear part of the shape of a cloud. Linear programming does not handle integer decisions and fixed costs on its own. Intervals guarantee the worst case, sometimes with too much caution. In every case the limit is recognised by looking at the numbers: the deviations, the determinant, the equal eigenvalues, the width of the intervals.

## Check questions {#controllo}

::: esercizio The deviations from the line [avanzato]
For the data of the jets, with energies from 1 to 7 and jets 0, 0, 0, 0, 3, 6, 9, check that the line $y=-\tfrac{24}{7}+1.5x$ gives deviations with zero sum and with the pattern described.
>>> soluzione
Predictions about $-1.93$, $-0.43$, $1.07$, $2.57$, $4.07$, $5.57$, $7.07$. Deviations about $1.93$, $0.43$, $-1.07$, $-2.57$, $-1.07$, $0.43$, $1.93$: zero sum, positive at the ends and negative in the middle.
:::

::: esercizio The almost singular system [avanzato]
Solve $x+y=2$, $x+1.01y=b$ for $b=2.01$ and for $b=2.02$, and work out by how much the solution shifts for every hundredth of variation of $b$.
>>> soluzione
Subtracting: $0.01y=b-2$, so $y=100\,(b-2)$ and $x=2-y$. For $b=2.01$: $(1;1)$. For $b=2.02$: $(0;2)$. Every hundredth shifts $y$ by 1 and $x$ by $-1$.
:::

::: esercizio Three equal rays [avanzato]
Three points at distance 1 from the centre, in the directions 0°, 120° and 240°, are $(1;0)$, $(-\tfrac12;\tfrac{\sqrt3}2)$ and $(-\tfrac12;-\tfrac{\sqrt3}2)$. Work out $X^{T}X$ and explain why the principal components do not indicate a direction.
>>> soluzione
$\sum x^2=1+\tfrac14+\tfrac14=\tfrac32$, $\sum y^2=\tfrac34+\tfrac34=\tfrac32$, $\sum xy=0-\tfrac{\sqrt3}4+\tfrac{\sqrt3}4=0$. The matrix is $\tfrac32$ times the identity: every direction is an eigenvector with the same eigenvalue.
:::
