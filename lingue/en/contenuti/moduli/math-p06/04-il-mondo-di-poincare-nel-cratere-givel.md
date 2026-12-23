---
id: m04
titolo: Poincaré's world in the Givel crater
sottotitolo: A basic analogy between the circular bottom of a crater, imagined to be colder towards the rim so that every body contracts as it approaches it, and the Poincaré disc, where the same drawn length is worth more and more towards the circle; the steps that get shorter, the unreachable rim, the curved lines of the inhabitants, the triangles with few degrees and the points where the image gives way
tipo: analogia
livello: base
minuti: 35
luogo: raro:cratere
concetti: Poincaré disc and hyperbolic geometry; spherical geometry and Girard's formula; Möbius transformations and cross-ratio
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “Dal semipiano al disco” and “Geodetiche, parallele e difetto angolare”; H. Poincaré, “La science et l’hypothèse”, Paris, 1902, chapter on non-Euclidean geometries; MacTutor History of Mathematics, “Poincaré on non-Euclidean geometry”; the application to the crater is proposed for this planet
---
## A circle in the ground {#cratere}

The Givel crater, a few kilometres from the colony {{colonia}}, is 53 metres wide and 5 deep, with its rim still sharp, the sign of a recent impact. A body that arrives from far away strikes the planet at least at the escape velocity, 8 kilometres per second, and every kilogram carries an energy of about 32 megajoules, eight times that of a kilogram of TNT. The thin air slows and consumes only the smallest bodies, and the one that dug Givel measured a little less than three metres. Seen from above, the bottom of the crater is an almost perfect disc.

Domitilla Ciampolini takes the class to the rim and proposes a thought experiment. At a mean temperature of thirty degrees below zero metal contracts, and Gisella Frassinelli recalls that a steel bar, when cooled, gets shorter. Domitilla asks the class to imagine a crater bottom in which the temperature falls regularly from the centre towards the rim, down to an extreme cold on the circle, and in which every body, including the inhabitants and their rulers, contracts in the same proportion.

## The world imagined by Poincaré {#poincare}

The experiment is not new. In the book “La science et l’hypothèse”, published in Paris in 1902, Henri Poincaré imagined a world enclosed in a large sphere, with a temperature that is highest at the centre and equal to absolute zero on the surface, proportional to $R^2-r^2$ at the distance $r$ from the centre, and with all bodies expanding and contracting in the same way. The inhabitants contract together with their instruments, and for them every ruler always keeps the same length. And yet, by measuring, they would build a geometry different from Euclid’s. Poincaré drew a philosophical conclusion from it: the choice of the geometry with which to describe the world is in part a convention.

Domitilla adapts Poincaré’s world to the bottom of the crater, which is a disc. Taking the radius of the crater as 1, an inhabitant at distance $r$ from the centre has a ruler whose length, for someone looking from outside, is a fraction $1-r^2$ of the length it would have at the centre. For the inhabitant the ruler is always the same, and a drawn distance $|dz|$ seems to have length
$$ds=\frac{2R\,|dz|}{1-|z|^2},$$
where $R$ fixes the unit of measurement. It is exactly the measure of the Poincaré disc.

## Steps that get shorter {#passi}

An inhabitant starts from the centre and walks towards the rim, counting the steps. For someone observing from the rim, the steps get shorter and shorter as the inhabitant moves away from the centre. Domitilla works out the distance covered, measured by the inhabitant, on reaching the point at drawn distance $r$:
$$d(0,r)=R\ln\frac{1+r}{1-r}.$$
The point halfway along the radius is at distance $R\ln3$, the one at four fifths is at $R\ln9=2R\ln3$, the one at thirteen fourteenths is at $3R\ln3$. Three stretches that are equal for the inhabitant correspond in the drawing to stretches of 0.5, 0.3 and about 0.13 radii, shorter and shorter. The rim is at infinite distance: the inhabitant can walk for ever without reaching it, because the logarithm grows without limit when $r$ approaches 1. Gisella observes that the crater, finite for someone looking at it from above, is unlimited for someone who inhabits it.

## The lines of the inhabitants {#rette}

An inhabitant who wants to go from one point to another with the smallest number of steps does not follow the chord of the drawing. It is better to bend towards the centre, where the steps are longer, even if the drawn path gets longer. The shortest paths are the diameters and the arcs of circles that meet the rim at right angles: they are the straight lines of hyperbolic geometry, called geodesics. Through two points passes only one of these lines, as in the plane.

Other properties, instead, change. Given a line and a point outside it, infinitely many lines that never meet it pass through the point. And triangles have small angles. Domitilla draws the triangle with vertices at the centre, at the point halfway along the radius towards the east and at the point halfway along the radius towards the north. The two sides that start from the centre are diameters and form a right angle; the third side is an arc orthogonal to the rim, and the other two angles are each about 31 degrees. The sum is about 152 degrees, less than 180. In this geometry a formula similar to Girard’s for the sphere holds, with the opposite sign: the area of a triangle is $R^2(\pi-\alpha-\beta-\gamma)$, and the triangle drawn has area about $0.49\,R^2$.

The class compares three geometries. On the surface of the planet, which is almost a sphere, the sum of the angles exceeds 180 degrees; in the plane it is 180; in Poincaré’s crater it is less. Gisella notes that angles too are measured in the drawing as usual, with tangents, because Poincaré’s contraction shortens rulers in the same way in all directions: small shapes stay similar, and angles are preserved. The transformations that move the points of the disc while preserving the inhabitants’ measure are Möbius transformations, which send circles to circles and preserve angles.

## Where the image gives way {#limiti}

Domitilla warns that the image has limits. The first concerns physics. In the real crater the temperature does not follow that law, and an inhabitant with a thermometer or with two different metals would notice the cold: Poincaré had to suppose that all bodies expand in the same way, and he added a law for light, so that light rays too would follow the geodesics. Hyperbolic geometry does without temperatures. The measure $ds$ is defined directly, and no body contracts.

The second limit concerns the centre. In the image the centre of the crater is the hottest point, a special place. In hyperbolic geometry no point is special: there are transformations that take any point to the centre while preserving all distances, and whoever inhabits the disc cannot recognise where the centre of the drawing is. The third concerns the rim. The crater has a rim of rock, which can be touched; the rim of the Poincaré disc does not belong to the geometry, and is only the place towards which lines are headed without ever arriving there.

## What remains {#bilancio}

Poincaré’s world turns an abstract definition into an experience that can be imagined. Rulers that get shorter towards the rim make a finite disc infinite, bend the shortest paths into arcs orthogonal to the rim, multiply the parallels and narrow the angles of triangles. The differences from the image, the invented physics, the privileged centre, the tangible rim, show what hyperbolic geometry has of its own: a measure defined at every point, equal for all its points, and independent of any material body.

## Check questions {#controllo}

::: esercizio The fourth step [base]
In the Poincaré disc, at what drawn distance $r$ from the centre is the point that is $4R\ln3$ from the centre, as measured by the inhabitant?
>>> soluzione
We need $(1+r)/(1-r)=3^4=81$, so $r=80/82=40/41\approx0.976$.
:::

::: esercizio A stretch of the inhabitant’s [base]
How far, for the inhabitant, is the point halfway along the radius from the point at four fifths of the radius on the same diameter?
>>> soluzione
On the same radius the distances from the centre are subtracted: $R\ln9-R\ln3=R\ln3$.
:::

::: esercizio The angles of a triangle [medio]
For the triangle with vertices at the centre, at $r$ and at $ir$, the base angles satisfy $\tan\alpha=(1-r^2)/(1+r^2)$. Work out the sum of the angles for $r=1/2$ and for $r=1/10$, and comment.
>>> soluzione
For $r=1/2$, $\tan\alpha=0.6$ and $\alpha\approx31.0^\circ$: the sum is about $152^\circ$. For $r=1/10$, $\tan\alpha=0.99/1.01\approx0.980$ and $\alpha\approx44.4^\circ$: the sum is about $178.9^\circ$. In small triangles the geometry resembles that of the plane.
:::
