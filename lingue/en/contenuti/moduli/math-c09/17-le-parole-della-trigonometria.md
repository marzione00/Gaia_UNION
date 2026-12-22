---
id: m17
titolo: The words of trigonometry
sottotitolo: [sottotitolo] A reasoned glossary of the terms met in the modules of the planet, from the directed angle to the phase of a sinusoid, with the definition of each term, a short example and the most frequent slip
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: directed angles; radians and arc length; unit circle; sine and cosine; tangent; fundamental relation; related angles; notable values; right-angled triangle; inverse trigonometric functions; area of a triangle; law of sines; law of cosines; addition formulas; duplication and bisection; trigonometric equations; selecting solutions in an interval; trigonometric inequalities; sinusoids, amplitude, period and phase
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs from “Angoli orientati e radianti” to “Ripasso e collegamenti”; unit “Trigonometry” of the guided path
---
Ottavia Lanzoni has written these thirty entries for the school of {{colonia}}, collecting the terms that Nicolò Fabbriani had underlined in the notebooks of the radar, the gorge, the tide and the sextant. For each term the entry gives the definition, an example and, when it is useful, the slip that the class has made most often.

## How the entries are ordered {#ordine}

The order goes from angles to periodic functions. The first group concerns the measure of angles, the second the unit circle and the functions defined on it, the third right-angled triangles and the inverse functions. The fourth group collects the theorems about general triangles and the identities, the fifth equations, inequalities and sinusoids. Each group comprises six entries.

## [tit] Angles and measures {#angoli}

**Directed angle.** A rotation with a direction: positive anticlockwise, negative clockwise. Angles that differ by one turn indicate the same direction and remain different rotations.

**Radian.** The unit that measures an angle with the ratio between the arc it subtends and the radius, $\theta=s/r$. A full turn is $2\pi$ radians, and $180°=\pi$; the formulas of trigonometry with a real variable use radians.

**Length of an arc.** The product of the radius and the angle at the centre in radians, $s=r\theta$. With the angle in degrees the formula becomes $s=r\theta\pi/180$, and forgetting the conversion multiplies the arc by about 57.

**Angular velocity.** The angle covered per unit of time, in radians per second or per hour. All the points of a rigid body that rotates have the same angular velocity, while the speed along the arc grows with the distance from the axis, $v=\omega r$.

**Bearing.** The angle used in navigation, counted clockwise from north. We pass to the angle of the unit circle, counted anticlockwise from east, with $\theta=90°-\text{rilevamento}$.

**Small-angle approximation.** For a small angle $x$ in radians, $\sin x\approx x\approx\tan x$, with relative errors of about $x^2/6$ and $x^2/3$. It holds with the angle in radians, and above 10 or 15 degrees it has to be abandoned.

## [tit] The unit circle {#circonferenza}

**Unit circle.** The circle of radius 1 with centre at the origin, on which a rotation $\theta$ from the positive half of the $x$ axis identifies the point $(\cos\theta;\sin\theta)$. On the graph of the sine the abscissa is the angle, on the circle the abscissa is the cosine.

**Sine.** The ordinate of the point of the unit circle, positive in the upper half; in a right-angled triangle, the ratio between the opposite side and the hypotenuse. It has period $2\pi$ and is an odd function, $\sin(-\theta)=-\sin\theta$.

**Cosine.** The abscissa of the point of the unit circle, positive in the right half; in a right-angled triangle, the ratio between the adjacent side and the hypotenuse. It has period $2\pi$ and is an even function.

**Tangent.** The ratio $\sin\theta/\cos\theta$, defined where the cosine is different from zero; geometrically, the ordinate of the point at which the extended radius meets the line $x=1$, and the gradient of the direction $\theta$. It has period $\pi$.

**Fundamental identity.** The identity $\cos^2\theta+\sin^2\theta=1$, which follows from Pythagoras’ theorem applied to the coordinates of the point. From the sine and the quadrant it gives the cosine, and the quadrant decides the sign.

**Related angles.** Angles such as $-\theta$, $\pi-\theta$, $\pi+\theta$ and $\theta+\pi/2$, linked to $\theta$ by symmetries or rotations of the circle. They have sine and cosine equal to those of $\theta$ in absolute value, with signs dictated by the quadrant, or exchanged with each other.

## [tit] Triangles and inverse functions {#triangoli}

**Exact values.** The exact values of sine, cosine and tangent for 0, 30, 45, 60 and 90 degrees, obtained from the isosceles right-angled triangle and from half of the equilateral triangle. Using them avoids intermediate rounding.

**Angle of elevation.** The angle between the horizontal and the direction of a point higher than the observer; the one towards a lower point is called the angle of depression. The difference in height is the horizontal distance times the tangent, to be added to the height of the eye.

**Arcsine.** The function that associates with a number $s$ with $|s|\le1$ the angle between $-\pi/2$ and $\pi/2$ with sine $s$. It gives back a single angle, and a problem may also admit the supplementary one.

**Arccosine.** The function that associates with a number $c$ with $|c|\le1$ the angle between $0$ and $\pi$ with cosine $c$. Between $0$ and $\pi$ the cosine distinguishes acute angles from obtuse ones, and this is why the arccosine solves the angles of a triangle without ambiguity.

**Arctangent.** The function that associates with every real number $t$ the angle between $-\pi/2$ and $\pi/2$, end points excluded, with tangent $t$. It gives the inclination of a slope; for a direction in the plane the quadrant has to be decided with the signs of the components.

**Triangulation.** The method that obtains the position of an unreachable point from a base of known length and from two angles measured at its ends, with the sine rule. The base has to be chosen so that the triangle has no angles that are too small.

## [tit] Theorems and identities {#teoremi}

**Formula for the area.** The area of a triangle is half of the product of two sides times the sine of the included angle, $K=\tfrac12bc\sin A$. Supplementary angles give the same area.

**Sine rule.** In every triangle $a/\sin A=b/\sin B=c/\sin C$, and the common ratio is the diameter of the circumscribed circle. It solves a triangle given one side and two angles.

**Cosine rule.** In every triangle $a^2=b^2+c^2-2bc\cos A$; for a right angle it reduces to Pythagoras’ theorem. It solves a triangle given two sides and the included angle, or three sides; the sign of the cosine signals obtuse angles.

**Ambiguous case.** The situation in which two sides and an angle that is not included are known, and the sine rule gives two supplementary values for one angle. Both have to be checked: there may be two triangles, only one or none.

**Addition formulas.** The identities $\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$ and $\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$, a consequence of a rotation. The sine of a sum is different from the sum of the sines.

**Double-angle and half-angle formulas.** The identities $\sin2x=2\sin x\cos x$ and $\cos2x=1-2\sin^2x=2\cos^2x-1$, and those derived from them for half of an angle, $\cos^2(x/2)=(1+\cos x)/2$. In the half-angle formulas the sign of the root is chosen from the quadrant of $x/2$.

## [tit] Equations and sinusoids {#sinusoidi}

**Trigonometric equation.** An equation in which the unknown appears in the argument of trigonometric functions. It is solved by finding the angles of one turn and adding the periodicity; before dividing by an expression the values that make it vanish are checked.

**Family of solutions.** The set of the solutions obtained from one angle by adding integer multiples of the period, such as $x=\pi/6+2k\pi$. An equation with the sine or with the cosine usually has two families per turn; if the argument is $2x$, the periodic term is divided by 2 as well.

**Trigonometric inequality.** An inequality between trigonometric expressions, which is solved by reading an arc of the circle or a stretch of the graph in one period, and then adding the periodicity. In a given interval the allowed integers are selected.

**Sinusoid.** The graph of a function of the type $D+A\sin(\omega t+\varphi)$, which describes regular periodic phenomena: tides, daily temperatures, hours of light. It comes from the projection of a uniform circular motion.

**Period.** The interval after which a periodic function repeats its values; for $\sin(\omega t)$ it is $2\pi/|\omega|$. Multiplying the argument by $\omega$ divides the period by $\omega$, and the most frequent slip is to multiply it.

**Phase.** The term $\varphi$ that places the beginning of the cycle of a sinusoid; written as $\sin(\omega(t-t_0))$, the sinusoid is shifted by $t_0$ in time. Together with the mean level, the amplitude and the period, the phase completes the description.

## To check the entries {#verifica}

::: esercizio [blocco] A related angle [base]
Work out the sine and cosine of $5\pi/6$ with the related angle in the first quadrant, and check the fundamental identity.
>>> soluzione
$5\pi/6=\pi-\pi/6$: the sine stays, the cosine changes sign. $\sin\tfrac{5\pi}6=\tfrac12$, $\cos\tfrac{5\pi}6=-\tfrac{\sqrt3}2$, and $\tfrac14+\tfrac34=1$.
:::

::: esercizio [blocco] Amplitude and period [base]
Give the mean level, amplitude and period of $y=4+3\sin(2t)$.
>>> soluzione
Mean level 4, amplitude 3, period $2\pi/2=\pi$. The function oscillates between 1 and 7.
:::
