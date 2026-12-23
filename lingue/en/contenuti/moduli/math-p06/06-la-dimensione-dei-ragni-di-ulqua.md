---
id: m06
titolo: The dimension of the Ulqua spiders
sottotitolo: An estimate of the dimension of a network of branching channels, dug by the gas that escapes from beneath a slab of ice, by counting the squares of a finer and finer grid that touch the channels; the power law read on logarithmic axes, the comparison with self-similar figures, the length that depends on the resolution and the limit below which extrapolation loses its meaning
tipo: stima
livello: applica
minuti: 40
luogo: raro:ragni
concetti: fractals and similarity dimension; power laws and logarithmic scales
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “Una retta che compare cambiando scala”, “Ripetere una costruzione a scale sempre minori” and “Una dimensione che segue il rapporto di scala”; the survey of the channels and the counts are invented
---
## Spider webs on the ground {#ragni}

A few kilometres from the colony {{colonia}} the ground is marked by six spider webs of dark channels, up to 31 metres wide, which branch out like rays from a central point. They form in spring. In winter a transparent slab of carbon dioxide ice is deposited on the ground; at a pressure of 0.17 bar it freezes at about 99 degrees below zero. When the light of the star passes through it again, it warms the dark ground beneath the slab; the ice sublimates from below, the gas under pressure breaks the slab and escapes in jets that drag dust with them, digging channels that converge towards the openings. On Mars similar structures are observed near the south pole.

Ubaldo Tramontin has photographed the largest web from above with a drone, and Domitilla Ciampolini’s class wants to describe its shape with a number. Gisella Frassinelli observes that the channels are not simple lines, because they branch and branch again; and they do not fill the surface, because between one channel and another there is intact ground. Domitilla proposes estimating their dimension.

## Counting the squares {#conteggio}

The method is simple. A grid of squares of side $\varepsilon$ is laid over the photograph and the squares that contain at least a stretch of channel are counted. For a smooth line, halving the side of the squares doubles the number; for a full surface, it makes it four times as large. If a figure consists of $N$ pieces when we look at it with squares of side $\varepsilon$, and the number grows like $\varepsilon^{-D}$ when the squares get smaller, the exponent $D$ is called the dimension of the figure, measured by counting squares.

The class carries out the count on the photograph, which covers a square with a side of 32 metres. With squares of 16 metres the squares touched are 4, with squares of 8 metres they are 13, then 40 with squares of 4 metres, 122 with squares of 2 metres and 370 with squares of one metre. At every halving the number is multiplied by about three: by 3.25, then by 3.08, by 3.05 and by 3.03.

## A line on logarithmic axes {#logaritmi}

Domitilla has the data plotted on a graph with the base-2 logarithm of $1/\varepsilon$ on the horizontal axis and the base-2 logarithm of $N$ on the vertical axis. If $N=C\varepsilon^{-D}$, then
$$\log_2N=\log_2C+D\log_2\frac1\varepsilon,$$
and the points lie on a line of slope $D$. A power law becomes a line when both axes are logarithmic; an exponential law would become one with only the vertical axis logarithmic.

The slopes between successive points are $\log_23.25\approx1.70$, then about 1.62, 1.61 and 1.60. The slope between the first and the last point is $\ln(370/4)/\ln16\approx1.63$. The class estimates that the network of channels has a dimension of about 1.6, with the first slope higher, because with squares of 16 metres every square still contains a piece of channel and the count is saturated. The dimension lies between that of a line, 1, and that of a surface, 2.

## A comparison with self-similar figures {#autosimili}

Gisella asks whether there are figures with a dimension exactly between 1 and 2. Domitilla recalls the constructions of the course book. A figure composed of $N$ copies of itself reduced by a factor $r$ has dimension $D$ such that $Nr^D=1$, that is $D=\log N/\log(1/r)$. The Koch curve is made of four copies reduced to a third, with $D=\log4/\log3\approx1.26$; the Sierpiński triangle of three copies reduced to half, with $D=\log3/\log2\approx1.58$. For a segment, $N=2$ and $r=1/2$ give $D=1$; for a square, $N=4$ and $r=1/2$ give $D=2$.

The Ulqua channels resemble the Sierpiński triangle in dimension, while their shape is entirely different. A real web is self-similar only approximately: every branch resembles the whole network only in a statistical sense, and over a few steps of scale. The estimate by counting squares is suited precisely to these objects, because it does not require a construction rule to be known.

## A length that depends on how one looks {#lunghezza}

Ubaldo wants to know how long the channels are, to estimate the amount of dust moved. Multiplying the number of squares by their side we obtain an approximate length: 64 metres with squares of 16 metres, 104 with squares of 8, 160 with squares of 4, 244 with squares of 2 and 370 with squares of one metre. The length grows when the grid becomes finer, like the coast of an island measured with a smaller and smaller pair of dividers. With $D\approx1.6$, halving the side of the squares multiplies the length measured by about $2^{0.6}\approx1.5$: with squares of half a metre it would be about 560 metres.

Gisella tries to extrapolate down to a centimetre. From a metre to a centimetre the side is reduced a hundred times, and the number of squares grows $100^{1.6}\approx1600$ times: about 590 thousand squares, and a length of almost six kilometres. Ubaldo stops her. The channels are a few decimetres wide, and below that scale the photograph shows the bottom of a furrow, a surface, and the power law ceases to hold. Above 16 metres too the law breaks off, because the whole web is 31 metres wide. The dimension estimated describes the network between these two scales, and only there. For the dust, Ubaldo decides to use the area of the channels measured on the photograph at a resolution of a decimetre, instead of a length that depends on the grid.

## What remains {#bilancio}

Counting the squares of a finer and finer grid turns a branching shape into a power law, and the slope of the line on logarithmic axes estimates its dimension: about 1.6 for the Ulqua channels, between a line and a surface. The length of a figure like this grows with the resolution, and extrapolation is valid only in the interval of scales in which the law was observed.

## Check questions {#controllo}

::: esercizio A slope from two points [base]
With 40 squares of 4 metres and 370 squares of one metre, estimate the dimension with the slope between the two points.
>>> soluzione
The side is reduced 4 times and the number grows $370/40=9.25$ times: $D\approx\ln9.25/\ln4\approx1.61$.
:::

::: esercizio The dimension of the Cantor set [base]
The Cantor set is obtained by removing the central third of a segment and repeating on every part. How many copies and what reduction factor? What is the dimension?
>>> soluzione
Two copies reduced to a third: $D=\log2/\log3\approx0.63$, between that of a point and that of a segment.
:::

::: esercizio A coarser grid [medio]
If with squares of 32 metres the whole photograph were a single square, what slope would be obtained between 32 and 16 metres? Why should it not be used for the estimate?
>>> soluzione
From 1 to 4 squares the slope is $\log_24=2$. At those scales every square contains a piece of channel and the count measures only the area occupied by the photograph: the power law of the network appears below the size of the network itself.
:::
