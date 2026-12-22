---
id: m18
titolo: Problems
sottotitolo: [sottotitolo] Fifteen problems on three levels, from the natural domain to the inverse function, with the signal of a radio beacon, the rover of a mine, the guides for a crystal cave, the edge of a travertine pool and a stone falling from a monolith
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: function, domain and codomain; image; natural domain; zeros and sign; even and odd functions; translations and reflections; maxima and minima; inverse function; composition of functions; piecewise-defined functions; step functions; constrained optimisation; reconstructing the law from data
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Ripasso e collegamenti” and “Quesiti a scelta multipla”; original problems written for this planet
c-tf: sqrt(2*57/g)
c-vf: sqrt(2*g*57)
---
## The data {#dati}

Many problems take place in the surroundings of {{colonia}}. The planet’s gravity is {{g|2}} m/s². The Pharus Elpa, a collapsed radio beacon, is 2.0 km from the base, and radio waves, at the speed of light, cover that distance in about 6.7 microseconds. The rover of the Fodina Cari covers 1.8 km to the colony. The Crystalli Dater, up to 10 m long, stand in a cavity opened by erosion; the Scalae Silbe are eight travertine pools in steps; the Monolithus Silsil is 57 m high and 211 long. The problems that do not mention a place contain in the text everything that is needed.

## How to check a result {#verifica}

Before any calculation the domain is written down, and at the end we check that every result belongs to it. A value of the function is checked by substituting; an inverse is checked by composing it with the function we started from, in both directions; a transformation is checked by following a known point. A maximum on an interval is compared with the values at the end points. A sketch of the graph, with the axes and a few points, reveals wrong directions and results that are out of scale.

## Basic level {#base}

::: esercizio [blocco] A natural domain [base]
Find the natural domain of $f(x)=\sqrt{8-2x}+\dfrac1{x-1}$.
>>> soluzione
The root requires $8-2x\ge0$, that is $x\le4$; the fraction requires $x\neq1$. The domain is $(-\infty;1)\cup(1;4]$. Check: $f(4)=0+\tfrac13$ exists, $f(1)$ does not.
:::

::: esercizio [blocco] Values and preimages [base]
For $f(x)=x^2-4x$ on $\mathbb R$, work out $f(5)$ and find all the inputs that give output 5.
>>> soluzione
$f(5)=25-20=5$. From $x^2-4x-5=0$, that is $(x-5)(x+1)=0$, the preimage of 5 is $\{-1;5\}$. Check: $f(-1)=1+4=5$.
:::

::: esercizio [blocco] Even, odd, neither [base]
Establish the symmetry of $f(x)=x^3-2x$, $g(x)=x^4+x^2$ and $h(x)=x^3+1$.
>>> soluzione
$f(-x)=-x^3+2x=-f(x)$: odd. $g(-x)=g(x)$: even. $h(-x)=-x^3+1$, different from $h(x)$ and from $-h(x)=-x^3-1$: no symmetry.
:::

::: esercizio [blocco] The signal of the beacon [base]
The time taken by a radio signal to cover $d$ kilometres is $t(d)=d/0.3$ microseconds. Check the figure for the Pharus Elpa, write the inverse and work out to what distance a delay of 10 microseconds corresponds.
>>> soluzione
$t(2.0)=2.0/0.3\approx6.7$ microseconds, as in the data. The inverse is $d(t)=0.3\,t$, and $d(10)=3$ km. Check: $t(3)=10$.
:::

::: esercizio [blocco] The rover of the mine [base]
The rover of the Fodina Cari travels to the colony at a constant speed of 12 km/h. Write the distance covered as a function of the time in minutes, with domain and image, and find when the rover has covered 1 km.
>>> soluzione
12 km/h are 0.2 km a minute: $d(t)=0.2\,t$. The trip lasts $1.8/0.2=9$ minutes, so the domain is $[0;9]$ and the image $[0;1.8]$. From $0.2\,t=1$ we obtain $t=5$ minutes.
:::

## Intermediate level {#medio}

::: esercizio [blocco] Two compositions [medio]
With $f(x)=x^2-9$ and $g(x)=\sqrt x$, write $g\circ f$ and $f\circ g$ with their respective domains.
>>> soluzione
$(g\circ f)(x)=\sqrt{x^2-9}$, defined for $x^2\ge9$, that is $x\le-3$ or $x\ge3$. $(f\circ g)(x)=(\sqrt x)^2-9=x-9$, defined for $x\ge0$: the simplified formula holds on all the real numbers, but the composition inherits the domain of the root.
:::

::: esercizio [blocco] An inverse with a fraction [medio]
Find the inverse of $f(x)=\dfrac{2x+1}{x-3}$, with $x\neq3$, and give the image of $f$.
>>> soluzione
From $y(x-3)=2x+1$ we obtain $x(y-2)=3y+1$, so $f^{-1}(y)=\dfrac{3y+1}{y-2}$, defined for $y\neq2$. The image of $f$ is $\mathbb R\setminus\{2\}$, the domain of the inverse. Check: $f(4)=9$ and $f^{-1}(9)=28/7=4$.
:::

::: esercizio [blocco] Three transformations [medio]
Describe the graph of $g(x)=-\sqrt{x+4}+2$ starting from that of $\sqrt x$, and find domain and image.
>>> soluzione
$\sqrt{x+4}$ shifts the graph 4 to the left; the minus sign reflects it in the $x$ axis; the $+2$ raises it by 2. The point $(0;0)$ becomes $(-4;2)$. Domain $[-4;+\infty)$, image $(-\infty;2]$.
:::

::: esercizio [blocco] Extreme values on an interval [medio]
Find the maximum and minimum of $f(x)=-x^2+6x-5$ on the interval $[0;4]$.
>>> soluzione
$f(x)=4-(x-3)^2$. The vertex $x=3$ lies in the interval and gives the maximum 4. At the end points $f(0)=-5$ and $f(4)=3$: the minimum is $-5$, at $x=0$.
:::

::: esercizio [blocco] The guides of the crystals [medio]
In the cavity of the Crystalli Dater each guide accompanies at most 6 visitors. Write the number of guides needed as a function of the number $n$ of visitors, from 1 to 24, and work it out for 13 visitors. Is the function injective?
>>> soluzione
We need 1 guide for $1\le n\le6$, 2 for $7\le n\le12$, 3 for $13\le n\le18$, 4 for $19\le n\le24$: a step function. For 13 visitors 3 guides are needed. The function is not injective, because all the values of one and the same step have the same output.
:::

## Advanced level {#avanzato}

::: esercizio [blocco] The enclosure at the foot of the monolith [avanzato]
With 160 metres of fencing we mark off a rectangular area leaning on the wall of the Monolithus Silsil, which acts as the fourth side. Which rectangle has the greatest area? And if, because of slabs falling from the wall, the perpendicular sides must measure at least 50 metres?
>>> soluzione
With perpendicular sides $x$, $A(x)=x(160-2x)=3200-2(x-40)^2$: maximum 3200 square metres for $x=40$, a rectangle of 40 by 80 metres, with the long side well within the 211 metres of the wall. With $x\ge50$ the vertex is excluded; $A$ decreases for $x\ge40$, and the maximum is at $x=50$: $50\cdot60=3000$ square metres.
:::

::: esercizio [blocco] The edge of a pool [avanzato]
The edge of a pool of the Scalae Silbe, measured at 0, 4 and 10 years from the beginning of the observations, is 12.0, 13.6 and 16.0 centimetres high. Reconstruct an affine law with the first two measurements and check it with the third. Explain why the law $g(t)=f(t)+0.01\,t(t-4)(t-10)$ is compatible with the same data, and compare the two laws at 6 years.
>>> soluzione
$f(t)=12+0.4\,t$; with $t=10$ it gives 16.0, like the third measurement. The added term in $g$ vanishes at 0, 4 and 10, so $g$ reproduces the three data. At 6 years $f(6)=14.4$, while the added term is $0.01\cdot6\cdot2\cdot(-4)=-0.48$, and $g(6)\approx13.9$. The choice of the affine law is a hypothesis, which a measurement at 6 years could check.
:::

::: esercizio [blocco] The inverse of a parabola [avanzato]
Restrict $f(x)=(x-2)^2+1$ to a domain on which it is invertible, containing $x=5$, and write the inverse. Check it at $x=5$.
>>> soluzione
On $[2;+\infty)$ the function is strictly increasing, with image $[1;+\infty)$. From $y=(x-2)^2+1$, with $x\ge2$, we obtain $f^{-1}(y)=2+\sqrt{y-1}$. Check: $f(5)=10$ and $f^{-1}(10)=2+3=5$.
:::

::: esercizio [blocco] The stone from the monolith [avanzato]
A stone falls from rest from the top of the Monolithus Silsil, 57 m high. Neglecting the air, the time of fall from a height $h$ is $t(h)=\sqrt{2h/g}$ and the speed after a time $t$ is $v(t)=gt$. Write the speed on arrival as a function of the height as a composition, and work it out.
>>> soluzione
$v(t(h))=g\sqrt{2h/g}=\sqrt{2gh}$. With $h=57$ m the time is about {{tf|2}} s and the speed about {{vf|1}} m/s. The speed grows with the square root of the height: to arrive at twice the speed one has to fall from four times as high.
:::

::: esercizio [blocco] A join to be chosen [avanzato]
The function equals $x^2$ for $x\le2$ and $ax-2$ for $x>2$. For which value of $a$ do the two pieces join without a jump? With that value, is the function injective on $\mathbb R$? And on $[0;+\infty)$?
>>> soluzione
The join requires $2^2=2a-2$, that is $a=3$. On $\mathbb R$ the function is not injective, because $f(-1)=f(1)=1$. On $[0;+\infty)$ it is injective: $x^2$ increases strictly up to 2, and $3x-2$ increases strictly afterwards, starting from the value 4 reached at $x=2$.
:::
