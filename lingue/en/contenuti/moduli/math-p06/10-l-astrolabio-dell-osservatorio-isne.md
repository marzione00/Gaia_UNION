---
id: m10
titolo: The astrolabe of the Isne observatory
sottotitolo: The instrument is a planar astrolabe built for the planet’s sky, which carries the celestial sphere onto a disc with the stereographic projection; circles that stay circles, angles preserved and areas deformed, tropics with reciprocal radii, the rotation of the sky as a Möbius transformation and the pole that goes to infinity
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: Möbius transformations and cross-ratio; projective plane and points at infinity; spherical geometry and Girard's formula
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “Un punto aggiunto al piano complesso” and “Cerchi generalizzati, angoli e birapporti”; Whipple Museum of the History of Science, Cambridge, page “Ptolemy on Astrolabes”; B. Casselman, “Stereographic Projection”, AMS Feature Column, February 2014; the observatory’s astrolabe is invented
---
## A brass disc for the planet’s sky {#astrolabio}

The Isne observatory was built by the first expedition, and from here the length of the planet’s year, 863 Earth days, and its distance from the star, 1.81 astronomical units, were measured. When the colony {{colonia}} built an observatory of its own, the telescope was moved, and the dome, abandoned, collapsed. Among the remains Ubaldo Tramontin has recovered an engraved brass disc, with a pierced net that turns over it: a planar astrolabe built by an astronomer of the expedition for the planet’s sky. Domitilla Ciampolini brings it to class.

The astrolabe is an ancient instrument. Its mathematical basis is the stereographic projection, described in the “Planisphere” of Claudius Ptolemy, in the second century, and perhaps already known before. The planar astrolabe was the most widespread astronomical instrument of the Middle Ages, above all in the Islamic world: it served to find the time from the height of a star, to predict the rising and setting of the heavenly bodies, to solve problems of spherical geometry with a plane drawing.

## The stereographic projection {#proiezione}

Domitilla explains how the disc represents the celestial sphere. We imagine the sphere of radius 1 and the plane of the celestial equator. From every point of the sphere we draw the line that joins it to the south celestial pole, and we mark where this line crosses the plane. The point $(x,y,z)$ of the sphere goes to the point of the plane
$$w=\frac{x+iy}{1+z},$$
written as a complex number. The north pole goes to the centre of the disc, the celestial equator to the circle of radius 1, and a celestial parallel at an angle $\theta$ from the north pole goes to the circle of radius $\tan(\theta/2)$. The south pole is left without an image in the plane: the points of the sphere close to it go further and further from the centre of the disc, and the south pole is made to correspond to the point at infinity added to the complex plane.

The projection has two properties that make the instrument possible. It sends every circle of the sphere to a circle of the plane, or to a line, if the circle passes through the south pole. And it preserves the angles between curves. Distances and areas, instead, change. A small region near the north pole appears reduced to half in every direction, a region on the equator keeps its scale, a region towards the south is enlarged. Gisella Frassinelli observes that this is why the disc stops a little beyond the equator: stars too close to the south pole would end up off the brass.

## Tropics with reciprocal radii {#tropici}

On the astrolabe three concentric circles are engraved: the equator and the two tropics, the celestial parallels that the star reaches at the solstices. The axis of the planet is tilted by 25.5 degrees, and the tropics are $90-25.5=64.5$ degrees and $90+25.5=115.5$ degrees from the north pole. Their radii on the disc are
$$\tan32.25^\circ\approx0.631,\qquad \tan57.75^\circ\approx1.585,$$
in units of the radius of the equator. Gisella notes that the product of the two radii is 1, and Domitilla explains why: the angles $32.25$ and $57.75$ degrees are complementary, and the tangent of an angle is the reciprocal of that of its complement. On the disc the tropic of the north and that of the south are each other’s image under inversion in the circle of the equator.

The yearly path of the star among the stars, the ecliptic, is a great circle of the sphere tilted by 25.5 degrees to the equator. On the disc it becomes a circle, tangent to the tropic of the north on one side and to that of the south on the other: its diameter goes from the point at distance 0.631 on one side of the centre to the point at distance 1.585 on the opposite side, and so it measures about 2.216: the radius is about 1.108 and the centre is shifted by about 0.477 from the centre of the disc. Ubaldo finds these measures again on the pierced net, where the ecliptic is an eccentric ring.

## The sky that rotates {#rotazione}

During the night the celestial sphere seems to rotate about the axis of the poles. On the astrolabe the rotation is obtained by turning the pierced net about the central pin: every point of the disc moves according to $w\mapsto e^{i\varphi}w$, a multiplication by a complex number of modulus one. It is a very simple Möbius transformation. Domitilla shows that much more is true: every rotation of the sphere, about any axis, corresponds on the plane to a Möbius transformation of the form
$$w\mapsto\frac{aw+b}{-\bar b\,w+\bar a},\qquad |a|^2+|b|^2=1.$$
A rotation by half a turn about an axis of the equator, for example, exchanges the two poles, and on the disc sends the centre to the point at infinity: with $a=0$ and $b=i$ the formula gives precisely $w\mapsto1/w$. Möbius transformations send circles to circles and preserve angles, like the projection: this is why a rotation of the sky remains, on the disc, an operation among circles.

Gisella tries with four stars. The cross-ratio of their images on the disc, calculated with complex coordinates, stays the same at any moment of the night, because every rotation of the sky is a Möbius transformation and Möbius transformations preserve the cross-ratio. A rotation of the sphere about an axis other than that of the poles changes the distances on the disc; the cross-ratio stays the same.

## The rising of a star {#orizzonte}

On the disc beneath the net the observatory’s horizon is engraved, which on the sphere is a tilted great circle and on the disc is an eccentric circle. To know when a star rises, the net is turned until the star, pierced in the net, touches the circle of the horizon, and the angle of rotation is read on the edge and translated into the time of day: a day of the planet lasts 28.7 hours, and a complete turn of the net corresponds to a sidereal day. Domitilla points out that the operation solves a problem of spherical geometry, the intersection of a celestial parallel with the horizon, without any trigonometric calculation: the projection has turned circles of the sphere into circles of the plane, and their intersection is seen at a glance.

Ubaldo assesses the precision. With the notches of the brass the angle of rotation is read to half a degree, that is to about two and a half minutes of time, because a turn of 360 degrees is worth about 28.6 hours. For the growers, who want to know when the star will rise over the greenhouses, it is more than sufficient.

## What remains {#bilancio}

The stereographic projection carries the celestial sphere onto a disc preserving circles and angles, and sacrificing distances and areas. The pole from which we project goes to the point at infinity of the complex plane. The rotations of the sky become Möbius transformations, which preserve the cross-ratio, and the problems of the sphere, like the rising of a star, become intersections of circles on the plane. This is why, for many centuries, a brass disc took the place of the tables of spherical trigonometry.

## Check questions {#controllo}

::: esercizio A parallel on the disc [base]
A celestial parallel is 45 degrees from the north pole. What radius does it have on the disc, in units of the radius of the equator?
>>> soluzione
$\tan22.5^\circ=\sqrt2-1\approx0.414$.
:::

::: esercizio The tropics of another planet [medio]
On a planet with its axis tilted by 30 degrees, what are the radii of the two tropics on the disc, and what is their product?
>>> soluzione
$\tan30^\circ=1/\sqrt3\approx0.577$ and $\tan60^\circ=\sqrt3\approx1.732$; the product is 1.
:::

::: esercizio The scale near the pole [medio]
A point of the sphere at height $z$ has on the disc a linear scale factor $1/(1+z)$. Work out the factor at the north pole, on the equator and on the planet’s tropic of the south, where $z=-\sin25.5^\circ$.
>>> soluzione
At the north pole $z=1$ and the factor is $1/2$; on the equator $z=0$ and the factor is 1; on the tropic of the south $z\approx-0.431$ and the factor is about $1/0.569\approx1.76$. Areas are multiplied by the square: from a quarter to about three times.
:::
