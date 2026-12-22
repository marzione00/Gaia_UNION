---
id: m15
titolo: Polynomials under the Peton arch
sottotitolo: Under a rock arch 43 metres wide, three polynomials of physics read from their zeros: the parabola of the line of thrust with its zeros at the feet of the arch, the height of a thrown stone with a single positive root, and the deflection of a loaded footbridge, a fourth degree with two zeros at the supports and two outside, linked to the golden ratio
tipo: ponte
livello: applica
minuti: 35
luogo: raro:arco
concetti: zeros of a polynomial; reconstructing a polynomial from its zeros; Descartes' rule of signs; factorisation and zeros; qualitative graph of a polynomial
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraphs “Multiplicity and change of sign” and “Rational roots and quadratic factors”; for the deflection of a supported beam with uniform load, the textbooks of structural mechanics
c-tf: sqrt(60/g)
c-tl: (5+sqrt(25+60*g))/g
c-tn: (5-sqrt(25+60*g))/g
---
## The arch and its thrusts {#arco}

The Arcus Peton is 43 m wide and 30 m high, carved by water and wind in a layer of soft rock under a more resistant one. The weight of the rock compresses the arch along its curve, as happens to the voussoirs of a masonry arch, and the structure holds as long as the shape follows the line of thrust. Graziella Ingrassia brings the class of {{colonia}} under the arch to show that many polynomials of physics are read from their zeros, like those of the harbour and of the river.

## The parabola of the thrusts {#parabola}

For an arch that carries a load distributed uniformly along the horizontal, the line of thrust, that is, the curve along which the forces are transmitted without bending the rock, is a parabola. With the $x$ axis at the level of the feet of the arch and the origin at the left foot, the parabola must vanish at the two feet, $x=0$ and $x=43$ m. Two zeros give the form $y=c\,x\,(43-x)$, and the constant is obtained from the height: the vertex lies halfway between the zeros, at $x=21.5$, where $y=30$. So $c\cdot21.5\cdot21.5=30$, $c\approx0.0649$, and
$$y(x)\approx0.0649\,x\,(43-x).$$
Ilde Vaccari checks one point. At 10 m from the left foot the parabola is about $0.0649\cdot10\cdot33\approx21.4$ m high. With the class’s rangefinder, the inner edge of the arch at 10 m from the foot turns out to be 21 m high: the shape of the arch follows the parabola to within half a metre. Graziella adds that an arch that supports only its own weight, distributed along the curve instead of along the horizontal, has as its line of thrust a slightly different curve, the catenary, which for arches like this one departs little from the parabola.

Ilde asks what would happen to an arch of the same shape and twice as wide. The parabola of the thrusts would have its zeros at 0 and 86 and its vertex at 60 m, and would be obtained from the present one by doubling all the lengths: $y=c'\,x(86-x)$ with $c'=\tfrac c2$. The thrusts, however, would grow more than the lengths, because the weight of the arch grows with the volume: an arch twice as large, on the same planet, would be much closer to the breaking limit of the rock.

## A stone thrown from above {#sasso}

Tiberio Sangalli, who has climbed to the top of the arch with the rope, drops a stone towards the class, away from people. The height of the stone above the feet of the arch, in metres, after $t$ seconds, is $h(t)=30-\tfrac12gt^2$, with $g={{g|2}}$ m/s². The stone reaches the ground when $h=0$, that is, after $t=\sqrt{60/g}\approx{{tf|2}}$ s. The equation also has the negative root, $-{{tf|2}}$, which corresponds to an instant before the release and is discarded.

Then Tiberio throws a second stone upwards, at 5 m/s. Now
$$h(t)=30+5t-\tfrac12gt^2.$$
Ilde wants to know, before calculating, how many positive roots the equation $h(t)=0$ has. Written as $\tfrac12gt^2-5t-30=0$, it has coefficients with signs plus, minus, minus: a single change, so by Descartes’ rule exactly one positive root. The other root is negative, because the product of the roots of a quadratic is the constant term divided by the leading coefficient, here negative. The formula gives $t\approx{{tl|2}}$ s and $t\approx{{tn|2}}$ s. The stone thrown upwards reaches the ground about half a second after the one that was dropped.

## When the stone passes below ten metres {#dieci}

Ilde wants to know for how long the second stone stays above 10 m, the height of the ledge from which the class is watching it. The condition is $30+5t-\tfrac12gt^2\ge10$, that is, $\tfrac12gt^2-5t-20\le0$. The second-degree polynomial, with positive leading coefficient, is negative between its roots. Descartes’ rule says that there is only one positive root, and indeed the product of the roots, $-20$ divided by $\tfrac12g$, is negative. The positive root is about 2.3 s, and the stone stays above 10 m from the throw until that instant. The inequality is solved with the same steps as the river flood: zeros, sign of the leading coefficient, intervals.

## The deflection of a footbridge {#passerella}

Next to the arch the colony has built a wooden footbridge to cross a ditch, supported at its two ends, of length $L$. Under a uniformly distributed load the footbridge bends, and the downward displacement at a distance $x$ from the left support, the deflection, is described by structural mechanics with a fourth-degree polynomial:
$$w(x)=k\,x\,\big(L^3-2Lx^2+x^3\big),$$
where the constant $k$ depends on the load, on the material and on the cross-section of the beam. Graziella asks the class to read it from its zeros.

Ilde notices at once the zero $x=0$, the left support, where the footbridge does not go down. The right support, $x=L$, must be another zero: indeed $L^3-2L\cdot L^2+L^3=0$. By the remainder theorem the cubic factor is divisible by $x-L$, and Ruffini’s rule, with the coefficients 1, $-2L$, 0, $L^3$ and root $L$, gives the quotient $x^2-Lx-L^2$. So
$$w(x)=k\,x\,(x-L)\,(x^2-Lx-L^2).$$
The roots of the quadratic factor are $x=\tfrac{1\pm\sqrt5}{2}\,L$, that is, about $1.618\,L$ and $-0.618\,L$: both outside the footbridge, which goes from 0 to $L$. The number 1.618 is the golden ratio, appearing here as a root of a polynomial of mechanics.

## The shape of the deflection {#forma}

Inside the footbridge, between 0 and $L$, the factors $x$ and $x-L$ have opposite signs, and the quadratic factor is negative, because $x$ lies between its two roots: the product of the three factors is positive, and with $k>0$ the deflection is positive, that is, downwards, along the whole footbridge. The polynomial is symmetric with respect to the centre: substituting $L-x$ for $x$ we obtain the same value, as Ilde checks by expanding. The maximum therefore falls halfway, where $w(L/2)=k\,\tfrac L2\,\big(L^3-\tfrac{L^3}2+\tfrac{L^3}8\big)=\tfrac5{16}\,k\,L^4$. The maximum deflection grows with the fourth power of the length: a footbridge twice as long, with the same beam and the same load per metre, goes down sixteen times more. It is the reason why long footbridges require much deeper beams.

Ilde notices that the three polynomials of this module have different structures and the same reading: the parabola has two simple zeros at the ends and the vertex in the middle, the height of the stone has one positive root and one negative root to be discarded, the deflection has two zeros at the supports and two outside. In all cases the zeros and the sign of the leading coefficient are enough to draw the graph in the part that matters.

## What remains {#bilancio}

A parabola with known zeros and a known height is determined, and its vertex lies halfway between the zeros: the line of thrust of an arch is an example. Descartes’ rule says, before calculating, how many positive roots the equation for the height of a thrown body has, and the negative roots are discarded because they precede the throw. The remainder theorem and Ruffini’s rule factorise the polynomial of the deflection of a beam, and the position of the roots with respect to the supports decides the sign of the deflection. The powers of the polynomial say how the deflection grows with the length. Tiberio comes down from the arch with the rope, and the class goes back to the colony by way of the footbridge.

## Check questions {#controllo}

::: esercizio A lower arch [medio]
An arch 40 m wide and 16 m high follows a parabola with zeros at its feet. Write the equation and calculate the height at 5 m from one foot.
>>> soluzione
$y=c\,x(40-x)$, with $c\cdot20\cdot20=16$, $c=0.04$. At 5 m: $0.04\cdot5\cdot35=7$ m.
:::

::: esercizio A stone thrown on the Earth [medio]
A stone thrown upwards at 5 m/s from 30 m, on the Earth, with $g=9.8$ m/s²: how long does it take to reach the ground? How many positive roots does the equation have?
>>> soluzione
$4.9t^2-5t-30=0$: one change of sign, one positive root. $t=\tfrac{5+\sqrt{25+588}}{9.8}\approx\tfrac{5+24.76}{9.8}\approx3.04$ s.
:::

::: esercizio The symmetry of the deflection [medio]
With $L=4$, calculate $x\,(L^3-2Lx^2+x^3)$ for $x=1$ and for $x=3$, and check that the two values coincide.
>>> soluzione
With $L=4$ and $x=1$: $w\propto1\cdot(64-8+1)=57$. With $x=3$: $3\cdot(64-72+27)=3\cdot19=57$. The two values coincide, as the symmetry with respect to the centre requires.
:::

::: esercizio The first stone above ten metres [medio]
For how long does the stone dropped from the top of the arch, $h(t)=30-\tfrac12gt^2$, stay above 10 m? Use $g=12.25$ m/s².
>>> soluzione
$30-6.125t^2\ge10$ gives $t^2\le20/6.125\approx3.27$, that is, $t\le1.81$ s.
:::
