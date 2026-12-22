---
id: m02
titolo: Blocks of ice at the Fodina Dune
sottotitolo: [sottotitolo] Field chapter in a water-ice mine, where the shape of the blocks cut and the number of miners per shift lead to the study of the sign of a product, to the sign table, to double zeros and to quadratic inequalities read with the discriminant and with the parabola
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:miniera
concetti: sign of a product; sign table; simple zeros and double zeros; quadratic inequalities; sign of the quadratic and discriminant; geometric constraints; discrete quantities and integer solutions
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Sign of a product”, “Quadratics: factors, vertex and discriminant” and “Geometric constraints and discrete quantities”
c-p10: 10*gRel
---
## [tit] The ice mine {#miniera}

In the Fodina Dune eight people extract water ice, the most precious resource of {{colonia}}: melted, it gives water for drinking and irrigation, and split with electricity it gives the oxygen of the modules. A rover carries the blocks to the colony, one kilometre away. With a gravity {{gRel|2}} times the Earth’s, ten tonnes of ice weigh as much as {{p10|1}} tonnes on Earth, and the arms of the cranes are sized for that weight.

Fiammetta Folengo, the mine’s engineer, welcomes Galeazzo Malaspina for a work placement. On the first day she shows him the wire saw that cuts the blocks from the wall: a diamond wire stretched on a frame, which follows a rectangular outline. The length of the wire fixes the perimeter of the face of the block, 2 metres; the transport regulations require the face to have an area of at least 0.21 square metres, because smaller blocks break up in the load. Galeazzo has to find which widths of the block are allowed.

## [tit] From the question to the trinomial {#trinomio}

If one side of the face measures $x$ metres, the other measures $1-x$, and the sides must be positive: $0<x<1$. The condition on the area is
$$x(1-x)\ge0.21.$$
Bringing everything to the left and changing sign, that is multiplying by $-1$ and reversing the direction, we obtain
$$x^2-x+0.21\le0.$$
The trinomial factorises: its roots are 0.3 and 0.7, because their sum is 1 and their product 0.21. So the inequality is $(x-0.3)(x-0.7)\le0$, and we have to understand where a product of two factors is negative or zero.

Galeazzo asks why the sign was changed. Sveva explains to him that the step is optional and convenient, because with a positive coefficient of $x^2$ the parabola opens upwards, and the rule of signs is easier to remember even months later. The important thing is not to forget the reversal of the direction, because multiplying both sides by $-1$ reflects all the values about zero, and a $\ge$ becomes a $\le$.

::: figura calcolo-math-c05
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,219.03,552,219.03],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[77.58,284,77.58,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,253.03],"s":"x (m)","c":"ax","size":13,"a":"end"},{"t":"text","p":[86.58,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[205.47,219.03,205.47,224.03],"c":"ax"},{"t":"text","p":[205.47,238.03],"s":"0.3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[376,219.03,376,224.03],"c":"ax"},{"t":"text","p":[376,238.03],"s":"0.7","c":"muted","size":12,"a":"middle"},{"t":"line","p":[503.89,219.03,503.89,224.03],"c":"ax"},{"t":"text","p":[503.89,238.03],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[72.58,137.74,77.58,137.74],"c":"ax"},{"t":"text","p":[68.58,141.74],"s":"0.1","c":"muted","size":12,"a":"end"},{"t":"line","p":[72.58,56.45,77.58,56.45],"c":"ax"},{"t":"text","p":[68.58,60.45],"s":"0.2","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[77.58,48.32],[82.32,57.25],[87.05,65.99],[91.79,74.52],[96.53,82.85],[101.26,90.97],[106,98.9],[110.74,106.63],[115.47,114.16],[120.21,121.48],[124.95,128.61],[129.68,135.53],[134.42,142.26],[139.16,148.78],[143.89,155.1],[148.63,161.23],[153.37,167.15],[158.11,172.87],[162.84,178.39],[167.58,183.71],[172.32,188.82],[177.05,193.74],[181.79,198.46],[186.53,202.97],[191.26,207.29],[196,211.41],[200.74,215.32],[205.47,219.03],[210.21,222.54],[214.95,225.86],[219.68,228.97],[224.42,231.88],[229.16,234.59],[233.89,237.1],[238.63,239.41],[243.37,241.51],[248.11,243.42],[252.84,245.13],[257.58,246.63],[262.32,247.94],[267.05,249.04],[271.79,249.94],[276.53,250.65],[281.26,251.15],[286,251.45],[290.74,251.55],[295.47,251.45],[300.21,251.15],[304.95,250.65],[309.68,249.94],[314.42,249.04],[319.16,247.94],[323.89,246.63],[328.63,245.13],[333.37,243.42],[338.11,241.51],[342.84,239.41],[347.58,237.1],[352.32,234.59],[357.05,231.88],[361.79,228.97],[366.53,225.86],[371.26,222.54],[376,219.03],[380.74,215.32],[385.47,211.41],[390.21,207.29],[394.95,202.97],[399.68,198.46],[404.42,193.74],[409.16,188.82],[413.89,183.71],[418.63,178.39],[423.37,172.87],[428.11,167.15],[432.84,161.23],[437.58,155.1],[442.32,148.78],[447.05,142.26],[451.79,135.53],[456.53,128.61],[461.26,121.48],[466,114.16],[470.74,106.63],[475.47,98.9],[480.21,90.97],[484.95,82.85],[489.68,74.52],[494.42,65.99],[499.16,57.25],[503.89,48.32]],"c":"force2","w":2.4},{"t":"line","p":[205.47,219.03,376,219.03],"c":"force3","w":5},{"t":"circle","p":[205.47,219.03,6],"c":"force3"},{"t":"circle","p":[376,219.03,6],"c":"force3"},{"t":"text","p":[128.74,190.58],"s":"+","c":"force","size":20,"a":"middle"},{"t":"text","p":[452.74,190.58],"s":"+","c":"force","size":20,"a":"middle"},{"t":"text","p":[290.74,241.79],"s":"−","c":"force3","size":22,"a":"middle"}]}
---
The trinomial $x^2-x+0.21$ over the interval of the possible sides. It is negative or zero between the roots 0.3 and 0.7, end points included: these are the sides that give a face of at least 0.21 square metres.
:::

## [tit] The sign of a product {#prodotto}

A product of numbers different from zero is positive when it contains an even number of negative factors, negative when it contains an odd number of them. If at least one factor is zero, the product is zero. A factor of the first degree such as $x-a$ changes sign exactly at $a$: negative on the left, positive on the right. Dividing the line into the stretches separated by the zeros of the factors, on each stretch every factor has a constant sign, and the sign of the product is reconstructed without trying all the numbers.

Galeazzo fills in the sign table for $(x-0.3)(x-0.7)$:

| $x$ | $x<0.3$ | $0.3$ | $0.3<x<0.7$ | $0.7$ | $x>0.7$ |
|---|---|---|---|---|---|
| $x-0.3$ | − | 0 | + | + | + |
| $x-0.7$ | − | − | − | 0 | + |
| product | + | 0 | − | 0 | + |

The product is negative between the two roots and zero at the roots, and the requirement $\le0$ includes both: the solution set is $[0.3;0.7]$. The interval lies inside the geometric constraint $0<x<1$, so all of it is kept. The width of the block must be between 30 and 70 centimetres; with 50 centimetres, the square block, the area is greatest, 0.25 square metres.

A test number for each stretch confirms the signs: with $x=0$ the product is 0.21, positive; with $x=0.5$ it is $-0.04$, negative; with $x=1$ it is 0.21 again. Sveva Chiaramonti, the teacher, recommends remembering the general reason, however: test numbers check the result, while the constant sign of the factors on each stretch explains it.

## [tit] Three factors {#tre}

The sign table works with any number of factors. Fiammetta sets Galeazzo an exercise that comes from an old calculation of the mine: for which values do we have $(x+3)(x-1)(x-4)\ge0$? The zeros in order are $-3$, 1 and 4, and they divide the line into four stretches. Before $-3$ all three factors are negative, an odd number, and the product is negative. Between $-3$ and 1 the first factor is positive and the other two negative: two negatives, positive product. Between 1 and 4 only the last factor is still negative, and the product is negative. Beyond 4 they are all positive. With the zeros included, the solution set is $[-3;1]\cup[4;+\infty)$. Galeazzo notices that, with three simple zeros, the signs alternate at each zero, and that the sign of the last stretch is that of the product of the coefficients of $x$, here positive.

## [tit] The trinomial and the parabola {#parabola}

For a quadratic trinomial the sign table has a shortcut. With $a\neq0$ and two distinct real roots $r_1<r_2$, the trinomial is written $a(x-r_1)(x-r_2)$: it has the sign of $a$ outside the interval of the roots and the opposite sign between the roots. The graph of $y=ax^2+bx+c$ is a parabola that cuts the horizontal axis at the two roots: if $a>0$ it opens upwards, and lies below the axis only between the roots.

The discriminant $\Delta=b^2-4ac$ says which of the three cases occurs. With $\Delta>0$ there are two roots and the rule just seen holds. With $\Delta=0$ there is a double root $r$, the trinomial is $a(x-r)^2$, and it has the sign of $a$ everywhere except at $r$, where it is zero: the parabola touches the axis at one point. With $\Delta<0$ the trinomial is never zero and always has the sign of $a$. Completing the square we see this at once: $x^2+2x+5=(x+1)^2+4$, the sum of a square and a positive number, is positive for every $x$. So $x^2+2x+5>0$ is true for all the reals, and $x^2+2x+5\le0$ is never true.

## [tit] How many miners per shift {#turno}

The second problem concerns the organisation. Fiammetta has recorded that the output of a shift, with $n$ miners in the tunnel, is about $n(14-n)$ tonnes of ice. With few miners the output grows almost in proportion; with too many, in the narrow tunnel, the workers get in each other’s way, wait for the crane and the output falls. The contract with the colony requires at least 40 tonnes per shift. Galeazzo writes
$$n(14-n)\ge40,\qquad\text{that is}\qquad n^2-14n+40\le0.$$
The trinomial has roots 4 and 10, because $4+10=14$ and $4\cdot10=40$, and a positive coefficient $a=1$: it is negative or zero between the roots. The solution set among the reals is $[4;10]$. The domain of the problem is made of integers, and the answer is $n\in\{4,5,6,7,8,9,10\}$. The mine has eight workers, so it can cover one shift with all of them or divide them into two shifts of four, at the lower limit. The model also indicates the most productive number, 7, where the parabola reaches its maximum, 49 tonnes.

Fiammetta adds a practical remark: the model $n(14-n)$ holds only for the present tunnel. When the mine opens a second tunnel, the miners will be able to split between two faces, and the parabola will change. A model serves to decide today, and has to be remade when the conditions from which it was born change.

## [tit] The vertex and a second road {#vertice}

Sveva shows another road for the inequality of the shifts, which goes through completing the square. The output is rewritten as
$$n(14-n)=49-(n-7)^2,$$
as can be checked by expanding: $49-n^2+14n-49=14n-n^2$. This form reveals the maximum at once: the square is positive or zero, so the output never exceeds 49 tonnes, and reaches them only for $n=7$, the vertex of the parabola. The condition $49-(n-7)^2\ge40$ becomes $(n-7)^2\le9$, and a square is at most 9 when its base lies between $-3$ and 3: $|n-7|\le3$, that is $4\le n\le10$. The result coincides with that of the sign table, and the new form adds an interpretation: the numbers of miners allowed are those at most three units away from the best number.

Completing the square therefore shows in one stroke the vertex, the maximum and the interval symmetric about the vertex. This is why the course book uses it to explain the pattern of signs of every trinomial.

## [tit] Double zeros {#doppi}

Sveva adds a case that the table has to treat with care. In the inequality
$$(x-2)^2(x+1)\le0$$
the factor $(x-2)^2$ is a square: positive to the left and to the right of 2, zero at 2. Its sign does not change as it crosses the zero, and this is why the zero is called double. The product is negative for $x<-1$, where the factor $x+1$ is negative; it is zero at $-1$ and at 2; it is positive at the other points. The solution set is $(-\infty;-1]\cup\{2\}$: a half-line and an isolated point. The point 2 enters the solution because the requirement includes equality; with a strict requirement, $<0$, it would stay out, and the solution would be only $(-\infty;-1)$.

Galeazzo remarks that a mechanical rule, “the signs alternate from one stretch to the next”, would go wrong precisely here. The signs alternate in crossing a simple zero and stay the same in crossing a double zero. More generally, what counts is whether the exponent with which the factor appears is even or odd.

## What remains {#bilancio}

The sign of a product is reconstructed from the sign of its factors, stretch by stretch, with a table. A quadratic trinomial has the sign of $a$ outside the roots and the opposite one between the roots; the discriminant decides whether there are roots, and whether they are distinct or coincident. The parabola makes the answer visible. Double zeros do not change the sign and may enter the solution as isolated points. The domain of the problem, finally, cuts the solution set with the geometric constraints and with the requirement of integers. At the end of the day the wire saw works with a frame set at 50 centimetres, and the evening shift, for the first time, has exactly seven miners.

## Check questions {#controllo}

::: esercizio A sign table [medio]
Solve $(x-2)(x+1)>0$ with the sign table.
>>> soluzione
The zeros in order are $-1$ and 2. The product is positive for $x<-1$, negative between $-1$ and 2, positive for $x>2$. The strict requirement excludes the zeros: the set is $(-\infty;-1)\cup(2;+\infty)$.
:::

::: esercizio [blocco] A trinomial without roots [medio]
For which $x$ do we have $x^2-4x+7<0$? Answer with the discriminant and by completing the square.
>>> soluzione
$\Delta=16-28=-12<0$ and $a=1>0$: the trinomial is always positive, so the inequality has no solutions. Completing the square, $x^2-4x+7=(x-2)^2+3\ge3$, positive for every $x$.
:::

::: esercizio The double zero [medio]
Solve $(x-1)^2(x+2)\le0$, and then $(x-1)^2(x+2)<0$.
>>> soluzione
The factor $(x-1)^2$ is positive except at 1, where it is zero; the sign of the product is that of $x+2$, apart from the zero at 1. For $\le0$: $(-\infty;-2]\cup\{1\}$. For $<0$ the two zeros are excluded: $(-\infty;-2)$.
:::
