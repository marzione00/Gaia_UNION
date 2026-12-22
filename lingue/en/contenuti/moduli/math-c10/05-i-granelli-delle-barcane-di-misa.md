---
id: m05
titolo: The grains of the Misa barchans
sottotitolo: [sottotitolo] A laboratory on the crescent dunes, where thirty grains of sand measured under the microscope become a frequency table, a histogram with classes of different widths, a mean, a median and a standard deviation, and the wind register shows a variable for which the mean makes no sense
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:barcane
concetti: frequency distributions and histograms; mean, median and mode; variance and standard deviation; conclusions proportionate to the data
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Raccolta e rappresentazione dei dati”, with the sub-paragraph “Dati e distribuzioni di frequenza”, “Centro e dispersione” and “Scegliere una conclusione proporzionata ai dati”; the measurements are invented
---
## [tit] The crescent dunes {#dune}

The Arenae Misa are four crescent dunes, from 3.1 to 6.9 metres high, with their horns pointing north-west: the prevailing wind blows from the south-east. Barchans form where the wind almost always blows from the same direction and sand is scarce; the side exposed to the wind is gentle, the opposite one steep, close to the angle of repose of sand. Annunziata Varchi brings the class here for a statistics laboratory, with a portable microscope, a ruler and the wind register of the station closest to {{colonia}}.

## [tit] The measurements {#misure}

Ippolito Gualandi takes a pinch of sand from the crest of the lowest dune and puts thirty grains of it under the microscope, which has a scale graduated to the hundredth of a millimetre. Ordered from the smallest to the largest, the diameters are, in millimetres:

0.12; 0.14; 0.15; 0.16; 0.17; 0.17; 0.18; 0.18; 0.19; 0.19; 0.20; 0.20; 0.20; 0.21; 0.21; 0.22; 0.22; 0.23; 0.23; 0.24; 0.25; 0.26; 0.27; 0.28; 0.30; 0.32; 0.35; 0.38; 0.42; 0.48.

Annunziata asks the class to state before any calculation what has been measured: the diameter of thirty grains taken from the crest of one dune, on one day, with an instrument that reads to the hundredth of a millimetre. A conclusion about the grains of all the dunes would require other samples, taken at different points.

## [tit] Table and histogram {#tabella}

Thirty values are too many to be read one by one, and the class groups them into classes:

| class (mm) | 0.10-0.15 | 0.15-0.20 | 0.20-0.25 | 0.25-0.30 | 0.30-0.50 |
|---|---|---|---|---|---|
| grains | 2 | 8 | 10 | 4 | 6 |

Each class includes its left end point and excludes its right one, except the last, which includes them both. The absolute frequencies add up to 30, the relative ones to 1; the most numerous class, the one between 0.20 and 0.25 millimetres, is the modal class.

For the histogram Ippolito draws five bars as high as the frequencies, and Annunziata stops him. The last class is 0.20 millimetres wide, four times the others, and a bar of height 6 would make that class look richer than it is. In a histogram with classes of different widths it is the area of the bar that represents the frequency, and the height is the density, that is the frequency divided by the width. Measuring the widths in units of 0.05 millimetres, the heights become 2, 8, 10, 4 and $6/4=1.5$: the tail of the coarse grains is long and low.

## [tit] The centre {#centro}

The sum of the thirty diameters is 7.12 millimetres, and the mean is $7.12/30\approx0.237$ millimetres. The median is the central value of the ordered data: with thirty values, the mean of the fifteenth and the sixteenth, $(0.21+0.22)/2=0.215$ millimetres. The mode, the most frequent value, is 0.20 millimetres, which appears three times.

The mean exceeds the median, and Annunziata asks why. The few coarse grains, up to 0.48 millimetres, push the mean upwards, while the median depends only on the central position and ignores how large the extreme values are. Ippolito tries replacing the last grain with one of 0.98 millimetres: the mean rises to about 0.254, the median stays 0.215. A distribution with a long tail towards the right is called skewed, and in it the mean and the median tell different stories.

With grouped data the single values are no longer available. Using the midpoints of the classes and the frequencies, the estimated mean is $(0.125\cdot2+0.175\cdot8+0.225\cdot10+0.275\cdot4+0.40\cdot6)/30\approx0.247$ millimetres, a hundredth more than the true mean. The difference comes from the last class, a wide one, in which the grains crowd towards the bottom and the midpoint overestimates them. The mean calculated from the classes is an estimate, to be stated as such.

## [tit] Spread {#dispersione}

The centre does not say how scattered the values are. The range, maximum minus minimum, is $0.48-0.12=0.36$ millimetres, but it depends only on the two extreme values. The variance uses all the data: it is the mean of the squares of the deviations from the mean,
$$\sigma^2=\frac1n\sum_{i=1}^{n}(x_i-\bar x)^2,$$
and for the thirty grains it is about 0.0068 square millimetres. The standard deviation, its square root, goes back to the unit of the data: about 0.082 millimetres. Ippolito notes that the deviations from the mean, before being squared, add up to zero, as for every set of data: this is why spread is measured with squares, which are all positive.

## [tit] The wind {#vento}

The last part of the laboratory uses the wind register: 60 readings, one every six hours for fifteen days. The wind came from the south-east 34 times, from the east 10, from the south 8, from other directions 8. The variable is qualitative: the directions have names and no useful numerical order. The mode makes sense, the south-east, with a relative frequency of $34/60\approx57\%$, and so do the relative frequencies of each direction; a “mean direction” calculated with the names makes no sense, nor does a median.

The mode explains the shape of the dunes: a wind that blows for more than half of the time from the same direction always pushes the sand towards the north-west, and the barchans turn their horns in that direction.

## What remains {#bilancio}

A statistics laboratory begins by stating what has been measured, on which objects and with which instrument. A frequency table sums up the data, and in a histogram with classes of different widths the height is the density, because the area represents the frequency. The mean uses all the values and is sensitive to the extreme ones, the median depends on the central position, the mode on the most frequent value; in a skewed distribution the three measures differ. The mean calculated from the classes is an estimate. The variance and the standard deviation measure spread with the squares of the deviations. For a qualitative variable only the mode and the frequencies make sense. The class writes in its notebook: the grains of the crest have a median of 0.215 millimetres and a tail of coarse grains.

## Check questions {#controllo}

::: esercizio [blocco] A median with an odd number of data [medio]
If the coarsest grain is removed, what are the new median and the new mean of the 29 grains?
>>> soluzione
The median is the fifteenth value, 0.21 millimetres. The mean is $(7.12-0.48)/29\approx0.229$ millimetres.
:::

::: esercizio [blocco] Heights of a histogram [medio]
Three classes of times, $[0;5)$, $[5;10)$ and $[10;30]$ minutes, have frequencies 10, 15 and 20. Work out the heights of the bars in observations per minute.
>>> soluzione
The widths are 5, 5 and 20: heights $10/5=2$, $15/5=3$ and $20/20=1$. The last class, the most numerous, has the lowest bar.
:::

::: esercizio [blocco] A variance by hand [medio]
Work out the mean, variance and standard deviation of 2, 4, 4, 6.
>>> soluzione
Mean 4; deviations $-2$, 0, 0, 2; squares 4, 0, 0, 4; variance $8/4=2$; standard deviation $\sqrt2\approx1.41$.
:::
