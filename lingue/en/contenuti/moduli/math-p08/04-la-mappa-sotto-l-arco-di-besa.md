---
id: m04
titolo: The map under the Besa arch
sottotitolo: An analogy between a contraction and a map spread out on the ground it represents; the point of the map that coincides with the place depicted, the search for it by successive steps, the speed of convergence and the conditions without which the image stops working
tipo: analogia
livello: base
minuti: 35
luogo: raro:arco
concetti: orbits and fixed points; contractions and error estimates; stability and derivative at the fixed point
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Orbite, punti fissi e costruzione a ragnatela” and “Un intero intervallo che si contrae”; the map and the distances are invented
---
## A plain under the arch {#arco}

The Besa arch opens onto a plain a few kilometres from the colony {{colonia}}: it is 44 metres wide and 33 high, dug by water and wind in a layer of soft rock beneath a more resistant one. Under its own weight the rock is compressed along the curve, and the arch stands as long as its shape follows the line of the thrusts. Benvenuta Lazzarotto brings the class here with a map of the plain, drawn on a scale of 1 to 500 on a sheet one metre by eighty centimetres: the sheet represents a rectangle of ground of 500 metres by 400, which contains the arch and its surroundings.

Benvenuta spreads the map out on the ground, under the arch, turned in any direction, and asks the class a question: is there a point of the map that lies exactly above the point of the ground that it represents?

## A map is a contraction {#contrazione}

Soravi, a student who comes from the {{villaggio}}, observes that the question defines a function. With every point $x$ of the rectangle of ground we associate the point of the map that represents it, and then the point of the ground that lies beneath that point of the map; let $g(x)$ be this second point. The point sought is a fixed point of $g$. Benvenuta adds two observations. The first: the map lies inside the rectangle that it represents, so $g$ maps the rectangle into itself. The second: two points of the ground a distance $d$ apart are represented on the map by two points a distance $d/500$ apart, and so
$$|g(x)-g(y)|=\frac1{500}|x-y|.$$
The function $g$ is a contraction with factor $q=1/500$. The contraction theorem then guarantees that there is a single fixed point, and that it is reached from any starting point by repeating $g$.

## Looking for the point by steps {#ricerca}

The class turns the theorem into a procedure. Soravi stands beside the left pillar of the arch. On the map he finds the point that represents his position and walks to the point of the ground that lies beneath it: it is $g(x_0)$. He repeats the operation from the new position and obtains $g(x_1)$. Starting from about 30 metres from the point sought, after the first step he is about 6 centimetres away, after the second about a tenth of a millimetre. The third step would require a precision that the paper does not possess.

Benvenuta links the procedure to the estimates of the chapter on contractions. After $n$ steps the distance from the fixed point is at most $q^n$ times the initial distance, and the a posteriori estimate, with the factor $q/(1-q)$, is here about $1/499$: the distance between two successive positions, divided by 499, is a guaranteed limit for the error. With a map on a scale of 1 to 2, by contrast, the contraction factor would be $\frac12$, and every step would only halve the distance: to arrive at a centimetre starting from 30 metres twelve steps would be needed.

## The map within the map {#immagine}

A classmate of Soravi’s proposes a way of seeing the point without walking. The map represents all the ground, including the map itself, which lies upon it; so on the map there should appear, on a scale of 1 to 500, a little rectangle that represents the map. That little rectangle, in its turn, contains an even smaller one, and so on. The nested rectangles shrink 500 times at each stage and close in around a single point: the fixed point. Benvenuta recognises in the image the argument of the proof: the successive images of the whole rectangle, $g(I)$, $g(g(I))$ and those that follow, have dimensions that decrease like the powers of $q$, and their intersection contains a single point.

Romualdo Pezzimenti, who is accompanying the class, adds a variant. If the map were printed on a scale of 1 to 1, as large as the ground and turned through a certain angle, the function $g$ would preserve distances: it would be a rotation, with a fixed point at the centre of rotation but without any convergence, because every step would make Soravi turn around that point at the same distance. The factor $q<1$ is what produces the approach.

## Where the image gives way {#limiti}

Benvenuta lists the conditions that the image conceals. The first concerns containment. If the map were spread out partly outside the rectangle that it represents, for example beyond a scarp at the edge of the plain, some points of the map would lie above ground that is not represented, and the function $g$ would no longer be defined everywhere. The fixed point could fall outside the map. It is the requirement that a function map the interval into itself.

The second concerns the regularity of the ground. The plain is not perfectly flat, and a map drawn in horizontal projection represents distances along the slopes with a slightly different scale. As long as the deformations are small, the contraction factor stays close to $1/500$, and the theorem holds with a slightly different $q$. If the map were crumpled, some stretches would fold over others: a fixed point would still exist by a more general theorem, Brouwer’s, but there might be more than one, and the step-by-step procedure would lose its guarantee of convergence.

The third concerns precision. The paper has a thickness, the drawing has lines a few tenths of a millimetre wide, and Soravi finds the positions on the map with an error of a few millimetres. After two steps the error due to the procedure is smaller than the errors of measurement, and going on iterating does not improve the result. Romualdo observes that the same happens in computers: when the error of the contraction falls below that of rounding, further steps are useless.

## What remains {#bilancio}

The map spread out on the ground makes the contraction theorem concrete: a single fixed point, which can be reached from every initial position, with an error that is reduced at every step by the scale factor. The conditions that make the image valid, a map lying wholly inside the territory, a uniform scale of less than one, a sufficient precision, correspond to the hypotheses of the theorem: a function that maps a closed set into itself, a contraction factor of less than one and an arithmetic capable of representing the distances involved.

## Check questions {#controllo}

::: esercizio A larger map [base]
With a map on a scale of 1 to 100 and an initial position 40 metres from the fixed point, how far away are we after one step and after two?
>>> soluzione
After one step 40 centimetres, after two 4 millimetres.
:::

::: esercizio The a posteriori estimate [base]
With the scale of 1 to 500, two successive positions are 12 centimetres apart. What maximum error does the a posteriori estimate guarantee?
>>> soluzione
The factor is $q/(1-q)=1/499$, so the error is at most $12/499\approx0.024$ centimetres, about a quarter of a millimetre.
:::

::: esercizio How many steps with a modest scale [medio]
With a map on a scale of 1 to 3 and an initial position 27 metres from the fixed point, how many steps are needed to come within a centimetre?
>>> soluzione
After $n$ steps the distance is $27/3^n$ metres. We need $3^n>2700$; since $3^7=2187$ and $3^8=6561$, 8 steps are needed.
:::
