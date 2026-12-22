---
id: m03
titolo: Circles and conics at the Scaturigo Lerfen
sottotitolo: [sottotitolo] A field chapter around a hot spring with coloured rings, to learn the equation of the circle, completing the squares, tangents and the positions of a line, and then the other conics defined by distances, the parabola, the ellipse and the hyperbola, up to their classification
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:sorgente
concetti: circle, centre and radius; position of a line relative to a circle; tangent lines; parabola, focus and directrix; ellipse, foci and semi-axes; hyperbola and asymptotes; classification of conics
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Circonferenze: distanza costante”, “Parabola: equidistanza da punto e retta”, “Ellisse: somma di distanze costante”, “Iperbole: differenza di distanze costante” and “Classificazione delle coniche”
---
## [tit] The rings of the spring {#anelli}

The Scaturigo Lerfen is a pool of hot water 24 metres wide, at the centre of a hollow of mineral deposits. At a pressure of {{pBar|2}} bar water boils at 153 degrees, and at the centre it comes close to boiling; towards the edge it cools, down to the temperature of the air, {{Tc|0}} degrees on average. Each coloured ring is a mat of micro-organisms that thrives in a temperature band of its own, while the centre, too hot, stays blue.

The council of {{colonia}} wants to build a walkway for visitors, which stays out of the water and lets them see the rings from close by. The banks of the hollow are encrusted with fragile minerals, and walking on the edge breaks them: a raised walkway protects both the visitors and the deposits. Ercole Canossa, the cartographer, takes Fulvio Gherardesca and Ludmilla Ghislieri to the spring on a morning without wind. On Ercole’s map the centre of the pool has coordinates $(30,20)$, in metres, and the edge is to a good approximation a circle of radius 12.

## [tit] The equation of the circle {#circonferenza}

A point $P(x,y)$ lies on the edge of the pool if its distance from the centre $C(30,20)$ is 12. Squaring the distance formula, the condition becomes
$$(x-30)^2+(y-20)^2=144.$$
In general the circle with centre $(h,k)$ and radius $r>0$ has equation $(x-h)^2+(y-k)^2=r^2$. Expanding the squares we obtain a different form, the one in which the equations often appear in projects:
$$x^2+y^2-60x-40y+1156=0.$$
To go back we complete the squares. Fulvio tries with an equation found in Ercole’s notebook, $x^2+y^2-6x-8y+9=0$: he groups $(x^2-6x)+(y^2-8y)=-9$, adds 9 and 16 to both sides and obtains $(x-3)^2+(y-4)^2=16$. The centre is $(3,4)$, whose values make the two brackets vanish, and the radius is 4, the square root of the number left on the right.

The number on the right decides what the equation describes. If it is positive we have a circle; if it is zero, a single point, the centre; if it is negative, no real point, because a sum of squares cannot be negative. The equation $x^2+y^2+2x-4y+6=0$, for example, becomes $(x+1)^2+(y-2)^2=-1$, and its set of points is empty.

## [tit] Concentric rings {#concentrici}

Ludmilla points out that the coloured rings are, to a good approximation, circles with the same centre and different radii. Saverio Lambertini, the botanist, had measured the boundaries between the mats of colour at about 4 and 8 metres from the centre. The three circles have equations that differ only in the right-hand side: $(x-30)^2+(y-20)^2$ equal to 16, to 64 and to 144. The band between the first and the second boundary is a region of the plane, rather than a curve, and it is described by a double inequality:
$$16<(x-30)^2+(y-20)^2<64.$$
A point belongs to the band if its distance from the centre lies between 4 and 8 metres. The area of the band is the difference between the areas of the two discs, $\pi(64-16)=48\pi$, about 151 square metres. Equations describe curves, inequalities the regions that the curves bound.

## [tit] Line and circle {#posizione}

The walkway will follow a straight stretch along the eastern side. Ercole proposes the line $3x+4y-230=0$ and asks whether the walkway will touch the water. A line is secant, tangent or external to a circle according to whether its distance from the centre is less than, equal to or greater than the radius. Fulvio works out the distance of the centre from the line:
$$d=\frac{|3\cdot30+4\cdot20-230|}{\sqrt{9+16}}=\frac{60}5=12.$$
The distance is equal to the radius: the line is tangent, and touches the edge at a single point. The point of contact is the foot of the perpendicular from the centre, which is found by moving 12 metres from the centre in the direction $(3,4)$ divided by its length 5: $(30+7.2;\,20+9.6)=(37.2;29.6)$.

The same result is obtained algebraically: substituting the line into the equation of the circle we obtain a quadratic equation, which has two solutions for a secant, one for a tangent, none for an external line. The discriminant of the equation tells, in algebra, the same position that the distance tells in geometry.

A tangent walkway would touch precisely the edge, where the water is still hot. Ercole therefore decides to move the line two metres outwards, to $3x+4y-240=0$, which is 14 metres from the centre: the walkway stays outside, two metres from the edge.

::: figura calcolo-math-c07
{"w":600,"h":400,"items":[{"t":"arrow","p":[42,356,590,356],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[46,360,46,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[590,390],"s":"x (m)","c":"ax","size":13,"a":"end"},{"t":"text","p":[55,22],"s":"y (m)","c":"ax","size":13,"a":"start"},{"t":"line","p":[128.81,356,128.81,361],"c":"ax"},{"t":"text","p":[128.81,375],"s":"10","c":"muted","size":12,"a":"middle"},{"t":"line","p":[211.62,356,211.62,361],"c":"ax"},{"t":"text","p":[211.62,375],"s":"20","c":"muted","size":12,"a":"middle"},{"t":"line","p":[294.44,356,294.44,361],"c":"ax"},{"t":"text","p":[294.44,375],"s":"30","c":"muted","size":12,"a":"middle"},{"t":"line","p":[377.25,356,377.25,361],"c":"ax"},{"t":"text","p":[377.25,375],"s":"40","c":"muted","size":12,"a":"middle"},{"t":"line","p":[460.06,356,460.06,361],"c":"ax"},{"t":"text","p":[460.06,375],"s":"50","c":"muted","size":12,"a":"middle"},{"t":"line","p":[542.88,356,542.88,361],"c":"ax"},{"t":"text","p":[542.88,375],"s":"60","c":"muted","size":12,"a":"middle"},{"t":"line","p":[41,274,46,274],"c":"ax"},{"t":"text","p":[37,278],"s":"10","c":"muted","size":12,"a":"end"},{"t":"line","p":[41,192,46,192],"c":"ax"},{"t":"text","p":[37,196],"s":"20","c":"muted","size":12,"a":"end"},{"t":"line","p":[41,110,46,110],"c":"ax"},{"t":"text","p":[37,114],"s":"30","c":"muted","size":12,"a":"end"},{"t":"line","p":[41,28,46,28],"c":"ax"},{"t":"text","p":[37,32],"s":"40","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[393.81,192],[393.51,184.28],[392.59,176.61],[391.07,169.03],[388.95,161.59],[386.25,154.34],[382.98,147.33],[379.17,140.59],[374.83,134.16],[370,128.09],[364.71,122.42],[358.98,117.18],[352.85,112.39],[346.36,108.1],[339.55,104.32],[332.47,101.09],[325.15,98.42],[317.64,96.32],[309.98,94.81],[302.23,93.9],[294.44,93.6],[286.64,93.9],[278.89,94.81],[271.24,96.32],[263.73,98.42],[256.41,101.09],[249.32,104.32],[242.51,108.1],[236.03,112.39],[229.9,117.18],[224.17,122.42],[218.87,128.09],[214.04,134.16],[209.71,140.59],[205.89,147.33],[202.63,154.34],[199.93,161.59],[197.81,169.03],[196.29,176.61],[195.37,184.28],[195.06,192],[195.37,199.72],[196.29,207.39],[197.81,214.97],[199.93,222.41],[202.63,229.66],[205.89,236.67],[209.71,243.41],[214.04,249.84],[218.87,255.91],[224.17,261.58],[229.9,266.82],[236.03,271.61],[242.51,275.9],[249.32,279.68],[256.41,282.91],[263.73,285.58],[271.24,287.68],[278.89,289.19],[286.64,290.1],[294.44,290.4],[302.23,290.1],[309.98,289.19],[317.64,287.68],[325.15,285.58],[332.47,282.91],[339.55,279.68],[346.36,275.9],[352.85,271.61],[358.98,266.82],[364.71,261.58],[370,255.91],[374.83,249.84],[379.17,243.41],[382.98,236.67],[386.25,229.66],[388.95,222.41],[391.07,214.97],[392.59,207.39],[393.51,199.72],[393.81,192]],"c":"force2","w":2.4},{"t":"poly","pts":[[239.23,28],[576,278.1]],"c":"force","w":2.2},{"t":"poly","pts":[[266.83,28],[576,257.6]],"c":"force3","w":2.2},{"t":"text","p":[493.47,246.75],"s":"[fig] tangent","c":"force","size":13,"a":"end"},{"t":"text","p":[507.47,190.25],"s":"[fig] external","c":"force3","size":13,"a":"start"},{"t":"poly","pts":[[294.44,192],[354.06,113.28]],"c":"ax","w":1.6,"dash":1},{"t":"circle","p":[294.44,192,3.5],"c":"ax"},{"t":"circle","p":[354.06,113.28,4.5],"c":"force"},{"t":"text","p":[334.25,162.64],"s":"12 m","c":"ax","size":12,"a":"start"},{"t":"text","p":[294.44,212],"s":"(30; 20)","c":"muted","size":12,"a":"middle"},{"t":"text","p":[362.06,101.28],"s":"(37.2; 29.6)","c":"force","size":12,"a":"start"}]}
---
The circle with centre $(30;20)$ and radius 12 metres with the two walkways. The first, at distance 12 from the centre, is tangent at the point $(37.2;29.6)$; the second, at distance 14, stays outside.
:::

## [tit] Tangents {#tangenti}

If a point $P_0(x_0,y_0)$ lies on the circle, the tangent at $P_0$ is perpendicular to the radius $CP_0$. This gives a direct formula:
$$(x_0-h)(x-h)+(y_0-k)(y-k)=r^2.$$
With $P_0(37.2;29.6)$ we obtain $7.2\,(x-30)+9.6\,(y-20)=144$, which simplified becomes $3x+4y=230$: the line we started from.

For the tangents from an external point we require that a line through that point should be at a distance from the centre equal to the radius. The course book looks for the tangents from $T(5,0)$ to the circle $x^2+y^2=9$. The lines through $T$ that are not vertical are $y=m(x-5)$; the distance condition gives $5|m|/\sqrt{m^2+1}=3$, and so $16m^2=9$, that is $m=\pm\tfrac34$. It remains to check the vertical line $x=5$, left out of the family $y=m(x-5)$, which is at distance 5 from the centre and is therefore external. In other cases the vertical line is itself one of the tangents, and forgetting it loses a solution.

## [tit] The other conics {#coniche}

The circle is the locus of the points at a constant distance from one point. Changing the condition on the distances we obtain the other conics, so called because they are also obtained by cutting a cone with a plane.

**The parabola.** It is the locus of the points equidistant from a point, the focus, and from a line, the directrix. With the focus at $(0,p)$ and the directrix $y=-p$, the condition $\sqrt{x^2+(y-p)^2}=|y+p|$, squared, gives
$$x^2=4py.$$
The vertex lies halfway between focus and directrix. A parabola has a precious optical property: rays that arrive parallel to the axis are all reflected to the focus, and this is why the reflectors of lamps and aerials have that shape.

**The ellipse.** It is the locus of the points for which the sum of the distances from two foci, $(\pm c,0)$, is constant, equal to $2a$ with $a>c$. The calculation, carried out in the course book, leads to the canonical form
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\qquad b^2=a^2-c^2.$$
The numbers $a$ and $b$ are the semi-axes; the ratio $e=c/a$, the eccentricity, measures how elongated the ellipse is, between 0 for the circle and values close to 1 for very flattened ellipses. For $x^2/25+y^2/9=1$ we have $a=5$, $b=3$, $c=4$ and $e=0.8$. The orbits of planets and moons are ellipses with one focus at the body around which they travel.

Fulvio discovers that an ellipse can be drawn on the ground without calculations. We plant two stakes at the foci, tie to them the ends of a rope longer than their distance, and stretch the rope with a point that traces the curve: the sum of the distances from the two stakes always stays equal to the length of the rope. It is the gardeners’ method, and it shows the definition of the ellipse in action.

**The hyperbola.** It is the locus of the points for which the absolute value of the difference of the distances from two foci is constant, equal to $2a$ with $a<c$. The canonical form is
$$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\qquad b^2=c^2-a^2.$$
The curve has two branches, which come closer and closer to the lines $y=\pm\tfrac ba\,x$, the asymptotes. Radio navigation used this curve for a long time: the difference between the arrival times of the signals of two transmitters places the receiver on one branch of a hyperbola.

## [tit] Recognising a conic {#classificazione}

A second-degree equation in $x$ and $y$ without the mixed term $xy$ is recognised by looking at the coefficients of $x^2$ and $y^2$. If they are equal and of the same sign, the equation can describe a circle; if they are different and of the same sign, an ellipse; if they have opposite signs, a hyperbola; if one of the two is missing, a parabola. In the general case, with the mixed term, the course book uses the number $B^2-4AC$: negative for the elliptic type, zero for the parabolic, positive for the hyperbolic.

The classification concerns only the form of the second-degree terms. We must then complete the squares and check the right-hand side: $x^2+y^2+1=0$ is of the elliptic type and has no real points, and $x^2-y^2=0$ is of the hyperbolic type and describes two lines that cross. Fulvio tries with $4x^2+9y^2-8x+36y+4=0$: completing the squares he obtains $4(x-1)^2+9(y+2)^2=36$, that is $(x-1)^2/9+(y+2)^2/4=1$, an ellipse with centre $(1,-2)$ and semi-axes 3 and 2.

## What remains {#bilancio}

Conics are loci defined by distances: constant distance from a point for the circle, equality between the distance from a point and from a line for the parabola, constant sum of the distances from two points for the ellipse, constant difference for the hyperbola. Each definition, translated with the distance formula and squared with attention to the signs, gives a second-degree equation. Completing the squares brings the equations back to the form that shows centre, radius or semi-axes, and the right-hand side says whether the curve exists. For the circle, the distance between the centre and a line decides whether the line is secant, tangent or external. The walkway of the Scaturigo Lerfen, built along the shifted line, runs two metres from the edge, and from it all the rings can be seen. Saverio has asked for three signs to be added along the parapet, one for each boundary between the colours, with the distance from the centre and the temperature range of each mat.

## Check questions {#controllo}

::: esercizio [blocco] Centre and radius [avanzato]
Bring $x^2+y^2-6x+4y+9=0$ to the form with the squares and obtain centre and radius.
>>> soluzione
Grouping, $(x^2-6x)+(y^2+4y)=-9$. Adding 9 and 4: $(x-3)^2+(y+2)^2=4$. The centre is $(3,-2)$ and the radius 2.
:::

::: esercizio [blocco] Secant, tangent or external [avanzato]
Establish the position of the line $y=x+k$ with respect to the circle $x^2+y^2=4$ for $k=0$, $k=2\sqrt2$ and $k=3$.
>>> soluzione
The distance of the origin from the line $x-y+k=0$ is $|k|/\sqrt2$. For $k=0$ it is 0, less than the radius 2: secant. For $k=2\sqrt2$ it is 2: tangent. For $k=3$ it is about 2.12: external.
:::

::: esercizio [blocco] Semi-axes and foci [avanzato]
For the ellipse $x^2/169+y^2/25=1$ find semi-axes, foci and eccentricity.
>>> soluzione
$a=13$, $b=5$, so $c=\sqrt{169-25}=12$: the foci are $(\pm12,0)$ and the eccentricity is $12/13\approx0.92$, a very elongated ellipse.
:::
