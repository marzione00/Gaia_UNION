---
id: m15
titolo: The Alal boulder as a seismometer
sottotitolo: [sottotitolo] A balanced boulder stands as long as the vertical through its centre of mass falls inside its support; the bridge to geology passes through the threshold of acceleration that would topple it, a function of its shape, read in reverse to estimate the earthquakes of the past and composed with erosion to predict its future
tipo: ponte
livello: applica
minuti: 35
luogo: raro:masso
concetti: elementary functions; increase and decrease; inverse function; composition of functions; function, domain and codomain
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Grafici delle funzioni elementari”, “Iniettività, suriettività e possibilità di invertire” and “Comporre funzioni e controllare gli ingressi”; for the use of balanced rocks as indicators of past earthquakes, the geological literature on precariously balanced rocks; the measurements of the boulder are working hypotheses
c-W: 384000*g/1000
c-ac: 0.25*g
---
## [tit] The balanced boulder {#masso}

The Saxum Alal weighs about 384 tonnes and stands in balance on a pedestal of rock, which the sand-laden wind has worn away lower down, where the grains bounce most often. With the planet’s gravity its weight is about {{W|0}} kilonewtons. The boulder stays in balance as long as the vertical that passes through its centre of mass falls inside the area of support, and this condition is the same with any gravity: gravity decides how much the boulder weighs, and leaves unchanged the point at which it would fall.

Ruggero Tassinari tells Benedetta Marangoni and the class that on Earth geologists use balanced rocks as natural seismometers. A strong enough earthquake would have toppled them; if they have been standing for thousands of years, no earthquake of that strength has reached them. To turn the idea into a number we need a function.

## [tit] The condition of equilibrium {#equilibrio}

During an earthquake the ground accelerates horizontally. For the boulder it is as if, together with the weight $mg$ directed downwards, a horizontal push $ma$ acted, applied at the centre of mass. The boulder would rotate about the edge of the support on the side towards which it is pushed.

Let us call $h$ the height of the centre of mass above the support and $b$ the horizontal distance between the vertical through the centre of mass and the edge. The weight tends to bring the boulder back into position, with a moment $mg\,b$; the push tends to overturn it, with a moment $ma\,h$. The boulder stays still as long as the first prevails:
$$ma\,h<mg\,b\quad\Longleftrightarrow\quad\frac ag<\frac bh.$$
The mass cancels, and the condition depends only on the shape. The threshold, expressed as a fraction of $g$, is
$$\alpha=\frac bh.$$

## [tit] A function of the shape {#forma}

Ruggero has measured the boulder: the centre of mass is about 2.4 metres above the support, and the nearest edge is about 0.6 metres from its vertical. The threshold is $\alpha=0.6/2.4=0.25$: a horizontal acceleration equal to a quarter of $g$, that is about {{ac|2}} m/s² with the planet’s gravity, would topple the boulder.

Tobia Ranuzzi remarks that the threshold is a function of two quantities. With the height fixed, $\alpha(b)=b/h$ is a linear function of $b$, increasing: a wider support makes the boulder more stable. With $b$ fixed, $\alpha(h)=b/h$ is a branch of the reciprocal, decreasing: a higher centre of mass makes the boulder more fragile. Benedetta adds that the physical domain is made of positive values, and that for $b=0$ the threshold vanishes: the centre of mass is above the edge, and a breath is enough.

## [tit] The boulder as a seismometer {#sismometro}

The threshold can also be read in reverse. If the boulder has stayed standing for a certain time, no earthquake in that time has exceeded the threshold. The geologist’s question is an inverse one: from the shape of the boulder, what is the greatest acceleration that the place has known? For a given boulder the answer is $a_{max}<\alpha\,g$, and a set of boulders with different thresholds, some fallen and others standing, makes it possible to enclose the maximum acceleration in an interval.

Ruggero shows the map of the boulders of the region. Three standing boulders have thresholds of 0.25, 0.31 and 0.40; two boulders that fell recently, recognisable from the fresh fragments, had estimated thresholds of 0.12 and 0.18. If the collapses and the surviving boulders refer to the same earthquake, its maximum acceleration was between 0.18 and 0.25 times $g$. The estimate requires knowing the age of the boulders and of the collapses, which geologists obtain with other methods, and this is why it is an estimate by intervals.

## [tit] The pedestal that wears away {#erosione}

The wind wears away the pedestal, and the distance $b$ decreases with time. Suppose that $b$ is reduced by 2 millimetres every century: with $t$ in centuries from today, $b(t)=0.6-0.002\,t$. The threshold over time is the composition $\alpha(b(t))=(0.6-0.002\,t)/2.4$, a decreasing affine function.

The inverse answers the question about the future: how long will it take for the threshold to fall to 0.1, a value that even a modest earthquake might exceed? From $(0.6-0.002\,t)/2.4=0.1$ we obtain $0.6-0.002\,t=0.24$, that is $t=180$ centuries. The domain of the composition ends for $b=0$, that is at 300 centuries: at that point the boulder would fall on its own. Benedetta recalls that the rate of erosion is a hypothesis, and that the result is worth as much as the hypothesis.

## [tit] The direction of the push {#direzioni}

Tobia points out that the support of the boulder is irregular, and that the edge is not at the same distance from the vertical of the centre of mass in all directions. Ruggero has measured four distances: 0.6 metres towards the east, 0.9 towards the west, 1.1 towards the north and 0.75 towards the south. The corresponding thresholds, with $h=2.4$ metres, are 0.25, 0.375, about 0.46 and about 0.31. An earthquake may push from any direction, and the boulder falls if the push exceeds the threshold of the direction in which it occurs. The effective threshold, for an earthquake of unknown direction, is therefore the smallest of the four, 0.25: the value used so far.

The effective threshold is a function of the four distances, their minimum divided by $h$. Benedetta remarks that the minimum of several increasing functions is still increasing in each of them: widening the support in any direction never lowers the threshold, and it raises it only if that direction was the weakest. The inverse question has a simple answer: for a threshold of at least 0.3 in all directions, each distance must exceed $0.3\cdot2.4=0.72$ metres.

## What remains {#bilancio}

The condition of equilibrium of a balanced boulder is a comparison between two moments, and the threshold of acceleration that would topple it is the ratio $b/h$, independent of the mass and, as a fraction of $g$, of gravity. The threshold grows with the width of the support and decreases with the height of the centre of mass, like a linear function and a branch of the reciprocal. With an irregular support the effective threshold is the smallest among those of the various directions. Read in reverse, the threshold of a boulder still standing limits past earthquakes; composed with erosion, it predicts when the boulder will become fragile. Ruggero adds the Saxum Alal to the map of the region’s natural seismometers.

## Check questions {#controllo}

::: esercizio [blocco] A taller boulder [medio]
A boulder has its centre of mass 3 metres above the support and the edge 0.45 metres from the vertical. Work out the threshold and compare it with that of the Saxum Alal.
>>> soluzione
$\alpha=0.45/3=0.15$, lower than 0.25: the boulder is more fragile, and would fall with an acceleration equal to 15% of $g$.
:::

::: esercizio [blocco] The threshold in m/s² [medio]
What acceleration, in m/s², corresponds to the threshold of 0.15 on the planet? And on Earth, with $g\approx9.81$ m/s²?
>>> soluzione
On the planet $0.15\cdot{{g|2}}\approx1.78$ m/s²; on Earth $0.15\cdot9.81\approx1.47$ m/s². The shape decides the fraction of $g$, gravity the absolute value.
:::

::: esercizio [blocco] The spontaneous collapse [medio]
With the assumed erosion, after how many centuries does the threshold of the Saxum Alal fall to 0.2?
>>> soluzione
$(0.6-0.002\,t)/2.4=0.2$ gives $0.6-0.002\,t=0.48$, so $t=60$ centuries.
:::

::: esercizio [blocco] An earthquake from the north [medio]
With the four distances measured by Ruggero, which threshold holds for a push directed towards the north? Would an earthquake of 0.35 times $g$ directed towards the north topple the boulder?
>>> soluzione
The threshold towards the north is $1.1/2.4\approx0.46$. An acceleration of 0.35 times $g$ stays below it: in that direction the boulder stands, while towards the east, with a threshold of 0.25, it would fall.
:::
