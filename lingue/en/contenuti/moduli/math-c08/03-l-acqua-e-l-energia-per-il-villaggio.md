---
id: m03
titolo: Water and energy for the village
sottotitolo: [sottotitolo] An advanced chapter on the agreement between the colony and the village, where the volume pumped, the level of a cistern and the cost of energy are linked to one another, to learn injective and surjective functions and the inverse function, composition with the check of the inputs, piecewise functions and step functions
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: villaggio
concetti: injectivity and surjectivity; inverse function; composition of functions; piecewise-defined functions; step functions
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Iniettività, suriettività e possibilità di invertire”, “Comporre funzioni e controllare gli ingressi” and “Funzioni definite a tratti”; unit “Functions” of the guided path
c-e: 1000*g*40/0.5/3.6e6
c-et: 2.4*1000*g*40/0.5/3.6e6
c-ef: 28.27*1000*g*40/0.5/3.6e6
---
## [tit] The agreement {#accordo}

The colony {{colonia}} and the {{villaggio}} have signed an agreement: the colony pumps water from its own well to a new cistern, built near the village, and supplies electricity from its bioreactors. The village has put Ilvari in charge of following the agreement, and Ginevra Salimbeni represents the colony. Benedetta Marangoni has asked to attend the meetings with the class, because every clause of the agreement is a function.

Ilvari brings three questions. How long does it take to fill the cistern? What level does the water reach after a certain number of hours? How much will the energy consumed by the village in a day cost? Ginevra answers that the three questions are connected, and that to answer them one has to know how to invert and compose functions.

## [tit] From time to volume, and back {#inversa}

The pump delivers 2.4 cubic metres of water an hour. If $t$ is the time in hours since it was switched on, the volume pumped is $V(t)=2.4\,t$ cubic metres. The cistern contains at most 28.27 cubic metres, so the useful time goes from zero to $28.27/2.4\approx11.78$ hours. As a function from $[0;11.78]$ to $[0;28.27]$, the rule associates with each instant a single volume.

Ilvari’s first question asks for the opposite route: given the volume, find the time. For 18 cubic metres it is enough to solve $2.4\,t=18$, and we obtain $t=7.5$ hours. For any volume $y$ we solve $2.4\,t=y$ and find $t=y/2.4$. The rule that associates with each volume the time needed is called the inverse function, and is written $V^{-1}(y)=y/2.4$.

Tobia Ranuzzi checks the inverse in both directions. Starting from a time, $V^{-1}(V(t))=2.4\,t/2.4=t$; starting from a volume, $V(V^{-1}(y))=2.4\cdot y/2.4=y$. The two compositions give back the input, and this is the property that defines the inverse. Benedetta warns that the symbol $V^{-1}$ indicates the inverse and has nothing to do with the reciprocal $1/V$: for 18 cubic metres the inverse gives 7.5 hours, while the reciprocal of $V(7.5)$ is $1/18$.

The graph of the inverse is obtained by swapping the coordinates: the point $(7.5;18)$ of $V$ becomes the point $(18;7.5)$ of $V^{-1}$. Swapping the coordinates is equivalent to reflecting the graph in the bisector $y=x$, provided that the two axes have the same unit of measurement.

## [tit] Injective, surjective, bijective {#proprieta}

Not every function can be inverted. Ilvari shows the register of the village’s water consumption, hour by hour: at 7 and at 19 the consumption is the same, 1.1 cubic metres an hour. Anyone who knows only the consumption cannot go back to the time, because two different hours give the same output. A function is called injective if different inputs always have different outputs; equivalently, if from $f(x_1)=f(x_2)$ it follows that $x_1=x_2$. On the graph, every horizontal line meets an injective function at most once. The horizontal test concerns injectivity, the vertical one the very definition of a function.

A function is called surjective if its image coincides with the codomain, that is if every element of the codomain is the output of at least one input. The property depends on the codomain chosen: $V$ with codomain $[0;28.27]$ is surjective, because every volume between zero and the capacity is reached; with codomain $\mathbb R$ it loses surjectivity, because the negative volumes are left out. A function that is injective and surjective is called bijective, and only bijective functions have an inverse defined on the whole codomain.

Benedetta recalls the most important example. The square $f(x)=x^2$ from $\mathbb R$ to $\mathbb R$ fails both tests: $f(2)=f(-2)$, and negative numbers are not squares. Changing the codomain to $[0;+\infty)$ it becomes surjective; restricting the domain too to $[0;+\infty)$ it becomes bijective, and its inverse is the square root. The properties belong to the complete function, with domain and codomain, and the formula alone is not enough to decide them.

The same remedy works for the register of consumption. If Ilvari considers only the morning hours, between 5 and 9, when consumption grows with every hour, the restricted function becomes injective: a consumption of 1.1 cubic metres an hour then corresponds only to 7, and from the consumption we can go back to the time. Restricting the domain to an interval on which the function is monotonic is the usual way of obtaining an inverse from a function that, as a whole, has none.

A strictly increasing function is always injective: if $x_1<x_2$, then $f(x_1)<f(x_2)$, and two different inputs give different outputs. This is the case of $V$, and this is why Ginevra was able to invert it without hesitation.

## [tit] The level of the cistern {#livello}

The second question concerns the level. The cistern has the shape of an upside-down cone, 3 metres high and with a radius of 3 metres at the rim; the radius of the surface of the water is equal to the level $h$, and the volume contained is that of a cone:
$$W(h)=\frac\pi3\,h^3,\qquad 0\le h\le3.$$
With $h=3$ we find the capacity again, $9\pi\approx28.27$ cubic metres. The function is strictly increasing, therefore invertible, and solving $y=\tfrac\pi3h^3$ for $h$ we obtain the level as a function of the volume:
$$H(y)=\sqrt[3]{\frac{3y}{\pi}},\qquad 0\le y\le28.27.$$

The level after $t$ hours is obtained by applying first $V$, which turns the time into a volume, and then $H$, which turns the volume into a level. This operation is called composition, and is written $(H\circ V)(t)=H(V(t))$:
$$h(t)=\sqrt[3]{\frac{3\cdot2.4\,t}{\pi}}\approx\sqrt[3]{2.29\,t}.$$
After 5 hours the level is about $\sqrt[3]{11.46}\approx2.25$ metres; after 2 hours about 1.66. Ilvari notes that in the first hours the level rises quickly and then slows down, because the cone widens upwards and each centimetre requires more water.

Composition requires a check of the inputs. The output of the first function must be an input allowed by the second: $H$ accepts volumes between zero and 28.27 cubic metres, and so $t$ must lie between zero and 11.78 hours. Beyond that time the formula for $h(t)$ would give levels greater than 3 metres, while in reality the cistern overflows.

The order of the functions matters. Benedetta proposes to the class $f(x)=x-3$ and $g(x)=\sqrt x$. In the composition $g\circ f$ the function $f$ acts first: $(g\circ f)(x)=\sqrt{x-3}$, defined for $x\ge3$. In the composition $f\circ g$ the root acts first: $(f\circ g)(x)=\sqrt x-3$, defined for $x\ge0$. For $x=3$ the first equals 0 and the second about $-1.27$; for $x=1$ the first is undefined and the second equals $-2$. The function closest to the input acts first.

## [tit] The energy of the pump {#energia}

The pump lifts the water by 40 metres, with an efficiency of 50%. To lift one cubic metre, that is a thousand kilograms, work equal to $mgh=1000\cdot{{g|2}}\cdot40$ joules is needed, and with the efficiency the electrical energy doubles. Converted into kilowatt-hours, each cubic metre costs about {{e|3}} kWh. With the planet’s gravity, greater than the Earth’s, the same pump consumes about a fifth more than on Earth.

The energy consumed as a function of time is another composition: first the time becomes a volume, then the volume becomes energy, $E(V(t))\approx{{et|3}}\,t$ kWh. To fill the cistern about {{ef|1}} kWh are needed.

## [tit] A tariff in pieces {#tariffa}

The third question concerns the price. The agreement provides that the village should pay for the energy in credits, the colony’s internal currency, with a tariff in two bands: 0.2 credits per kilowatt-hour for the first 50 kWh of each day, and 0.3 credits for the following kilowatt-hours. The daily cost is a piecewise function:
$$C(E)=\begin{cases}0.2\,E & 0\le E\le50,\\ 10+0.3\,(E-50) & E>50.\end{cases}$$
Each input uses a single formula: for 30 kWh the first piece gives 6 credits, for 80 kWh the second gives $10+9=19$ credits. The two pieces join at the point $(50;10)$, because the second piece starts from the cost of the first band: the graph is a broken line without jumps, with a steeper gradient after the join.

The function is strictly increasing, and therefore invertible. Ilvari wants to know how much energy the village can buy with 25 credits a day. The value exceeds 10, so we use the second piece: $10+0.3\,(E-50)=25$ gives $E=100$ kWh. The inverse is piecewise too, with the join at the point $(10;50)$.

Ginevra finally shows a different clause, that of maintenance: a technician of the colony is paid 3 credits for every hour of work begun. For 20 minutes 3 credits are paid, for exactly one hour 3, for one hour and one minute 6. The graph of this function is made of horizontal steps, with jumps at the whole hours: on each interval $(n-1;n]$ the function equals $3n$. Step functions describe tariffs, bands and roundings, and lack injectivity, because all the inputs of the same step have the same output. The words of the clause, “for every hour begun” or “in proportion to the time”, decide which formula to write.

## [tit] The tariff and its inverse on the graph {#grafico-tariffa}

Tobia draws the tariff and its inverse on the same plane, with the same unit on both axes. The two graphs are symmetric about the bisector: the join $(50;10)$ of the tariff becomes the join $(10;50)$ of the inverse. The gradients are swapped too. The first piece of the tariff rises by 0.2 credits for every kilowatt-hour, and the first piece of the inverse by 5 kilowatt-hours for every credit; the second piece goes from 0.3 to about 3.33. Reflecting a line of gradient $m$ in the bisector gives a line of gradient $1/m$, because swapping the coordinates also swaps the horizontal and vertical displacements.

## What remains {#bilancio}

A bijective function, injective and surjective, has an inverse that takes every output back to its input, and the graph of the inverse is symmetric about the bisector. Injectivity is read with horizontal lines, surjectivity depends on the codomain, and strictly monotonic functions are injective. Composition applies a function to the output of another; the domain of the composition includes only the inputs for which the output of the first is allowed by the second, and the order matters. Piecewise functions use different formulas on different intervals, and step functions describe tariffs for units begun. The graph of the inverse is the reflection of that of the function, and the gradients of the pieces are exchanged for their reciprocals. At the end of the meeting Ilvari asks for the graph of the tariff to be attached to the agreement.

## Check questions {#controllo}

::: esercizio [blocco] An inverse [avanzato]
Find the inverse of $f(x)=3x-6$ and check it in both directions.
>>> soluzione
From $y=3x-6$ we obtain $x=(y+6)/3$, so $f^{-1}(y)=(y+6)/3$. Check: $f^{-1}(f(x))=(3x-6+6)/3=x$ and $f(f^{-1}(y))=3\cdot\tfrac{y+6}3-6=y$.
:::

::: esercizio [blocco] The domain of a composition [avanzato]
With $f(x)=1/x$ and $g(x)=x-2$, write $g\circ f$ and $f\circ g$ with their respective domains.
>>> soluzione
$(g\circ f)(x)=\tfrac1x-2$, defined for $x\neq0$. $(f\circ g)(x)=\tfrac1{x-2}$, defined for $x\neq2$. The input 2 is allowed by the first and not by the second; the input 0 the other way round.
:::

::: esercizio [blocco] The inverted tariff [avanzato]
With the two-band tariff, how much energy does one buy with 8 credits? And with 40?
>>> soluzione
8 credits lie below the join, which is at 10: $0.2\,E=8$ gives $E=40$ kWh. 40 credits lie above it: $10+0.3\,(E-50)=40$ gives $E=150$ kWh.
:::
