---
id: m12
titolo: The wake of the Caora wreck
sottotitolo: Eight fragments of a crashed courier, with their coordinates on the ground, become an elongated cloud of points; the principal direction calculated from the eigenvectors, the share of the spread that it explains, the projection of the fragments along the trajectory and the mistake that arises when one coordinate is written in a different unit
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: principal components; eigenvectors and eigenvalues; quantities, units and scales; least squares and orthogonal projection; norms and distances
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Direzioni che la trasformazione riconosce” and “Le stesse direzioni in una nuvola di misure”, and problem AV-P02.06; the positions of the fragments are invented
---
## A crashed courier {#corriere}

The Naufragium Caora is what remains of a courier that crashed thirty-three years ago while it was descending towards the colony {{colonia}}. In so thin an air only the engines could slow the descent, and when they failed the hull hit the ground at high speed and broke in two. Taking it back into orbit would require exceeding the planet’s escape velocity, almost twelve kilometres per second, and nobody has ever tried. Around the two halves of the hull the fragments are scattered, and Agenore Mancinelli, who has to mark out a new track for the mine’s rovers, wants to know in which direction the debris field stretches.

## The data {#dati}

Lamberto Lucchesini measured eight large fragments with a positioning receiver, and wrote their coordinates in metres towards the east and towards the north, with respect to their mean point:

| fragment | east (m) | north (m) |
|---|---|---|
| 1 | −54 | −27 |
| 2 | −32 | −25 |
| 3 | −20 | −6 |
| 4 | −3 | −5 |
| 5 | 2 | 7 |
| 6 | 20 | 6 |
| 7 | 33 | 23 |
| 8 | 54 | 27 |

Fosca Benvenuti first of all checks the units: both coordinates are in metres, therefore comparable, and the sums of each column are zero, because the data are already centred.

## The principal direction {#direzione}

Romilda Ferracuti proposes looking for the line through the origin that best approximates the cloud of points, minimising the sum of the squares of the perpendicular distances of the fragments from the line. As in the analysis of the outpost’s meteorites, the sum of the squared distances from the centre is fixed, and by Pythagoras’ theorem it is divided between the part along the line and the perpendicular one: minimising the second is equivalent to maximising the first.

With the data arranged in the rows of a matrix $X$, the class calculates
$$X^{T}X=\begin{pmatrix}\sum e^2&\sum en\\\sum en&\sum n^2\end{pmatrix}=\begin{pmatrix}8758&4744\\4744&2758\end{pmatrix}.$$
The direction sought is the eigenvector of this matrix with the largest eigenvalue. For a symmetric matrix with two rows the eigenvalues are $\tfrac{a+c}{2}\pm\sqrt{\left(\tfrac{a-c}{2}\right)^2+b^2}$, where $a$ and $c$ are the elements on the diagonal and $b$ the one off it: here $5758\pm\sqrt{3000^2+4744^2}\approx5758\pm5613$, that is about 11,371 and 145. The angle $\theta$ of the principal direction, measured from the east towards the north, satisfies $\tan2\theta=2b/(a-c)=9488/6000$, and is about 28.8°.

The debris field therefore stretches along a line inclined at about 29° towards the north with respect to the east. The share of the spread explained by this direction is $11{,}371/11{,}516\approx98.7\%$: the cloud is almost a segment. The small eigenvalue, 145, is the sum of the squares of the perpendicular distances, and gives a typical distance from the line of $\sqrt{145/8}\approx4.3$ m.

Fosca asks what the second eigenvector, perpendicular to the first, says. Along it the cloud is narrow: the distances from the principal line have a typical value of about 4 m. Brunella observes that the width of the wake is comparable with that of the courier’s hull, and that the fragments scattered mostly in the direction of motion, hardly widening sideways. The cloud therefore has a shape that confirms the interpretation: a body that arrives grazing the ground leaves a long, narrow wake, while a body that falls almost vertically scatters its fragments over a rounder area, and the two eigenvalues would be more alike.

## Along the trajectory {#proiezione}

Projecting each fragment on the principal direction, that is calculating the scalar product of its coordinates with the unit vector $(0.876;\,0.482)$, the class obtains the position of each fragment along the wake: about $-60$, $-40$, $-20$, $-5$, $5$, $20$, $40$ and $60$ m. The fragments are spread over 120 m, symmetrically about the centre. The perpendicular distances from the line all stay below 7 m.

Agenore asks from which side the courier was arriving. Romilda answers that the principal direction identifies the line and leaves its sense undetermined: a vector and its opposite identify the same line, and the cloud is symmetrical with respect to the centre. For the sense further information is needed. Lamberto finds it in the report of the inquiry, which places the first contact with the ground at the far south-west end of the wake, where the lightest fragments fell. The courier was arriving from the south-west, along a route that pointed towards the colony.

## The mistake with the units {#unita}

Fosca tells that a first list of the fragments, compiled years ago, gave the north coordinate in decimetres, because of a wrong setting of the instrument. With those numbers, ten times larger for the north coordinate alone, the same analysis gives a principal direction inclined at about 80° towards the north: almost due north, instead of north-east. The cloud seems elongated in the direction in which the numbers are larger, even though on the ground it is not.

Romilda draws from it the rule already met several times on the path. The principal components depend on the units of the coordinates. When the coordinates are of the same nature, like two distances, they should be expressed in the same unit; when they are different quantities, a scale has to be stated for each before looking for the directions.

## What remains {#bilancio}

A centred cloud of points is summed up by the eigenvectors of the matrix $X^{T}X$: the one with the largest eigenvalue is the direction of maximum spread, and the ratio between its eigenvalue and the sum of the eigenvalues says how much spread it explains. The smallest eigenvalue measures the perpendicular spread. The principal direction identifies a line without a sense, and the sense requires other information. The coordinates should be expressed in consistent units, because the principal direction changes with the scales. Agenore marks out the new track for the rovers perpendicular to the wake, where it crosses the debris field over the shortest stretch.

## Check questions {#controllo}

::: esercizio A cloud of four fragments [medio]
The fragments $(4;0)$, $(-4;0)$, $(0;1)$ and $(0;-1)$ are centred. Work out $X^{T}X$, the principal direction and the share of the spread that it explains.
>>> soluzione
$X^{T}X$ has diagonal 32 and 2 and zeros elsewhere. The principal direction is the east axis, with eigenvalue 32: it explains $32/34\approx94\%$ of the spread.
:::

::: esercizio The projection of a fragment [medio]
Project fragment 7, $(33;23)$, on the direction $(0.876;0.482)$ and work out its distance from the line.
>>> soluzione
Projection: $33\cdot0.876+23\cdot0.482\approx28.9+11.1=40.0$ m. The distance from the centre is $\sqrt{33^2+23^2}\approx40.2$ m, so the distance from the line is $\sqrt{40.2^2-40.0^2}\approx4.2$ m.
:::

::: esercizio The same list in decimetres [medio]
Explain why multiplying the north coordinate alone by 10 shifts the principal direction towards the north, using the formula for $\tan2\theta$.
>>> soluzione
With the north coordinate multiplied by 10, $b$ becomes 10 times as large and $c$ 100 times: $a-c$ becomes negative and large, and $2\theta$ passes into the second quadrant, close to 160°. The principal direction approaches the north axis because the apparent variance of the north coordinate dominates the others.
:::
