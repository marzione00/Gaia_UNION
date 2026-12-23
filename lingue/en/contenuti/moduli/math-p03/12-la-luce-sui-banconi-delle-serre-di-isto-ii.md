---
id: m12
titolo: The light on the benches of the Domus vitreae Isto II
sottotitolo: Data on the lighting of a growing bench; nine measurements interpolated by a polynomial that becomes negative towards the edges, nodes chosen as projections of equally spaced angles, the Chebyshev polynomials that produce them, and the comparison with the physical law of the lamp
tipo: dati
livello: applica
minuti: 45
luogo: sito:serre
concetti: Lagrange interpolation; Chebyshev polynomials; polar form and product as rotation; nth roots and roots of unity
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Polinomi nascosti negli angoli multipli”, “Dai valori di un polinomio ai suoi coefficienti” and “Dati finiti e famiglie indistinguibili sui campioni”; law of the illuminance produced by a point source on a horizontal plane, proportional to the cube of the cosine of the angle of incidence divided by the square of the height; the measurements are calculated from this law and rounded
---
## Lamps above the benches {#lampade}

In the Domus vitreae Isto II eight growers produce food for the colony {{colonia}}. The star, yellow-white and very luminous, is however so far away that a little more than two fifths of the energy the Earth receives from the Sun reaches the planet, and lamps with red and blue light supply the light that is missing. A year of the planet lasts {{year|0}} Earth days, and the greenhouses follow seasons all their own. The growers want to know how much light arrives at each point of a bench 2 m wide, under a lamp hung 40 cm above its centre, so as to place the seedlings that need more of it nearer the centre. They have measured the illuminance at nine equally spaced points, and Smeralda Ricciotti brings the data to class. The positions $x$ are in metres from the centre, from $-1$ to $1$, and the values are in proportion to the illuminance at the centre; the profile is symmetrical, and the table gives the right half.

| position $x$ (m) | 0 | 0.25 | 0.50 | 0.75 | 1.00 |
|---|---|---|---|---|---|
| relative illuminance | 1.000 | 0.610 | 0.244 | 0.104 | 0.051 |

## A polynomial for nine points {#interpolazione}

Dalila Giacomazzi proposes using Lagrange interpolation: through nine points with distinct x-coordinates there passes only one polynomial of degree at most 8, and from that polynomial the illuminance could be read everywhere. Smeralda lets her do it with the school’s computer. At the points measured the polynomial reproduces the data, as it must. Between one point and the next, near the centre, it behaves well: at $x=0.1$ it gives 0.924. Towards the edges, however, it oscillates: at $x=0.6$ it gives 0.241, and at $x=0.9$ it gives $-0.315$, a negative illuminance, which makes no sense. The largest deviation, about 0.40, falls around $x=\pm0.92$, between the last two measurements.

Dalila asks whether more measurements would solve the problem. Smeralda has her repeat the calculation with thirteen equally spaced points: the maximum deviation rises to about 0.60, again near the edges. Adding equally spaced points makes the oscillations at the ends of the interval worse. The phenomenon has been known for more than a century: with equally spaced nodes, the polynomial interpolating bell-shaped functions may move further and further away from the function near the edges, even when the nodes increase.

## Equally spaced angles, crowded nodes {#chebyshev}

Smeralda proposes choosing the points of measurement differently. On a semicircle of radius 1 we take nine equally spaced directions, at the angles 10°, 30°, 50° and so on up to 170°, and project them on the diameter: the nodes are $x_j=\cos\theta_j$. The projections crowd towards the ends, because near 0° and 180° the cosine changes slowly. For the right half of the bench the nodes are 0, 0.342, 0.643, 0.866 and 0.985.

The growers repeat the measurements at these points:

| position $x$ (m) | 0 | 0.342 | 0.643 | 0.866 | 0.985 |
|---|---|---|---|---|---|
| relative illuminance | 1.000 | 0.439 | 0.147 | 0.074 | 0.053 |

The new polynomial of degree 8 gives 0.148 at $x=0.6$, where the true value is 0.171, and 0.044 at $x=0.9$, where the true value is 0.067. The maximum deviation over the whole bench falls to about 0.05, eight times less than before. With thirteen nodes chosen in the same way it falls to about 0.013. With this choice, adding nodes improves the approximation.

## Measurements have an uncertainty {#incertezza}

A grower recalls that the greenhouse light meter has an uncertainty of about half a hundredth on the relative value. Smeralda asks what happens to the interpolating polynomial when every measurement is shifted by such a small quantity. The polynomial still passes through all the points, error included, and between one node and the next it may amplify it. Dalila tries on the computer the worst case, with errors of half a hundredth of alternating sign on all the measurements. With the nine equally spaced nodes the polynomial may shift by up to about five hundredths near the edges, ten times the error of the measurements; with the nine Chebyshev nodes the shift stays below one and a quarter hundredths. The amplification factor is about 11 against 2.4 with nine nodes, about 89 against 2.6 with thirteen, about 930 against 2.8 with seventeen. Smeralda explains that with equally spaced nodes this factor grows exponentially with the number of nodes, while with Chebyshev nodes it grows only logarithmically, that is extremely slowly. The choice of the nodes therefore protects against errors of measurement too.

## Where those nodes come from {#polinomi}

Dalila asks why precisely those angles. Smeralda answers with de Moivre’s formula, which links the power of a complex number of modulus 1 to the multiple of its angle. From it, or from the addition formulas, it follows that
$$\cos\bigl((n+1)\theta\bigr)+\cos\bigl((n-1)\theta\bigr)=2\cos\theta\,\cos(n\theta).$$
Setting $T_0(x)=1$, $T_1(x)=x$ and $T_{n+1}(x)=2x\,T_n(x)-T_{n-1}(x)$, we prove by induction that $T_n(\cos\theta)=\cos(n\theta)$. The first polynomials are $T_2=2x^2-1$, $T_3=4x^3-3x$, $T_4=8x^4-8x^2+1$: they are called Chebyshev polynomials. On $[-1,1]$ every $x$ is the cosine of an angle, so $|T_n(x)|\le1$, and the zeros of $T_n$ are the cosines of the angles $(2j-1)\pi/(2n)$, with $j$ from 1 to $n$. For $n=9$ they are precisely the angles 10°, 30°, …, 170°: the nodes chosen by Smeralda are the zeros of $T_9$.

Dalila checks a small case by two roads. The zeros of $T_3=4x^3-3x$ are found by factorising, $x(4x^2-3)=0$, and are $0$ and $\pm\sqrt3/2$. With the angles, $\cos3\theta=0$ for $\theta=30^\circ, 90^\circ, 150^\circ$, whose cosines are the same three numbers. Factorisation separates the factors, the circle lays out all the solutions at a glance.

## The right model beats the best nodes {#modello}

A grower observes that the lamp is almost a point source, and that physics already says how the illuminance varies on a horizontal plane. A point source at height $h$ lights the point at distance $x$ from the vertical in proportion to $\cos^3\alpha/h^2$, where $\alpha$ is the angle between the ray and the vertical: a factor $\cos^2\alpha$ comes from the increase in distance, a factor $\cos\alpha$ from the inclination of the rays to the plane. With respect to the centre,
$$\frac{E(x)}{E(0)}=\Bigl(1+\frac{x^2}{h^2}\Bigr)^{-3/2}.$$
With $h=0.40$ m the formula reproduces all the measurements in the table, which had in fact been calculated with it and rounded. Dalila concludes that the nine measurements left the choice of the curve open. A polynomial of degree 8, one of degree 12 and the law of the lamp all pass through the same points and differ elsewhere. The physical law adds a piece of information that the data alone do not contain, and with a single measurement, the one at the centre, it fixes the whole curve, provided that the lamp really is a point source and the height is known.

## What remains {#bilancio}

Interpolating with a polynomial of high degree on equally spaced nodes can produce growing oscillations near the edges, and adding equally spaced nodes can make them worse. The nodes obtained by projecting equally spaced angles, the zeros of the Chebyshev polynomials, crowd towards the ends and control the error much better. The Chebyshev polynomials come from de Moivre’s formula, with $T_n(\cos\theta)=\cos(n\theta)$. When there is a law that describes the phenomenon, it is best to use it: the data fix the parameters, and the model decides the behaviour between one point and the next.

## Check questions {#controllo}

::: esercizio The fourth polynomial [base]
Work out $T_4$ from the recurrence and check that $T_4(\cos60^\circ)=\cos240^\circ$.
>>> soluzione
$T_4=2x\,T_3-T_2=2x(4x^3-3x)-(2x^2-1)=8x^4-8x^2+1$. With $x=\tfrac12$: $8\cdot\tfrac1{16}-8\cdot\tfrac14+1=\tfrac12-2+1=-\tfrac12=\cos240^\circ$.
:::

::: esercizio Five nodes [base]
What are the five Chebyshev nodes on $[-1,1]$? Compare them with the five equally spaced nodes.
>>> soluzione
The zeros of $T_5$ are the cosines of 18°, 54°, 90°, 126° and 162°: about 0.951, 0.588, 0, $-0.588$ and $-0.951$. The equally spaced nodes are 1, 0.5, 0, $-0.5$ and $-1$: the Chebyshev nodes avoid the ends and crowd towards them.
:::

::: esercizio The higher lamp [medio]
With the lamp at a height of 0.80 m, what relative illuminance reaches the edge of the bench, 1 m from the centre? Why does interpolation with equally spaced nodes work better in this case?
>>> soluzione
$(1+1/0.64)^{-3/2}=(2.5625)^{-3/2}\approx0.24$. The curve is wider and less pointed, it changes slowly over the whole bench, and a polynomial follows it without great oscillations.
:::
