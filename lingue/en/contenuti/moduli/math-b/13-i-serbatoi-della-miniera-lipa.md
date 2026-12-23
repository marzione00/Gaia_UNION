---
id: m13
titolo: The tanks of the Lipa mine
sottotitolo: To recover the spherical tanks left in a closed mine, a crane with a guaranteed load and a third-degree equation for the level of the ice; monotonicity proved with a factorisation, bisection read from the safe side and the uncertainties on the density and on the measurement of the level gathered in a single threshold
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: certifying an approximation; interval containing the root; maximum error of the midpoint; stopping criterion; monotonicity proved without derivatives; number of steps needed
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs “Bisection: an interval that certifies the answer” and “From the exact solution to the controlled error”, and worked exercises B.02, B.05 and B.12; for the density of ice, about 917 kg/m³, the physics tables; the case and its figures are invented
---
## The case {#caso}

The Fodina Lipa has been closed for five years, since the vein of silicates ran out. Carrying the ore into orbit by then cost more than it was worth. In the yards tanks, containers and idle machinery are still waiting. Adalgisa Bonomi wants to recover four spherical tanks for the colony {{colonia}}, where they would serve as water reserves, and to load them whole onto a rover with the mine’s crane, which still works.

There is a problem. The tanks contained water for washing the ore, and at {{Tc|0}} °C that water has become ice. Emptying them would require heating them for days. Lifting them full is quicker, provided that the total mass stays within the load that the crane guarantees. Adalgisa asks the school to establish a simple rule: up to what level of ice can a tank be lifted?

## The tanks and the crane {#dati}

Every tank is a sphere with an inner radius of 1.5 m and has a mass when empty of 1.8 t. An ultrasonic gauge, resting on the bottom, reads the height $h$ of the ice with an uncertainty of 2 cm. The volume of a spherical cap of height $h$ in a sphere of radius $r$ is
$$V(h)=\frac{\pi\,h^2\,(3r-h)}{3},$$
and with $r=1.5$ m it becomes $V(h)=\pi\,h^2\,(4.5-h)/3$. A full tank contains about 14.14 m³ and, with ice at 917 kg/m³, weighs in all 14.76 t.

The plate of the crane indicates a maximum load of 12 t, referred to the gravity of the Earth. Quirino Lazzarini observes that with {{gRel|2}} g the same force corresponds to a mass of about 13.7 t. Adalgisa decides to stay at 12 t, for three reasons: at the start of the lifting the load swings and the forces exceed the static ones, the steel of the crane has stood five years in the cold without maintenance, and nobody has ever certified the crane for this planet. A guaranteed load is a promise in one direction only: the mass must stay below the limit, and every uncertainty must be pushed towards the side of safety.

## A third-degree equation {#equazione}

The limit condition is $1.8+\rho\,V(h)=12$, that is, $V(h)=10.2/\rho$. With $\rho=0.917$ t/m³ the volume allowed is about 11.123 m³, and the equation
$$\frac{\pi\,h^2\,(4.5-h)}{3}=11.123$$
is of third degree. Iacopo Testoni could look for a formula; he prefers to prove that the root in $[0;3]$ exists and is unique, and then to approximate it.

Existence comes from the signs: $V(0)-11.123<0$ and $V(3)-11.123\approx3.01>0$, and a polynomial is continuous. For uniqueness we need monotonicity. The physical fact is evident, because adding ice the volume increases, and Nerina Orlandini asks for it to be proved with algebra. For $0\le x<y\le3$,
$$V(y)-V(x)=\frac{\pi}{3}\,(y-x)\left[4.5\,(x+y)-(x^2+xy+y^2)\right].$$
Iacopo estimates the square bracket. Since $x$ and $y$ lie between 0 and 3, we have $x^2\le3x$ and $y^2\le3y$; moreover $xy\le(x+y)^2/4\le1.5\,(x+y)$, because $x+y\le6$. Adding, $x^2+xy+y^2\le4.5\,(x+y)$, and equality would require $x=y=3$, excluded by $x<y$. The bracket is positive, and $V$ is strictly increasing on $[0;3]$.

## Bisection read from the safe side {#lato}

Iacopo wants an error of a millimetre. From an interval 3 m long we need $3/2^{n+1}\le0.001$, that is, $2^{n+1}\ge3000$, so eleven steps. He makes them: $V(1.5)$ is too small, $V(2.25)$ too large, then $1.875$ again gives too little, $2.0625$ too little, $2.15625$ too much; after eleven steps the interval is $[2.1064;2.1079]$. The true value is about 2.1067 m.

Here Nerina intervenes on the way of reporting the result. The midpoint, 2.1072 m, has a guaranteed error of less than 0.8 mm, and the error can have either sign: the midpoint may lie above the root, and a tank filled up to the midpoint might exceed the 12 t by a few kilograms. For a guaranteed load we report the left end of the interval, 2.1064 m, which certainly lies below the root, because $V(2.1064)$ has been calculated and is smaller than the volume allowed. The error of the bisection stays the same, and is all on the right side.

## The uncertainties {#incertezze}

The equation depends on two uncertain numbers. The ice formed in a tank may contain air bubbles and impurities, and its density may vary by a few parts per thousand; Adalgisa takes as the worst case 0.92 t/m³, which gives an allowed volume of 11.087 m³. With eleven steps the interval becomes $[2.0991;2.1006]$, and the left end is 2.0991 m. Then there is the gauge: a reading of $h$ may underestimate the true level by 2 cm. The maximum reading allowed is therefore $2.0991-0.02\approx2.079$ m, which Adalgisa rounds down to 2.07 m.

Iacopo notices the relative weight of the three corrections: bisection has taken away less than two millimetres, the density about six, the gauge twenty. The calculation was the least uncertain link of the chain, and an approximation with ten digits would have changed the final rule by nothing.

## The decision {#decisione}

The four tanks give readings of 1.70, 2.05, 2.09 and 2.60 m. The first and the second lie below the threshold: even in the worst case the mass is at most 9.72 t and 11.83 t. The fourth is clearly excluded, with over 14 t. The third is the instructive case. With the nominal reading and density its mass is 11.91 t, below the limit; with the level underestimated by 2 cm and the density of 0.92 it becomes 12.05 t, above. The rule excludes it. Adalgisa will have it heated until the gauge reads less than 2.07 m, then she will lift it.

## The check with the load cell {#cella}

The mine’s crane has a load cell, an instrument that measures the force on the hook and converts it into an apparent mass. Adalgisa decides to use it as a final check: the tank is lifted by a few centimetres, and only if the cell confirms a mass within the limit does the complete lifting go ahead. For the second tank, with the reading of 2.05 m, the calculation with the nominal values gives 11.69 t, and the cell reads 11.7 t.

Iacopo notices that the cell is calibrated for the gravity of the Earth and must be corrected: on the planet, for the same mass, the force on the hook is {{gRel|2}} times that on the Earth, and a cell calibrated on the Earth would indicate a mass smaller than the true one. The mine’s technician has already recalibrated it with a load of known mass. The calculation and the measurement check each other: a strong disagreement would signal an error in the rule, in the level gauge or in the cell itself.

## What remains {#bilancio}

A safety threshold is obtained in four steps: proving that the root exists and is unique, approximating it with a guaranteed error, choosing the end of the interval on the side of safety and subtracting the uncertainties of the data, each in the unfavourable direction. The midpoint is the best estimate when the error counts in both directions; when one direction is forbidden, the end counts. A calculation error much smaller than the uncertainties of the data is sufficient, and beyond that point other bisection steps do not change the decision.

## Check questions {#controllo}

::: esercizio Porous ice [avanzato]
If the ice had a density of 0.90 t/m³, would the limit level go up or down? Set up the equation and check that the root is about 2.14 m.
>>> soluzione
The volume allowed goes up to $10.2/0.90\approx11.333$ m³, and by monotonicity the level goes up. $V(2.14)\approx11.32$ and $V(2.15)\approx11.38$: the root lies between 2.14 and 2.15, about 2.143 m.
:::

::: esercizio The planetary plate [avanzato]
With a load of 13.7 t instead of 12 t and the density of 0.92, between which centimetres does the limit level fall?
>>> soluzione
$V(h)=11.9/0.92\approx12.935$ m³. $V(2.46)\approx12.929$ and $V(2.47)\approx12.97$: the root lies between 2.46 and 2.47 m.
:::

::: esercizio Monotonicity for any sphere [avanzato]
Prove that $V(h)=\pi h^2(3r-h)/3$ is strictly increasing on $[0;2r]$, adapting the factorisation used for $r=1.5$.
>>> soluzione
$V(y)-V(x)=\frac{\pi}{3}(y-x)\left[3r(x+y)-(x^2+xy+y^2)\right]$. For $0\le x<y\le2r$: $x^2\le2rx$, $y^2\le2ry$ and $xy\le(x+y)^2/4\le r(x+y)$. The sum gives $x^2+xy+y^2\le3r(x+y)$, with equality only for $x=y=2r$.
:::
