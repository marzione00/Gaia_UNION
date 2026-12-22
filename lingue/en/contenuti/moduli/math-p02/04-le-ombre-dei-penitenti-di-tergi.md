---
id: m04
titolo: The shadows of the Tergi penitentes
sottotitolo: The shadows of the blades of ice on the ground as an image of projections; the sum of the shadows that follows the sum of the sticks, the blade in line with the rays that casts hardly more than a point, the perpendicular shadow that indicates the nearest point, least squares as the shadow of the measurements and the points where the image gives way
tipo: analogia
livello: base
minuti: 30
luogo: raro:penitenti
concetti: linear transformations of the plane; null space and solution set; least squares and orthogonal projection; vectors and linear combinations
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Le colonne indicano dove vanno i vettori”, “La forma dell’insieme delle soluzioni” and “Tre misure, due parametri e una proiezione”
---
## Blades leaning towards the star {#lame}

At the Paenitentes Tergi rows of blades of snow and ice, up to 4.7 m high, run from east to west. They all lean in the same direction, towards the point where the star is at noon, 39° above the horizon to the north. In the freezing, dry air the ice sublimates without melting, and the light that bounces inside the hollows deepens them more quickly than it wears away the tips. Romilda Ferracuti has brought the class of the colony {{colonia}} at noon, when the blades cast almost no shadow, and proposes using shadows to understand what a projection is.

## The shadow of a stick {#ombra}

Fosca Benvenuti plants a vertical stick 2 m long in the snow. Its shadow stretches along the ground towards the south, and measures about 2.47 m: the light arrives at an angle of 39°, and the length of the shadow is the height divided by the tangent of that angle. Romilda asks the class to think of the shadow as a transformation: to each point in space there corresponds a point on the ground, the one reached by the ray of light that passes through it.

The transformation has two properties that the class checks with the sticks. If a stick is doubled, its shadow doubles too. If two sticks are placed one after the other, with the beginning of the second where the first ends, the shadow of the pair is the shadow of the first followed by that of the second. In terms of vectors, the shadow of a sum is the sum of the shadows, and the shadow of a multiple is the multiple of the shadow: the projection along the rays is a linear transformation. Every shadow is calculated from the shadows of three reference sticks, one for each direction of space, just as a matrix is known from its columns.

## The blade that casts no shadow {#nucleo}

The blades of the penitentes lean towards the noon star. A thin blade exactly in line with the rays casts on the ground hardly more than its own base: its whole length ends up at the same shadow point. Romilda uses it for the kernel. All the sticks parallel to the rays have a zero shadow, that is they are sent to the zero vector, and they form the kernel of the projection.

Fosca sees the consequence. Two sticks that differ by a stretch parallel to the rays have the same shadow: looking only at the shadow, it is impossible to tell them apart. The same happens for a linear system with a non-zero kernel, in which solutions that differ by an element of the kernel give the same result. The projection loses one piece of information, the position along the ray, and this is why the object cannot be reconstructed from the shadow.

## The perpendicular shadow {#perpendicolare}

Romilda switches on a portable lamp and holds it exactly above a leaning stick, so that the light comes down vertically. Now the shadow of each point is the point of the ground directly below it: the projection is orthogonal. Fosca notes a property that was missing with oblique light. The shadow point is the point of the ground nearest to the point lit. Every other point of the ground is further away, because the distance from it is the hypotenuse of a right-angled triangle that has the vertical segment as one of its shorter sides.

It is the idea of least squares. For three measurements that do not lie on a line we look for the line that approximates them best. The three measurements form a vector with three coordinates, which can be thought of as a point in a three-dimensional space. The predictions of all the possible lines form a plane in that space, like the ground. The best prediction, in the sense of least squares, is the perpendicular shadow of the vector of the measurements on that plane: the nearest point of the plane. The deviation between measurements and prediction is the vertical segment, perpendicular to the plane, and Pythagoras’ theorem proves that every other prediction has a longer deviation.

## The shadow of a shadow {#idempotenza}

Fosca notes one last property. If a stick is laid on the ground exactly along the shadow of another, its shadow coincides with the stick itself: an object that already lies on the ground does not change. Projecting twice gives the same result as projecting once. Romilda writes the property for the matrix $P$ of the projection: $P\cdot P=P$. In least squares it means that, if the measurements already lay exactly on a line of the model, the line found would pass through all of them, with zero residual, and repeating the calculation on the predictions would give the same predictions again. An operation that stays unchanged when it is repeated is the sign of a projection.

## Where the image gives way {#limiti}

At these latitudes the star always stays far from the vertical: at noon it is about 39° high, even in the most favourable season it reaches at most about fifty degrees, and the shadows on the ground are always oblique. The perpendicular shadow, the one that gives the nearest point, is obtained on the planet only with a lamp. Romilda draws a lesson from it: an oblique projection is still linear, but the point it indicates depends on the direction of the light. In least squares the direction is chosen by stating how the deviations are measured; if some measurements are worth more than others, the weights change the direction of the projection, like light that arrives at an angle.

The second limit concerns dimensions. Shadows live in the space where sticks live, with three dimensions. The vector of the measurements has as many coordinates as there are measurements, a hundred or a thousand, and the space in which it is projected is abstract: nobody can see the shadow of a hundred measurements. The geometry stays the same, with Pythagoras’ theorem holding in any number of dimensions.

The third limit concerns meaning. A shadow loses information without consequences for the stick, which stays where it is. In least squares, instead, the deviation that is discarded contains something: errors of measurement, or a phenomenon that the model does not describe. Fosca observes that, looking only at the line, nobody would know whether the deviations are small and random or large and systematic; this is why they should always be looked at.

## What remains {#bilancio}

The shadow of an object on the ground is a linear projection: the shadow of a sum is the sum of the shadows. The sticks in line with the rays have a zero shadow and form the kernel, and two objects that differ by an element of the kernel have the same shadow. When the light is perpendicular to the ground, the shadow indicates the nearest point, and least squares choose the prediction that is the perpendicular shadow of the measurements on the plane of the predictions. The image gives way on the direction of the light, which in least squares is chosen with the weights, on the number of dimensions and on the meaning of what the projection discards. At sunset the shadows of the penitentes stretch towards the east, and the class returns to the colony.

## Check questions {#controllo}

::: esercizio A longer stick [base]
With the star 39° above the horizon, how long is the shadow of a vertical stick 4.7 m high, the height of the tallest blade? Use $\tan39^\circ\approx0.81$.
>>> soluzione
$4.7/0.81\approx5.8$ m.
:::

::: esercizio The sum of the shadows [base]
With vertical light, the sticks $(3,1,2)$ and $(1,2,4)$, with the third coordinate as height, have as shadows $(3,1,0)$ and $(1,2,0)$. What is the shadow of their sum? Check that it is the sum of the shadows.
>>> soluzione
The sum is $(4,3,6)$, with shadow $(4,3,0)$, equal to $(3,1,0)+(1,2,0)$.
:::

::: esercizio The nearest point [base]
With vertical light, the point $(2,1,3)$ has shadow $(2,1,0)$. Work out its distance from the shadow and from the point $(2,5,0)$ of the ground, and explain with Pythagoras’ theorem why the second is greater.
>>> soluzione
From the shadow it is 3 away. From $(2,5,0)$ it is $\sqrt{0+16+9}=5$ away. The triangle with vertices at the point, at its shadow and at $(2,5,0)$ is right-angled at the shadow, and the hypotenuse exceeds the vertical side.
:::
