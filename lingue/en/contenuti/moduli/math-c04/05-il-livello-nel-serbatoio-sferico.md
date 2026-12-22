---
id: m05
titolo: The level in the spherical tank
sottotitolo: [sottotitolo] Laboratory in the Fodina Duar, where a spherical tank to be reused requires passing from the volume to the level of the liquid, by solving an equation of the third degree with the bisection method and checking the result with the symmetry of the sphere
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:miniera-abbandonata
concetti: equations of higher degree and substitution; solution set; from the text to the equation; quadratic formula and discriminant
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Higher degree: reducing the structure” and “Building the equation from the text”; Archimedes, On the Sphere and Cylinder, book II, for the volume of the spherical segment
c-vt: 4/3*3.14159265*8
---
## [tit] Tanks to be reused {#serbatoi}

The Fodina Duar was abandoned fourteen years ago, when the vein of sulphur-rich ore ran out. Taking the ore into orbit required reaching the planet’s escape velocity, 14.4 kilometres per second, and the cost by then exceeded the value of the load. The containers, the idle machines and a row of spherical steel tanks were left, of the same type that can be seen on the terraces of {{colonia}}.

The council wants to reuse the tanks as water reserves for the greenhouses. Clelia Tornabuoni, the engineer of the sulphur mine that is still active, takes Livia Righini to inspect them. Each tank is a sphere with an internal radius of 2 metres and a volume of about {{vt|1}} cubic metres. A sensor at the bottom measures the water level, that is the height $h$ of the surface above the lowest point; the growers, on the other hand, need the volume. The laboratory consists in building the table that converts one into the other, and in marking on the level gauge the notches corresponding to 5, 10, 20 and 30 cubic metres.

## [tit] From the level to the volume {#volume}

Water in a sphere occupies a spherical segment. Archimedes worked out its volume in the treatise On the Sphere and Cylinder; with a radius $r$ and a height $h$ the formula is
$$V=\frac{\pi h^2(3r-h)}3.$$
With $r=2$ m Livia fills in the first column. For $h=1$ m we obtain $V=5\pi/3\approx5.24$ m³; for $h=2$ m, half the sphere, $16\pi/3\approx16.76$ m³; for $h=3$ m, $9\pi\approx28.27$ m³; for $h=4$ m the tank is full. The calculation in this direction is direct: we substitute and obtain a number.

The table already shows something important: the volumes grow unevenly. The first metre of level holds a little more than five cubic metres, the second more than eleven, because the sphere widens towards its centre. A level scale with equally spaced notches would give wrong indications of the volume, and this is why calculated notches are needed.

## [tit] From the volume to the level {#cubica}

To mark the notch for 10 cubic metres we have to go the other way: find $h$ such that $V=10$. Multiplying by 3 and dividing by $\pi$, the equation becomes
$$h^3-6h^2+\frac{30}\pi=0,$$
an equation of the third degree. The constant term, $30/\pi\approx9.549$, is irrational, and the search for rational roots with Ruffini’s rule is hopeless. There is a solution formula for equations of the third degree, published in the sixteenth century, but when the three roots are real, as in this case, the formula passes through square roots of negative numbers, and the calculation becomes longer than the answer.

Before calculating, Livia looks at the solution set. An equation of the third degree has at most three real roots, and here it has three: one negative, about $-1.16$, one between 0 and 2 and one greater than 4, about $5.71$. Only the one between 0 and 4 makes sense for the tank. The other two solve the equation and stay outside the problem, because they correspond to imaginary spheres extended beyond the wall, where Archimedes’ formula goes on giving numbers.

## The bisection method {#bisezione}

Clelia suggests a method that requires no formulas. We write $f(h)=h^3-6h^2+9.549$ for the left-hand side. At $h=0$ it is $9.549$, positive; at $h=2$ it is $8-24+9.549=-6.451$, negative. The polynomial is a continuous function, and in passing from a positive value to a negative one it must be zero at least once between 0 and 2. We work out the value at the midpoint, $h=1$: $f(1)=4.549$, positive. The root therefore lies between 1 and 2, where the sign changes. The new midpoint is 1.5, with $f(1.5)\approx-0.576$, negative: the root lies between 1 and 1.5. And so on.

Livia notes down the steps in a table:

| step | interval | midpoint | sign of $f$ |
|---|---|---|---|
| 1 | [0; 2] | 1 | + |
| 2 | [1; 2] | 1.5 | − |
| 3 | [1; 1.5] | 1.25 | + |
| 4 | [1.25; 1.5] | 1.375 | + |
| 5 | [1.375; 1.5] | 1.4375 | + |
| 6 | [1.4375; 1.5] | 1.46875 | − |
| 7 | [1.4375; 1.46875] | 1.453 | − |
| 8 | [1.4375; 1.453] | 1.445 | + |

After eight steps the root is enclosed between 1.445 and 1.453 metres, in an interval less than a centimetre wide, around 1.449 metres. At each step the interval is halved: starting from a width of 2 metres, after $n$ steps $2/2^n$ is left. To reach the millimetre 11 steps are needed, because $2/2^{11}\approx0.98$ mm. The method is slow, but it never takes the wrong direction, and it works for any equation with a continuous function that changes sign.

## [tit] Why bisection {#perche}

Livia asks why a faster method is not used. Clelia shows her Newton’s method, which at each step follows the tangent to the graph and roughly doubles the correct digits, against bisection’s gain of a third of a digit. Newton’s method, however, can fail: if the initial estimate falls where the graph is almost horizontal, the tangent leads far away, perhaps towards one of the roots to be discarded. Bisection is slower and always reliable, because it keeps the root enclosed in an interval that shrinks. In the colony’s programs the two methods work together: bisection narrows the interval, Newton’s method refines the result.

## [tit] A check by symmetry {#simmetria}

For the other notches Livia repeats the procedure: about 0.97 metres for 5 cubic metres, about 2.26 metres for 20 and about 3.20 metres for 30. Clelia suggests a check that uses the shape of the sphere. A sphere is symmetric about the plane that passes through its centre: the empty space above the water, turned upside down, is a spherical segment like the full one. So the level for a volume $V$ and the one for the complementary volume $33.51-V$ must add up to 4 metres, the diameter. The notch for 16.76 cubic metres, half the tank, must fall exactly at 2 metres, and the check in the equation confirms it: $8-24+16=0$. A check independent of the method of calculation reveals mistakes that the method itself would not see.

## What remains {#bilancio}

Passing from the level to the volume is a direct calculation; the reverse passage is an equation of the third degree. Before solving it, it is worth counting and locating the roots, and choosing the one that makes sense in the problem. The bisection method finds the root with the precision wanted using only the change of sign, and the number of steps needed is worked out in advance. Finally, a geometric property, the symmetry of the sphere, offers a check that does not depend on the method. The notches, engraved on the level gauge, end up on a tank that after fourteen years is of use again.

## Check questions {#controllo}

::: esercizio [blocco] The number of steps [medio]
Starting from an interval 4 metres wide, how many steps of bisection are needed to enclose the root in an interval less than a centimetre wide?
>>> soluzione
After $n$ steps the width is $4/2^n$ metres. We need $4/2^n<0.01$, that is $2^n>400$; since $2^8=256$ and $2^9=512$, 9 steps are enough.
:::

::: esercizio [blocco] The roots to be discarded [medio]
The equation of the level for 10 cubic metres also has the roots $-1.16$ and $5.71$. Why do they satisfy the equation and have to be discarded?
>>> soluzione
They are numbers that make the polynomial zero, so they belong to the solution set of the equation. The problem, however, asks for a level between 0 and 4 metres, the internal height of the tank: a depth that is negative or greater than the diameter corresponds to no real situation. The domain of the problem is narrower than that of the equation.
:::

::: esercizio [blocco] The symmetry [medio]
If the level for 5 cubic metres is about 0.97 m, what level corresponds to $33.51-5=28.51$ cubic metres? Explain the reasoning.
>>> soluzione
By the symmetry of the sphere the two levels add up to the diameter, 4 m: the level we are looking for is about $4-0.97=3.03$ m. The empty space above 28.51 cubic metres of water has the same shape and the same volume as 5 cubic metres of water at the bottom, turned upside down.
:::
