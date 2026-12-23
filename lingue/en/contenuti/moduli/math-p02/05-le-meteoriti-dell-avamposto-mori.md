---
id: m05
titolo: The meteorites of the Mori outpost
sottotitolo: A laboratory on the density of six meteorite fragments collected on the blue ice; masses and volumes measured, the line through the origin chosen with least squares, the deviations that reveal an anomalous fragment, the median of the ratios that resists the odd value and the weights that change the result
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: least squares and orthogonal projection; median and mean as optimal choices; quantities, units and scales; norms and distances
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Tre misure, due parametri e una proiezione”, “Attribuire alle misure pesi diversi” and “Una sede centrale: mediana oppure media”, and problem AV-P02.03; for the density of ordinary chondrites, around 3.3–3.4 g/cm³, the measurements published by Britt and Consolmagno (2003); the fragments and the measurements are invented
---
## Dark stones on blue ice {#ghiaccio}

At the Excubitorium Mori, 1.7 km from the colony {{colonia}}, seven researchers study the meteorites that the wind uncovers on the blue ice. The wind slowly wears away the surface of the ice, and the stones that fell from the sky over very long times, scattered at first through its thickness, stay on the surface, dark on the light background. On Earth the same thing happens in some areas of Antarctica, where a large part of the known meteorites is collected. Brunella Zanardelli has brought six fragments to the laboratory, and Romilda Ferracuti’s class has to estimate their density, one of the first data by which a meteorite is classified.

## The measurements {#misure}

Each fragment is weighed on a precision balance, then immersed in a graduated vessel, in the heated laboratory, to measure its volume from the rise of the liquid. Fosca Benvenuti fixes the units before writing: grams for the masses, cubic centimetres for the volumes, so grams per cubic centimetre for the density. The results are these:

| fragment | volume (cm³) | mass (g) | mass/volume ratio |
|---|---|---|---|
| 1 | 10.0 | 33.8 | 3.38 |
| 2 | 15.0 | 49.9 | 3.33 |
| 3 | 20.0 | 67.4 | 3.37 |
| 4 | 25.0 | 83.2 | 3.33 |
| 5 | 30.0 | 101.0 | 3.37 |
| 6 | 12.0 | 30.1 | 2.51 |

## A line through the origin {#retta}

If all the fragments have the same density $\rho$, the mass is proportional to the volume: $m=\rho V$. Romilda stresses that the model is a line through the origin, because a zero volume has zero mass: a constant term, like that of any line, would have no physical meaning. The six points do not lie exactly on a line, and we have to state how the deviations are measured.

With the least squares criterion $\rho$ is chosen so as to minimise the sum of the squares of the vertical deviations, $\sum(m_i-\rho V_i)^2$. The masses form a vector with six coordinates, the volumes another, and the predictions $\rho V$ all lie on a line in the six-dimensional space. The best prediction is the perpendicular projection of the vector of the masses on that line, and the condition that the residual be perpendicular to the vector of the volumes gives
$$\rho=\frac{\sum m_iV_i}{\sum V_i^2}.$$
With all six fragments the class obtains $\rho\approx3.30$ g/cm³.

## The deviations {#scarti}

Before trusting the number, Romilda asks the class to look at the deviations, that is the differences between the masses measured and those predicted. For the first five fragments they are positive and between 0.4 and 1.9 g. For the sixth the deviation is about $-9.5$ g, much larger than the others and of opposite sign. Fosca also notes that the first five deviations all have the same sign: the line passes below almost all the points, dragged down by a single fragment.

Brunella examines the sixth fragment with a lens and finds the explanation. It is porous, with cracks filled with ice, which weighs little more than a quarter as much as rock for the same volume. The figure is correct: it is an altered meteorite, different from the others, and its mean density tells another story.

Without the sixth fragment the estimate becomes $\rho\approx3.35$ g/cm³, and the deviations of the five fragments, between $-0.6$ and $+0.4$ g, change sign irregularly, as one expects from random errors of measurement. The sum of their squares falls from about 97 to less than 1. Brunella recalls that ordinary chondrites, the most common stony meteorites, have densities around 3.3–3.4 g/cm³: the five fragments are compatible with this class.

## The median of the ratios {#mediana}

Fosca proposes another road, which avoids deciding which fragments to exclude: working out the ratio between mass and volume for each fragment and taking the median. The six ratios, in order, are 2.51, 3.33, 3.33, 3.37, 3.37, 3.38, and the median lies between the third and the fourth, about 3.35. The mean of the six ratios, instead, is about 3.21, lowered by the porous fragment.

Romilda explains the difference. The mean is the choice that minimises the sum of the squares of the distances from the data, and a distant value weighs with the square of its distance. The median minimises the sum of the distances, and a distant value weighs only as much as its distance, without being able to drag the result beyond the central data. This is why the median resists an anomalous value. The price is that the median ignores how far away the odd value is and is silent about the anomaly, which the deviations instead show.

## Different weights {#pesi}

Lamberto Lucchesini, who calibrated the graduated vessel, observes that the volume is read with an error of about half a cubic centimetre, the same for all the fragments. For a fragment of 10 cm³ it is 5%, for one of 30 cm³ less than 2%. The measurements of the large fragments are therefore more reliable, in proportion. The least squares criterion with the line through the origin already gives more importance to the large fragments, because their volumes weigh squared in the formula.

Fosca tries the opposite criterion, in which every fragment counts equally in proportion: the squares of the relative deviations, divided by the volume, are minimised. The result is the mean of the ratios, 3.21 with all six fragments. Romilda points out that two reasonable criteria give different results, 3.30 and 3.21, and that the choice of the weights is part of the model, to be stated beside the result. Without the porous fragment, the two criteria both give about 3.35: when the data are consistent, the criterion matters little.

## How precise the density is {#precisione}

Finally Brunella asks with how many digits the result should be written. The ratios of the five regular fragments lie between 3.33 and 3.38, and their median and the least squares estimate agree at 3.35 within the hundredths. Fosca proposes writing $3.35\pm0.03$ g/cm³, half the interval occupied by the ratios, and Romilda approves the choice as a cautious estimate, recalling that with more fragments the uncertainty of the estimate would decrease. Lamberto adds that the graduated vessel was calibrated with water at the temperature of the laboratory: if the calibration had a systematic error, all the volumes would be wrong in the same direction, and no mean would correct it.

## What remains {#bilancio}

A model of proportionality is a line through the origin, and least squares choose its coefficient by projecting the vector of the measurements on the line of the predictions. The deviations should always be looked at: one very large deviation of opposite sign, or deviations all of the same sign, signal that something is wrong in the model or in the data. The median resists anomalous data, the mean follows them. Different weights give different results when the data are not consistent, and the choice should be stated. Brunella records five chondrites with a density of 3.35 g/cm³ and an altered fragment to be studied separately.

## Check questions {#controllo}

::: esercizio The formula of the line through the origin [medio]
With fragments 1, 3 and 5 alone, work out $\rho=\sum m_iV_i/\sum V_i^2$.
>>> soluzione
$\sum m_iV_i=338+1348+3030=4716$, $\sum V_i^2=100+400+900=1400$, $\rho\approx3.37$ g/cm³.
:::

::: esercizio The median of seven ratios [medio]
A seventh fragment has a ratio of 7.8, that of an iron meteorite. How do the median and the mean of the seven ratios change with respect to the previous six?
>>> soluzione
In order: 2.51, 3.33, 3.33, 3.37, 3.37, 3.38, 7.8: the median is 3.37, almost unchanged. The mean goes from about 3.21 to about 3.87.
:::

::: esercizio The reason for perpendicularity [medio]
Check that, with the five fragments and $\rho=3.353$, the sum $\sum(m_i-\rho V_i)V_i$ is almost zero, and explain what it means geometrically.
>>> soluzione
The deviations are about 0.27, $-0.40$, 0.34, $-0.63$, 0.41, and the sum weighted with the volumes is $2.7-6.0+6.8-15.8+12.3\approx0$. The vector of the deviations is perpendicular to the vector of the volumes: the prediction is the perpendicular projection of the masses on the line of the predictions.
:::
