---
id: m01
titolo: The tank of the central hall
sottotitolo: [sottotitolo] A field chapter in the symbiotic colony, where the level of a tank and the volume of the water become the input and output of a function, to learn domain, codomain and image, the natural domain of a formula, the graph with the vertical line test, zeros, sign and the intersections between two graphs
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: function, domain and codomain; image; natural domain; graph of a function; zeros and sign; intersections of graphs
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Dominio, codominio e immagine” and “Leggere un grafico”, with the sub-paragraph “Collegare tabella, formula e curva”; unit “Functions” of the guided path
c-k: 3.14159265*9
c-vmax: 3.14159265*9*4
---
## [tit] A table on the door {#tabella}

Under the central hall of {{colonia}} there is a cylindrical water tank, 4 metres high and with a radius of 3 metres. On the door of the pump room Ginevra Salimbeni, the engineer who looks after the colony’s systems, has hung a table: for each water level, read on a graduated staff, it gives the volume contained.

| level $h$ (m) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| volume $V$ (m³) | 0 | 28.3 | 56.5 | 84.8 | 113.1 |

Benedetta Marangoni brings the class here for the first lesson on functions. Tobia Ranuzzi remarks that the table stops at whole metres, while the staff also marks decimetres. Ginevra answers that the table is a summary: behind it there is a formula, valid for every level between zero and four metres. The volume of a cylinder is the area of the base times the height of the water, and so

$$V(h)=\pi\cdot3^2\cdot h\approx{{k|2}}\,h\ \text{m}^3.$$

With a level of 2.5 metres the tank contains about 70.7 cubic metres; with 3.8 metres about 107.4. The formula answers for every level, the table only for five.

## [tit] What a function is {#definizione}

Benedetta writes the definition on the board. A function $f\colon A\to B$ associates with each element of the set $A$, called the domain, exactly one element of the set $B$, called the codomain. The elements of the domain are the inputs, those that the function gives back the outputs. The decisive word is “exactly”: to each input there corresponds one and only one output.

For the tank, the domain is the interval $[0;4]$, because the water can stand at any level between the bottom and the rim, and the codomain can be taken equal to the set of the real numbers. To each level there corresponds a single volume, and the rule satisfies the definition.

The set of the outputs actually reached is called the image, and it can be smaller than the codomain. For the tank the image is $[0;{{vmax|1}}]$ cubic metres: no allowed level produces a negative volume or one greater than the capacity. The codomain of the real numbers contains many values never reached, and the definition allows this.

Tobia proposes an example with a finite set. With each living pod of the colony we associate the number of its inhabitants: two pods may have the same number of inhabitants, and the rule remains a function, because each pod has a single number. The opposite case is forbidden. The rule that associates with each pod “one of its inhabitants” would assign several outputs to the same input in every pod with more than one person, and would stop being a function.

Benedetta adds a numerical example. The function $f\colon\mathbb R\to\mathbb R$ with $f(x)=x^2$ has domain and codomain equal to $\mathbb R$, and image $[0;+\infty)$: squares are always greater than or equal to zero, and every number $y\ge0$ is obtained as the square of $\sqrt y$. The inputs 3 and $-3$ have the same output, 9, and this too is compatible with the definition.

## [tit] The formula and the domain {#dominio}

A formula on its own describes a function only when we know to which inputs to apply it. The same expression $\pi\cdot9\cdot h$ can be calculated for every real number, even for $h=-2$ or for $h=7$, but those values have lost their physical meaning: the level cannot be negative or exceed the rim. The domain of the problem, $[0;4]$, is narrower than the domain of the formula.

When a formula is not accompanied by an explicit domain, its natural domain is understood: the largest set of real numbers for which all the operations make sense. The most frequent conditions are two: the radicand of a square root must be greater than or equal to zero, and the denominator of a fraction must be different from zero.

Benedetta proposes an example:
$$g(x)=\sqrt{6-x}+\frac1{x+1}.$$
The root requires $6-x\ge0$, that is $x\le6$; the fraction requires $x\neq-1$. The two conditions must hold together, and the natural domain is their intersection, $(-\infty;-1)\cup(-1;6]$. The value $x=6$ is allowed, because the square root of zero is zero; the value $-1$ is excluded because of the denominator. Tobia checks with two numbers: $g(2)=\sqrt4+\tfrac13\approx2.33$ can be calculated without problems, while $g(7)$ would require the square root of $-1$.

If the same formula described a physical quantity as a function of time, measured in hours from an initial instant, the negative values of $x$ would lose their meaning, and the domain of the problem would become $[0;6]$. Benedetta insists on this order of work: first the conditions of algebra, then those of the problem, and only at the end the calculations. A value calculated outside the domain may look correct and describe an impossible situation.

## [tit] The graph and the vertical line test {#grafico}

The graph of a function is the set of the pairs $(x;f(x))$, drawn as points of the plane. For the tank it is a segment: it starts from the origin, rises with gradient ${{k|2}}$ and stops at the point $(4;{{vmax|1}})$. The segment is closed at both ends, because the levels 0 and 4 belong to the domain.

A simple test follows from the definition. Every vertical line meets the graph of a function at most once, because to an input there corresponds a single output. A complete circle fails the test: the vertical line through the centre meets it at two points, and with the corresponding input the curve associates two ordinates. The circle remains a geometric locus, described by an equation, and the test shows that it lacks the property that defines the graph of a function $y=f(x)$. Its upper half, on the other hand, passes the test, and describes the function $y=\sqrt{r^2-x^2}$ on the interval $[-r;r]$.

A horizontal line, on the contrary, may meet the graph several times. The meeting points are the inputs that produce the same output: the line $y=9$ meets the parabola $y=x^2$ at $x=-3$ and at $x=3$.

## [tit] Zeros, sign and intersections {#zeri}

Ginevra shows the register of the energy balance of a bioreactor: the difference between the energy produced and that consumed by the pumps, in kilowatts, as a function of the internal temperature $x$ expressed in degrees above a reference value. In the working range the balance follows the formula
$$b(x)=-x^2+2x+8=-(x-4)(x+2).$$

The zeros of a function are the inputs for which the output is zero: on the graph, the intersections with the $x$ axis. Here the product vanishes when a factor vanishes, for $x=-2$ and for $x=4$. The sign says where the graph lies above or below the axis: between $-2$ and 4 the two factors $x-4$ and $x+2$ have opposite signs, their product is negative and, with the minus sign in front, the balance is positive. Outside that interval the balance becomes negative, and the bioreactor consumes more than it produces. The intersection with the $y$ axis exists because 0 belongs to the domain, and it is $(0;8)$.

Completing the square we obtain $b(x)=9-(x-1)^2$. The square is always greater than or equal to zero, so $b(x)\le9$, with equality only for $x=1$: the maximum balance is 9 kilowatts, at one degree above the reference. On all the real numbers the image would be $(-\infty;9]$, because every value $y\le9$ is obtained with $x=1+\sqrt{9-y}$. Ginevra sets the thermostat of the bioreactor close to that value.

The intersections between two graphs solve the equation $f(x)=g(x)$ on the common domain. Two smaller tanks of the colony work as a pair: during the night the first fills up, and its level grows according to $h_1(t)=1+0.25\,t$ metres, while the second empties according to $h_2(t)=3-0.15\,t$, with $t$ in hours between 0 and 10. The levels are equal when $1+0.25\,t=3-0.15\,t$, that is $0.4\,t=2$ and $t=5$: after five hours both tanks read 2.25 metres. On the graph the two segments cross at the point $(5;2.25)$, and before that point the second tank is the fuller.

## [tit] The level during a day {#giornata}

Ginevra also shows the graph that the tank’s sensor traces every day: the level as a function of the time on the colony’s clock, from 0 to 15. The graph starts from 3.6 metres, falls during the hours of consumption to a minimum of 1.8 metres around hour 9, and rises again when the night pumps bring the water back, up to 3.5 metres at the end of the day.

Tobia reads the graph with the words of the lesson. The domain is the interval of the hours, $[0;15]$; the image is the interval of the levels reached, $[1.8;3.6]$. The function has no zeros, because the tank never empties. The alarm level, 2 metres, is a horizontal line: the graph crosses it twice, around hour 7.5 on the way down and around hour 11 on the way up, and between those two instants the level stays below the alarm. Ginevra confirms that in those hours the system reduces the water for the greenhouses. The answers read on the graph are approximate, but they are enough to organise the day’s work.

## [tit] Table, formula and curve {#tre}

Benedetta sums up the three descriptions of a function. The table lists some pairs, and is useful for reading values and for checking calculations. The formula describes all the inputs of the domain, often infinitely many, and makes it possible to prove properties: the maximum balance of 9 kilowatts follows from the square, and holds for every temperature. The graph brings the information together in an overall view, but a drawing on a limited window suggests properties without proving them: a stretch that seems to reach a point may represent an excluded value, and a curve that seems always to grow may change its behaviour outside the window.

Tobia checks the table of the tank with the formula: $28.27\cdot3\approx84.8$, and the row is correct. Then he asks Ginevra to add the domain on the door too, written above the table.

## What remains {#bilancio}

A function associates with each input of the domain a single output in the codomain; the image collects the outputs reached. The natural domain of a formula is found by imposing together the conditions of all the operations, and a concrete problem may narrow it further. The graph is the set of the pairs, and every vertical line meets it at most once. The zeros are the intersections with the $x$ axis, the sign says where the graph lies above or below, and the intersections between two graphs solve an equation. A graph traced by a sensor is read with the same words: domain, image, zeros and intersections with a reference line. On the door of the pump room the table now has one more line: “domain: level between 0 and 4 metres”.

## Check questions {#controllo}

::: esercizio [blocco] Domain, image, values [base]
For the tank, which level corresponds to a volume of 50 cubic metres? Is there a level that gives 120 cubic metres?
>>> soluzione
From ${{k|2}}\,h=50$ we obtain $h\approx1.77$ metres. A volume of 120 cubic metres exceeds the capacity, about {{vmax|1}} cubic metres: the value lies in the codomain but outside the image.
:::

::: esercizio [blocco] A natural domain [base]
Find the natural domain of $f(x)=\sqrt{x+3}-\dfrac2{x-5}$.
>>> soluzione
The root requires $x\ge-3$, the fraction $x\neq5$: the domain is $[-3;5)\cup(5;+\infty)$.
:::

::: esercizio [blocco] Zeros and sign [base]
Find the zeros, the sign and the minimum value of $f(x)=x^2-6x+5$.
>>> soluzione
$f(x)=(x-1)(x-5)$: zeros 1 and 5, negative between the zeros and positive outside. Completing the square, $f(x)=(x-3)^2-4$: the minimum is $-4$, reached at $x=3$.
:::
