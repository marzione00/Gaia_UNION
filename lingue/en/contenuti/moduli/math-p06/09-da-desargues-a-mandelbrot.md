---
id: m09
titolo: From Desargues to Mandelbrot
sottotitolo: How the ideas of this planet entered mathematics: the points at infinity of Desargues and of Poncelet, the Euler line, the geometries of Lobachevsky and Bolyai with the models of Beltrami and of Poincaré, the car body curves of de Casteljau and Bézier, Koch’s snowflake and the coast measured by Mandelbrot
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: projective plane and points at infinity; Euler line; Poincaré disc and hyperbolic geometry; Bézier curves and de Casteljau's algorithm; fractals and similarity dimension
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”; MacTutor History of Mathematics, entries “Jean Victor Poncelet”, “Non-Euclidean geometry” and “A History of Fractal Geometry”; Encyclopaedia Britannica, entries “Girard Desargues” and “non-Euclidean geometry”; B. Mandelbrot, “How Long Is the Coast of Britain? Statistical Self-Similarity and Fractional Dimension”, Science 156, 1967; “A tour d’horizon of de Casteljau’s work”, arXiv 2408.13125, 2024
---
## The shells of the first expedition {#campo}

Twenty-three years ago six people lived for some months in a camp of prefabricated modules, to choose the place where the colony {{colonia}} would arise. They measured the soil, the water and the radiation, and of their modules only the bent shells remain today, covered by the sand of the dunes. Domitilla Ciampolini brings the class here to tell the story of the ideas studied on the planet. Gisella Frassinelli asks her to say, for every idea, which concrete problem it was born of, because geometry has often begun from a drawing, from a perspective or from a car body.

## Lines that meet at infinity {#proiettiva}

The painters of the Renaissance knew that in perspective drawings parallel lines converge at a vanishing point on the horizon. Girard Desargues, architect and engineer from Lyon, turned this practice into geometry. In 1639 he published a treatise on the intersections of a cone with a plane, in which he added to the plane points at infinity, where parallel lines meet, and treated ellipses, parabolas and hyperbolas as sections of the same cone. The treatise, written in a difficult style, was little read.

Projective geometry was reborn at the beginning of the nineteenth century with Jean-Victor Poncelet, an officer of the engineers in Napoleon’s army. Taken prisoner during the retreat from Russia in 1812, he was held at Saratov, on the Volga, and there, between 1812 and 1814, he developed without books the properties of figures that do not depend on distances and angles. Back in France, in 1822 he published the “Traité des propriétés projectives des figures”, with the idea that parallel lines meet at a point at infinity and the suggestion of solving a problem on a conic by projecting it onto a circle.

## Three centres of a triangle {#eulero}

The centroid, the circumcentre and the orthocentre had been known since antiquity. In 1765 Leonhard Euler showed that in every triangle the three points lie on one same line, today called the Euler line. Euler arrived at it with algebraic calculations much longer than the vector proof studied in the colony. Some years earlier, in the middle of the eighteenth century, he had also stated the relation $V-E+F=2$ between vertices, edges and faces of a convex polyhedron. Gisella observes that in both cases Euler found a simple relation between objects defined in different ways.

## The fifth postulate set aside {#iperbolica}

For two millennia many geometers tried to deduce from Euclid’s other postulates the fifth, the one about parallels: through a point outside a line only one parallel passes. In 1829 Nikolai Lobachevsky published in a journal of the university of Kazan, in Russian, the description of a consistent geometry in which there are infinitely many parallels, and a few years later, in 1832, János Bolyai published similar results in an appendix to a book by his father. The two works remained little known for a long time, also because nobody had proved that the new geometry was free of contradictions.

In 1868 Eugenio Beltrami published a “Saggio d’interpretazione della geometria non-euclidea”, in which he showed surfaces and models built inside Euclid’s geometry on which Lobachevsky’s theorems hold: if Euclid’s geometry is consistent, so is hyperbolic geometry. Around 1880 Henri Poincaré proposed the models of the half-plane and of the disc, which preserve angles and deform distances. The disc used in the Givel crater bears his name. In 1902, in the book “La science et l’hypothèse”, Poincaré also imagined a world enclosed in a sphere, colder towards the edge, whose inhabitants, contracting together with their rulers, would build precisely Lobachevsky’s geometry; he concluded from it that the choice of the geometry with which to describe physical space contains an element of convention.

## Curves for car bodies {#bezier}

At the end of the 1950s car factories began to use numerically controlled machine tools, and a way was needed to turn the drawings of the body designers into numbers. On 1 April 1958 Citroën took on a young mathematician, Paul de Casteljau. In February 1959 the company deposited in confidential form a document of his with the method that today bears his name: points of the curve obtained with successive means of the control points, which at Citroën were called poles. Citroën kept the method secret for more than a decade.

At Renault, where he had worked since 1933, the engineer Pierre Bézier developed in the 1960s the same type of curves for car bodies, and made them known with his publications and with the Unisurf design system. This is why the curves bear Bézier’s name and the algorithm de Casteljau’s. The polynomials that weight the control points had been introduced in 1912 by Sergei Bernstein, for quite another purpose, in a proof about the approximation of continuous functions.

## Coasts and snowflakes {#frattali}

In 1904 the Swedish mathematician Helge von Koch built by geometrical means a continuous curve without a tangent at any point, repeatedly replacing the central third of every segment with two sides of an equilateral triangle. It was a reply to more abstract analytical examples, and for decades curves like this were considered curiosities, sometimes called monsters.

In 1967 Benoît Mandelbrot published in the journal Science an article with the title “How Long Is the Coast of Britain?”, taking up measurements by Lewis Fry Richardson: the measured length of a coast grows when a smaller unit of measurement is used, according to a power law, and the exponent can be read as a fractional dimension. In 1975 Mandelbrot coined the word fractal, from the Latin “fractus”, broken, and showed that Koch’s curves and their relatives describe coasts, clouds and natural branchings better than smooth figures.

## What remains {#bilancio}

Gisella sums up: the painters’ perspective led to points at infinity, the search for an impossible proof led to a new geometry, car bodies led to control curves, coasts to a fractional dimension. Domitilla adds that many of these ideas stayed ignored for years: Desargues, Lobachevsky and Bolyai were, and de Casteljau’s method remained shut in a drawer for commercial reasons.

## Check questions {#controllo}

::: esercizio A vanishing point [base]
The lines $y=2x$, $y=2x+1$ and $y=2x-3$ are parallel. At what point of the projective plane do they meet?
>>> soluzione
Written as $2X-Y+cZ=0$, they meet where $Z=0$ and $2X-Y=0$, that is at the point at infinity $[1:2:0]$, the common direction.
:::

::: esercizio A dimension from Koch’s rule [base]
In Koch’s construction every segment is replaced by four segments a third as long. Work out the similarity dimension of the curve.
>>> soluzione
Four copies reduced to a third: $D=\log4/\log3\approx1.26$.
:::

::: esercizio What Beltrami showed [medio]
Why was Beltrami’s work decisive for the geometry of Lobachevsky and Bolyai?
>>> soluzione
He built inside Euclidean geometry models in which the theorems of hyperbolic geometry hold. A contradiction in hyperbolic geometry would therefore become a contradiction in Euclidean geometry: the two geometries are consistent on the same terms.
:::
