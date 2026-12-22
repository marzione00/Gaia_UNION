---
id: m05
titolo: The pool of the Zada terraces
sottotitolo: A travertine pool in the shape of a spherical cap, emptied in measured amounts, confirms a third-degree model for the volume as a function of depth; the question of when the pool is half full leads to an equation without rational roots, with three real roots of which only one makes sense
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:travertino
concetti: zeros of a polynomial; rational root test; Descartes' rule of signs; Ruffini's rule; qualitative graph of a polynomial
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraph “Rational roots and quadratic factors”, with the subsection “A criterion to be used within its limits”, and worked exercise A.04; for the volume of the spherical cap, the chapter “Elementary geometry”; the measurements of the pool are invented
---
## A pool to be measured {#vasca}

The Scalae Zada are seven stepped travertine pools, one below the other along the slope. The water that rises from the subsurface, loaded with carbon dioxide, has dissolved limestone on its way, and gives it back when it loses the gas, depositing it above all on the rims. Tiberio Sangalli wants to use the highest pool as a reserve tank for the outpost, and asks the class of {{colonia}} how much water it holds and how the volume depends on the level. Graziella Ingrassia arrives with a calibrated hand pump, which lifts exactly half a cubic metre every hundred strokes, and with a graduated rod.

## First step: the shape {#forma}

The bottom of the pool is smooth and curved, and the class tries to describe it as a spherical cap, a slice of a sphere cut by a plane. The edge of the water, when the pool is full, is a circle 4.47 m in diameter, and the depth at the centre is 1.00 m. Ilde Vaccari remembers the method of the chord and the sagitta: with the radius of the circle $a$ and the depth $H$, the radius of the sphere is
$$R=\frac{a^2+H^2}{2H}=\frac{2.235^2+1}{2}\approx\frac{5.00+1}{2}=3.0\ \text{m}.$$
For a cap of height $h$ on a sphere of radius $R$, geometry gives the volume, which is assumed here:
$$V(h)=\frac{\pi h^2\,(3R-h)}{3}=\frac{\pi h^2\,(9-h)}{3}.$$
It is a third-degree polynomial in the depth $h$, valid for $0\le h\le1$, that is, as long as the level stays inside the pool. With the pool full $V(1)=\tfrac{8\pi}3\approx8.38$ m³.

## Second step: the test with the pump {#pompa}

A model must be checked. The class empties the pool in stages of 2.0 m³, four hundred strokes of the pump each, and after every stage measures the depth at the centre. For comparison, Ilde calculates the predicted depth by solving $V(h)=$ remaining volume, with some trials and Ruffini’s rule for evaluating the polynomial.

| Volume removed (m³) | 0 | 2.0 | 4.0 | 6.0 | 8.0 |
|---|---|---|---|---|---|
| Volume remaining (m³) | 8.38 | 6.38 | 4.38 | 2.38 | 0.38 |
| Measured depth (m) | 1.00 | 0.87 | 0.71 | 0.52 | 0.20 |
| Predicted depth (m) | 1.00 | 0.87 | 0.71 | 0.52 | 0.20 |

Measurements and predictions agree to the centimetre. Tiberio asks why the first two cubic metres lower the level by only 13 cm and the last two by more than 30. Graziella answers with the shape: at the top the pool is wide, and a cubic metre forms a thin layer there; at the bottom it is narrow, and the same volume takes up a thick layer.

## Third step: when the pool is half full {#meta}

Tiberio wants a mark on the rod that indicates half the volume. Half of $\tfrac{8\pi}3$ is $\tfrac{4\pi}3$, and the equation is
$$\frac{\pi h^2(9-h)}3=\frac{4\pi}3,\qquad h^3-9h^2+4=0.$$
Ilde applies the rational root criterion: leading coefficient 1, constant term 4, candidates $\pm1$, $\pm2$, $\pm4$. With Ruffini: $P(1)=-4$, $P(-1)=-6$, $P(2)=-24$, $P(-2)=-40$, $P(4)=-76$, $P(-4)=-204$. No candidate makes the polynomial zero: the roots, if there are any, are irrational.

Descartes’ rule helps to count them. The coefficients different from zero, 1, $-9$ and 4, have signs $+$, $-$, $+$: two changes, so two positive roots or none. For $P(-h)=-h^3-9h^2+4$ the signs are $-$, $-$, $+$: one change, so exactly one negative root.

The values decide. $P(0)=4$ and $P(1)=-4$: the sign changes between 0 and 1, and there is a root there. $P(8)=-60$ and $P(9)=4$: another root between 8 and 9. The positive roots are two, and with the negative one, between $-1$ and $-\tfrac12$, they are three: a third-degree polynomial cannot have more.

## Fourth step: choosing the right root {#scelta}

Of the three roots only one makes sense. The negative root is an impossible depth. The root between 8 and 9 exceeds the diameter of the sphere, 6 m, and the formula of the cap is valid only for $0\le h\le2R$; for the pool it is in fact valid only up to 1 m. There remains the root between 0 and 1, which Ilde narrows down by halving the interval: $P(0.5)=1.875$, positive, so the root lies between 0.5 and 1; $P(0.75)\approx-0.64$, between 0.5 and 0.75; $P(0.625)\approx0.73$, between 0.625 and 0.75; $P(0.7)\approx-0.07$ and $P(0.69)\approx0.04$. The root is about 0.69 m.

The pool is half full when the water at the centre is 69 cm deep, much more than half the maximum depth. The reason is the same as before: the upper half of the volume lies in a wide, thin layer.

## The zeros of the model {#zeri}

Graziella asks the class to read the polynomial of the volume with the tools of the lesson on the harbour floor. Written in factors, $V(h)=\tfrac\pi3\,h^2\,(9-h)$ has a double zero at $h=0$ and a simple zero at $h=9$. The double zero has a physical meaning: near the bottom the volume grows as the square of the depth, because the first film of water forms a thin disc whose radius grows with the square root of the depth, and the graph of the volume starts tangent to the axis. The zero at $h=9$, instead, belongs only to the polynomial: it corresponds to a cap taller than the whole sphere, which has no meaning. The leading term, $-\tfrac\pi3h^3$, is negative, and makes the polynomial go down for large $h$; this too concerns the formula alone, because the real volume never decreases when the depth grows. The model describes the pool between 0 and 1 m, and only there should its properties be read as properties of the water.

## A larger pool, with the same shape {#simile}

Further down along the slope there is a pool with the same shape and with all the lengths multiplied by 1.5: the rim is about 6.7 m wide and the depth at the centre is 1.5 m. For two similar solids the volumes are in the ratio $1.5^3\approx3.4$, and the large pool holds about $3.4\cdot8.38\approx28$ m³. The half mark, by similarity, moves in the same ratio as the lengths: $1.5\cdot0.69\approx1.04$ m. Ilde checks with the equation of the large pool, which has $R=4.5$ m, and finds the same value: similarity saves us from solving a second third-degree equation.

## A check with the bucket {#secchio}

Before leaving the terraces, Ilde proposes one last check, independent of the pump. She fills a calibrated ten-litre bucket with the water of the full pool, twenty times, and measures by how much the level has gone down: 3.0 cm. The model predicts that, starting from the full pool, removing 0.2 m³ lowers the level by about $0.2/(\pi\cdot5.0)\approx0.013$ m, because near the rim the surface of the water is a disc of about 15.7 m² and the volume removed is almost a cylindrical layer. The gap between 1.3 cm predicted and 3.0 cm measured is too large, and the class discovers the reason: during the test the spring was closed, while the pool was losing water from a crack in the rim. The check, instead of contradicting the model, had revealed a leak.

## What remains {#bilancio}

A model of volume for a cap-shaped pool is a third-degree polynomial in the depth, and must be checked with independent measurements. A third-degree equation may have no rational roots; the criterion reveals it, and Descartes’ rule, with some values, says how many real roots there are and where they lie. Among the roots of an equation, the problem chooses those that belong to the domain in which the model is valid. On the rod of the pool Tiberio carves a mark at 69 cm, and next to it the word “half”.

## Check questions {#controllo}

::: esercizio The volume at half depth [medio]
How much water does the pool hold when the depth at the centre is 0.5 m? What fraction of the full volume is it?
>>> soluzione
$V(0.5)=\tfrac{\pi\cdot0.25\cdot8.5}{3}\approx2.23$ m³, about 27% of 8.38 m³.
:::

::: esercizio A quarter of the volume [medio]
Write the equation for the depth at which the pool holds a quarter of the full volume, and indicate between which tenths of a metre the useful root lies.
>>> soluzione
$\pi h^2(9-h)/3=2\pi/3$, that is, $h^3-9h^2+2=0$. $P(0.4)=0.064-1.44+2>0$, $P(0.5)=0.125-2.25+2<0$: the root lies between 0.4 and 0.5 m.
:::

::: esercizio The radius of the sphere [medio]
Another pool has a rim 6.0 m wide and a depth at the centre of 0.9 m. Calculate the radius of the sphere and the volume with the pool full.
>>> soluzione
$a=3.0$, $R=\tfrac{9+0.81}{1.8}\approx5.45$ m. $V=\tfrac{\pi\cdot0.81\cdot(16.35-0.9)}{3}\approx13.1$ m³.
:::

::: esercizio The polynomial of the volume [medio]
Write the zeros of $V(h)=\tfrac\pi3h^2(9-h)$ with their multiplicities and indicate which has a meaning for the pool.
>>> soluzione
Double zero at 0, simple zero at 9. The double zero corresponds to the empty pool, with the volume growing as $h^2$; the zero at 9 falls outside the domain $0\le h\le1$ and concerns only the formula.
:::
