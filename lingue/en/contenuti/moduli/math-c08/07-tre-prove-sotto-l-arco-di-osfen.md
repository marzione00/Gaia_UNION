---
id: m07
titolo: Three proofs under the Osfen arch
sottotitolo: [sottotitolo] In the shade of a rock arch, three proofs about functions: a strictly monotonic function is injective and has an inverse monotonic in the same direction, the composition of injective functions is injective, and among the rectangles with the same perimeter the square has the greatest area
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: increase and decrease; injectivity and surjectivity; inverse function; composition of functions; maxima and minima; constrained optimisation
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Crescita, simmetrie e trasformazioni”, “Massimi e minimi: punti e valori”, “Iniettività, suriettività e possibilità di invertire”, “Comporre funzioni e controllare gli ingressi” and “Area del rettangolo a perimetro fissato”
---
## [tit] The arch and gravity {#arco}

The Arcus Osfen is 29 metres wide and 17 high. The weight of the rock compresses the arch along its curve, and the stress grows with the density of the rock, with gravity and with the dimensions. This is why, on a planet with a gravity {{gRel|2}} times the Earth’s, an arch of the same rock and the same shape stands only if it is about {{gRel|2}} times smaller than its largest possible twin on Earth.

Benedetta Marangoni takes the class under the arch and writes a function on the portable board: the maximum size of an arch as a function of gravity, $L(g)=L_0\,g_0/g$, where $L_0$ is the maximum size on Earth and $g_0$ the Earth’s gravity. Tobia Ranuzzi remarks that the function is strictly decreasing: more gravity, smaller arches. Benedetta asks whether two planets with different gravities can have the same limit for arches, and the three proofs of the day start from here.

## [tit] First proof: monotonicity and inverse {#monotonia}

**Statement.** A function strictly increasing on a set is injective. Its inverse, defined on the image, is strictly increasing too. The same holds, with the opposite direction, for strictly decreasing functions.

**Proof.** Let $x_1\neq x_2$ be two inputs; without loss of generality $x_1<x_2$. By strict increase $f(x_1)<f(x_2)$, so the outputs are different, and the function is injective. For the inverse, let $y_1<y_2$ be two values of the image, with $y_1=f(x_1)$ and $y_2=f(x_2)$. If we had $x_1\ge x_2$, the increase would give $f(x_1)\ge f(x_2)$, that is $y_1\ge y_2$, against the hypothesis. So $x_1<x_2$, that is $f^{-1}(y_1)<f^{-1}(y_2)$: the inverse is strictly increasing. For decreasing functions the argument is identical, with the inequalities between the outputs reversed.

Applied to the arch, the proof answers Benedetta’s question: two different gravities give two different limits, and from the limit we go back to the gravity with the inverse, $g=g_0L_0/L$, which is decreasing too. Tobia adds a remark: the converse is false. The function $1/x$ on the set of the real numbers different from zero is injective, because $1/x_1=1/x_2$ implies $x_1=x_2$, and yet it is not monotonic on its whole domain, because $-1<1$ and $1/(-1)<1/1$, while $1<2$ and $1/1>1/2$. Injectivity follows from strict monotonicity, and strict monotonicity requires something more.

## [tit] Second proof: injective compositions {#composizione}

**Statement.** If $f$ and $g$ are injective, and the composition $g\circ f$ is defined, then $g\circ f$ is injective.

**Proof.** Suppose $g(f(x_1))=g(f(x_2))$. Since $g$ is injective, equal outputs of $g$ come from equal inputs: $f(x_1)=f(x_2)$. Since $f$ is injective, the same reason gives $x_1=x_2$. Equal outputs of the composition therefore come from equal inputs, which is the definition of injectivity.

Benedetta asks the class for an example from the laboratory at the spring: the distance from the centre becomes a temperature, and the temperature becomes the resistance of the sensor. Both functions are strictly monotonic, the first decreasing and the second increasing, and so injective, and the composition gives a different resistance for each distance. Tobia also notes the direction: a decreasing function followed by an increasing one gives a decreasing composition, because if $x_1<x_2$ then $f(x_1)>f(x_2)$ and so $g(f(x_1))>g(f(x_2))$. Two decreasing functions, one after the other, give instead an increasing composition.

The proof has to be read carefully in the opposite direction. If $g\circ f$ is injective, the function $f$ must be so too, because two inputs with the same output of $f$ would have the same output in the composition as well; the function $g$, however, may lack injectivity outside the image of $f$. With $f(x)=\sqrt x$ and $g(x)=x^2$, the composition $g(f(x))=x$ on $[0;+\infty)$ is injective, while $g$ on all the real numbers has $g(2)=g(-2)$.

## [tit] Third proof: the square and the perimeter {#quadrato}

The colony’s geologist wants to mark off a rectangular area for the instruments under the arch, with 40 metres of rope. Which rectangle encloses the greatest area?

**Statement.** Among the rectangles with perimeter $2p$, the square of side $p/2$ has the greatest area, equal to $p^2/4$, and no other rectangle reaches it.

**Proof.** If one side measures $x$, the other measures $p-x$, with $0<x<p$ because the sides are positive. The area is $A(x)=x(p-x)=px-x^2$. Completing the square,
$$A(x)=\frac{p^2}4-\left(x-\frac p2\right)^2.$$
The square of a real number is greater than or equal to zero, so $A(x)\le p^2/4$ for every $x$ of the domain. Equality holds only when $x-p/2=0$, that is $x=p/2$, and then the other side measures $p/2$ too: the rectangle is a square.

With 40 metres of rope, $p=20$: the square has side 10 metres and area 100 square metres. A rectangle of 12 by 8 metres encloses 96 square metres, and the formula predicts exactly $100-2^2=96$. The proof uses only the completion of the square and the sign of a square, without derivatives, and supplies together the maximum value and the point at which it is reached.

Tobia also notes the image: on positive sides the area takes all the values of the interval $(0;100]$, and zero is excluded, because a rectangle with both sides positive has a positive area. Every area less than 100 is obtained with two rectangles, one the other rotated, and the function $A$ therefore has two inputs for every output less than the maximum.

## [tit] A consequence: the inverse of a composition {#corollario}

From the proofs of the day Benedetta derives one last rule. If $f$ and $g$ are bijective, $g\circ f$ is too, and its inverse is $f^{-1}\circ g^{-1}$: the operations are undone in the order opposite to that in which they were done. The check is a chain of compositions:
$$\big(f^{-1}\circ g^{-1}\big)\big(g(f(x))\big)=f^{-1}\big(g^{-1}(g(f(x)))\big)=f^{-1}(f(x))=x.$$
Tobia recognises the rule in the conversion of temperatures. To go from degrees Celsius to Fahrenheit we multiply by 1.8 and then add 32: $F=g(f(C))$, with $f(C)=1.8\,C$ and $g(u)=u+32$. To go back we first take away 32 and then divide by 1.8, that is $C=f^{-1}(g^{-1}(F))=(F-32)/1.8$. Anyone who divides first and subtracts afterwards obtains a wrong result: from 50 degrees Fahrenheit they would get $50/1.8-32\approx-4.2$ instead of 10.

## What remains {#bilancio}

A strictly monotonic function is injective, and its inverse keeps the direction; the converse is false, as the reciprocal shows. The composition of injective functions is injective, and the directions of growth combine like the signs of a product. The maximum area for a fixed perimeter is proved by completing the square, which gives together the maximum value, the point at which it is reached and its uniqueness. The inverse of a composition undoes the operations in the opposite order. The geologist plants the four stakes of the square under the arch, ten metres apart.

## Check questions {#controllo}

::: esercizio [blocco] A decreasing function [avanzato]
Prove that $f(x)=5-2x$ is strictly decreasing on $\mathbb R$, and deduce that it is injective. Write the inverse and check that it is decreasing.
>>> soluzione
If $x_1<x_2$, then $-2x_1>-2x_2$ and $5-2x_1>5-2x_2$: decreasing, therefore injective. From $y=5-2x$ we obtain $f^{-1}(y)=(5-y)/2$, with a negative coefficient $-\tfrac12$: decreasing.
:::

::: esercizio [blocco] The enclosure against a wall [avanzato]
With 40 metres of rope we enclose a rectangle leaning against a rock wall, which does not need to be fenced. Which rectangle has the greatest area?
>>> soluzione
With two sides of length $x$ perpendicular to the wall, the third side measures $40-2x$, and the area is $A(x)=x(40-2x)=200-2(x-10)^2$. The maximum is 200 square metres for $x=10$: a rectangle of 10 by 20 metres, with the long side parallel to the wall.
:::

::: esercizio [blocco] The direction of a composition [avanzato]
With $f(x)=-x$ and $g(x)=x^3$, establish whether $g\circ f$ is increasing or decreasing, first with the argument about directions and then with the formula.
>>> soluzione
$f$ is decreasing and $g$ increasing, so $g\circ f$ is decreasing. Indeed $g(f(x))=(-x)^3=-x^3$, which decreases over the whole of $\mathbb R$.
:::
