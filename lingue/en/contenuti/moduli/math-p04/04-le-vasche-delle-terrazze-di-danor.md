---
id: m04
titolo: The pools of the Scalae Danor
sottotitolo: An analogy for the integral and the fundamental theorem; travertine pools as steps that approximate a slope, the sum of the drops that reconstructs the difference in height, the rim that grows by adding up rates of deposit, and the points where the image stops working
tipo: analogia
livello: base
minuti: 35
luogo: raro:travertino
concetti: Riemann sums and integral; fundamental theorem of calculus; derivative as linear approximation
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “Rettangoli, sezioni e integrale di Riemann” and “Il teorema fondamentale e le primitive”; formation of travertine by loss of carbon dioxide; the measurements of the pools are invented
---
## Nine pools on the slope {#vasche}

The Scalae Danor are nine travertine pools arranged in steps along a slope, each lower than the one before. The underground water that feeds them is rich in carbon dioxide and dissolves the limestone of the rocks it crosses. When it gushes out, it loses part of the gas, and the dissolved calcium carbonate is deposited. The deposit grows faster on the rims, where the water flows quickly and loses more gas, and so the rims rise and the pools stay full. Gilberta Mazzocchi takes the class of the colony {{colonia}} to the terraces, with masks and a levelling staff, and proposes using them as an image of two ideas of calculus.

Ninfa Bellagamba and her classmates measure every pool: the width along the slope and the drop between its surface and that of the next pool. The pools are about 3 m wide each, and the nine drops, from top to bottom, are 0.9, 0.8, 0.8, 0.7, 0.7, 0.6, 0.6, 0.5 and 0.4 m.

## Steps and slope {#gradini}

In section the terraces are a staircase: horizontal stretches, the surfaces of the water, separated by vertical drops, the rims. The slope on which they rest is instead a continuous curve. Gilberta asks the class to compare the two. Every step has a width and a drop, and the ratio of drop to width is an average slope of the hillside in that stretch: 0.30 for the first pool, about 0.13 for the last. The hillside is steeper at the top and gentler at the bottom.

If there were twice as many pools, each half as wide, the staircase would follow the hillside more closely, and the ratios of drop to width would approach the slope of the hillside at each point. With narrower and narrower pools, the ratios would tend to the derivative of the profile. It is the image of the derivative as a limit of difference quotients, read in the stone.

## The sum of the drops is the difference in height {#somma}

Ninfa adds up the nine drops and obtains 6.0 m. Then with the levelling staff she measures the difference in height between the surface of the first pool and the foot of the rim of the last, and finds the same number. The coincidence has a precise reason: every drop is the difference between two successive surfaces, and when we add them all the intermediate surfaces cancel out, as in the terms of a telescoping sum. The difference between the first and the last is left.

Gilberta translates this into symbols. If $f$ is the profile of the hillside and the pools divide the stretch from $a$ to $b$ into parts of width $\Delta x$, every drop is about the slope times the width, $f'(x_k)\,\Delta x$, and the sum of the drops is a Riemann sum of the derivative. When the pools become narrower and narrower, the sum tends to the integral of the derivative, and the cancellation of the intermediate terms stays exact at every step:
$$\int_a^b f'(x)\,dx=f(b)-f(a).$$
It is the fundamental theorem of calculus: adding up the local changes gives back the total change. Ninfa observes that the difference in height can be measured in two ways, adding the drops one by one or comparing only the two ends, and that the theorem guarantees that the two ways give the same result.

## The rim that grows {#bordo}

The second image concerns time. Olimpia Sbaraglia, the volcanologist, has measured for years the growth of the rim of the third pool: on average a few millimetres a year, faster in the seasons when the spring brings more water. The rate of deposit changes, and the height gained by the rim over a period is the sum, instant by instant, of the rate times the time elapsed: an integral.

Olimpia adds a detail that makes the image precise. If in one season the flow of the spring doubles for a month, the rim grows more in that month; but the total height after ten years depends only on the sum of all the growths, whatever the order in which they happened. Accumulation forgets the order and keeps the total. On the contrary, the rate of deposit at a certain instant is obtained from the height of the rim only by looking at how this changes around that instant: it is the derivative of the accumulated function.

Ninfa proposes using the terraces the other way round too. If only the height of the rim year by year were known, the rate of deposit could be reconstructed by looking at how much the rim grows from one year to the next: it is the difference quotient, and in the limit the derivative. The two operations, adding up the growths to have the height and comparing the heights to have the growth, are inverses of each other. Olimpia notes that in practice the second is more delicate: the measurements of the height have an error of a few millimetres, similar to the growth of a year, and the rate obtained from two close measurements is very uncertain, while the sum of many growths is reliable.

## Where the image gives way {#limiti}

Gilberta asks the class to find the points where the analogy stops working. The first is the size of the steps: the pools cannot become arbitrarily narrow, and their staircase always remains a staircase, while the limit that defines the integral requires finer and finer subdivisions. The second concerns sign: on the hillside every drop goes down, while an integral can also add negative contributions, such as a climb, and contributions of opposite sign can cancel each other out. The third is regularity: the fundamental theorem asks for a continuous derivative, and a hillside with a vertical wall, where the slope is infinite, escapes the image.

Ninfa finds a fourth limit. The surfaces of the water are horizontal because of gravity, and the staircase of the pools always approximates the hillside from below or from above in a way determined by physics, while in Riemann sums the points at which the function is calculated can be chosen freely. Gilberta confirms: precisely the independence from the choice of the points is what makes the integral well defined, and the pools show only one case of it.

## What remains {#bilancio}

A staircase of pools approximates a hillside as a sum of rectangles approximates the area under a curve, and by narrowing the pools the ratios of drop to width tend to the derivative of the profile. The sum of the drops is the total difference in height, because the intermediate terms cancel out: it is the fundamental theorem, which links the integral of the derivative to the difference of the values at the ends. The height of a rim that grows is the integral of the rate of deposit. The image does not contain negative contributions, the limit of infinitely fine subdivisions and the freedom in the choice of the points.

## Check questions {#controllo}

::: esercizio The average slope [base]
With the data of the pools, what is the average slope of the hillside over the whole stretch of the terraces?
>>> soluzione
The difference in height is 6.0 m over $9\cdot3=27$ m of width: the average slope is $6.0/27\approx0.22$.
:::

::: esercizio Narrower pools [base]
If the profile of the hillside were $f(x)=0.01\,x^2$ in metres, with $x$ from 0 to 30, what would the total difference in height be? Check it as the integral of the derivative.
>>> soluzione
$f(30)-f(0)=9$ m. The derivative is $0.02\,x$, and $\int_0^{30}0.02\,x\,dx=0.01\cdot30^2=9$ m.
:::

::: esercizio The rim in ten years [medio]
The rim of a pool grows by 3 mm a year for seven years and by 6 mm a year for three years. How much has it grown in ten years? Would anything change if the three faster years came first?
>>> soluzione
$7\cdot3+3\cdot6=39$ mm. The order makes no difference: the total is the sum of the growths, that is the integral of the rate over the period.
:::
