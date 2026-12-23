---
id: m14
titolo: The polynomials of the Raten station
sottotitolo: At the automatic weather station, the limits of polynomials as models: extrapolation governed by the leading term, periodic phenomena that no polynomial repeats, the oscillations of polynomials of high degree, multiple roots that move because of a thousandth of a coefficient, exact criteria that lose their meaning with measured coefficients and equations without a formula
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:stazione
concetti: leading term and far behaviour; zeros of a polynomial; multiplicity of a zero; rational root test; fundamental theorem of algebra; qualitative graph of a polynomial
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraphs “Multiplicity and change of sign” and “Rational roots and quadratic factors”; Carl Runge, Über empirische Funktionen und die Interpolation zwischen äquidistanten Ordinaten, Zeitschrift für Mathematik und Physik, 1901; the data of the station are invented
---
## The station and its models {#stazione}

The Statio tempestatum Raten works on its own, and the technicians of {{colonia}} visit it once a month. It records at the ground an average temperature of {{Tc|0}} degrees and a pressure of {{pBar|2}} bar; the greenhouse effect of the atmosphere raises the temperature by many tens of degrees with respect to the one that the planet would have without air. In its program, written by the first expedition, every quantity is summed up by a polynomial, updated every day. Graziella Ingrassia brings the class here to discuss where those polynomials work and where they stop working. Ilde Vaccari arrives with the question she always asks: is the result the only possible one?

## First limit: far from the data {#estrapolazione}

The screen shows the temperature of the last twelve hours, summed up by a third-degree polynomial that passes very close to the measurements. The program also uses it to predict the next six hours. Graziella asks what happens after a whole day. Ilde remembers that far from the origin the leading term counts: with a positive third-degree coefficient, the polynomial grows without limit, and in thirty hours it would predict temperatures of hundreds of degrees. With a negative coefficient, it would go down below absolute zero. Both predictions are absurd.

A polynomial of degree at least one, for large $|x|$, goes towards plus or minus infinity. A limited physical phenomenon, such as the temperature of the air, can be described by a polynomial only in an interval, and extrapolation beyond the data is the first way in which a polynomial model goes wrong.

## Second limit: what repeats {#periodico}

The day of the planet lasts {{dayH|1}} hours, and the temperature rises and falls with the light of the star, one day after another. A polynomial cannot repeat itself. A periodic polynomial, which takes the same values again at regular intervals, would take its initial value infinitely many times, and the difference between the polynomial and that value would have infinitely many zeros; a polynomial of degree $n\ge1$, however, has at most $n$. The only periodic polynomial is a constant. For phenomena that repeat other functions are needed, such as sinusoids, which the class will meet with trigonometry.

## Third limit: too many points, too high a degree {#runge}

Ilde proposes a remedy: using more measurements and a polynomial of higher degree, which passes exactly through all of them. Graziella shows an example studied in 1901 by Carl Runge. We take a smooth bell-shaped curve, $f(x)=\dfrac1{1+25x^2}$ between $-1$ and 1, and sample it at equally spaced points. With 6 points, the fifth-degree polynomial that passes through all of them is wrong at the centre by about 0.43. With 11 points, the tenth-degree polynomial passes exactly through the 11 points, and near the ends it oscillates violently: for $x=0.94$ it is about 1.96, while the curve is 0.04. When the number of equally spaced points is increased, the oscillations at the ends grow instead of disappearing.

The identity principle guarantees that the polynomial of degree 10 for 11 points is unique, and its uniqueness does not make it a good model. Ilde notes that passing through all the data and describing the phenomenon are two different requests. Modern stations use polynomials of low degree in pieces, joined to one another, or else points chosen more densely towards the ends.

## Fourth limit: roots that move {#sensibilita}

The station’s program also calculates the roots of some polynomials, for example the instant at which the predicted temperature crosses zero. Graziella shows that roots can be very sensitive to the coefficients. The polynomial $(x-1)^2=x^2-2x+1$ has a double zero at 1. If the constant term, measured, is smaller by a millionth, the polynomial $x^2-2x+1-10^{-6}=(x-1)^2-10^{-6}$ has two roots, $1\pm0.001$. An error of a millionth in the coefficient moves the roots by a thousandth, a thousand times more. If the constant term is larger by a millionth, the real roots disappear altogether.

In the 1950s the mathematician James Wilkinson discovered that even simple, well-separated roots can be fragile. The polynomial with roots 1, 2, up to 20, written with the coefficients expanded, changes its roots drastically if just one of the coefficients is modified by less than one part in a billion: the root 20 moves close to 20.8, and some roots become non-real. Wilkinson described the discovery as traumatic. Calculating roots from approximate coefficients requires caution.

## Fifth limit: exact criteria, measured data {#criteri}

The rational root criterion requires integer coefficients, and works on exact numbers. The coefficients of the station’s polynomials come from measurements, with three or four significant figures: multiplying them by a power of ten makes them integers, while the candidates become thousands, and a rational root in those numbers would have no physical meaning. Ilde observes that Descartes’ rule, instead, remains useful even with measured coefficients, provided that the signs are certain: it counts the changes of sign and ignores the values. The fundamental theorem too remains valid, and says how many roots to look for.

## Sixth limit: no formula {#formula}

For polynomials of fifth degree and beyond a general formula with radicals does not exist, and even for the third and fourth degrees the formulas of Cardano and Ferrari are awkward and sensitive to rounding. The station’s program finds the roots by approximating them: it identifies an interval where the polynomial changes sign and narrows it step by step. It obtains an approximate number, with all the figures needed and a known error.

## Seventh limit: the exact double zero {#doppio}

Ilde thinks back to the first forecast of the river flood, with the double zero at the tenth hour. Graziella observes that in real data an exact double zero is an extremely rare case, because a minimal variation of the rain is enough for the level to stay a little below the embankment, and then the zeros disappear, or to exceed it a little, and then the double zero splits into two simple zeros close together. The double zero separates two different situations, and it is precisely for this reason that it must be taken seriously as a signal: a model that predicts an exact contact is really predicting a borderline situation, in which a small uncertainty decides whether the water overflows or not. It is the same fragility of multiple roots seen before, read as information instead of as a defect.

## What remains {#bilancio}

A polynomial describes a phenomenon only in the interval of the data: far away the leading term decides, and a non-constant polynomial can be neither periodic nor bounded. More points and a higher degree are not enough to improve a model, and a polynomial of high degree for equally spaced points can oscillate violently. Multiple roots and some polynomials of high degree have roots that are very sensitive to the coefficients. Exact criteria, such as that of the rational roots, lose their meaning with measured coefficients, while the counts of Descartes and of the fundamental theorem remain useful. For the fifth degree and beyond the roots are approximated. Graziella closes by saying that polynomials are excellent tools within their limits, and that knowing the limits is part of the tool.

## Check questions {#controllo}

::: esercizio A periodic polynomial [avanzato]
Explain why $P(x)=x^2$ cannot satisfy $P(x+5)=P(x)$ for every $x$.
>>> soluzione
We would have $(x+5)^2=x^2$, that is, $10x+25=0$ for every $x$, which is false. More generally, $P(x)-P(0)$ would vanish at $0,5,10,\dots$, infinitely many zeros, impossible for a non-zero polynomial.
:::

::: esercizio A perturbed double zero [avanzato]
Find the roots of $(x-2)^2-0.0004$. By how much do they move with respect to the double zero?
>>> soluzione
$(x-2)^2=0.0004$, $x=2\pm0.02$. A perturbation of $4\cdot10^{-4}$ moves the roots by $2\cdot10^{-2}$, fifty times more.
:::

::: esercizio Extrapolation [avanzato]
A model of the temperature in degrees, valid between 0 and 12 hours, is $T(t)=10+2t-0.01\,t^3$. Calculate $T(12)$ and $T(40)$, and comment.
>>> soluzione
$T(12)=10+24-17.28=16.72$. $T(40)=10+80-640=-550$, below absolute zero: the term $-0.01\,t^3$ dominates, and the model is not valid far from the data.
:::

::: esercizio Too high a degree [avanzato]
Through four points with distinct abscissas, how many polynomials of third degree or less pass? And of fourth degree?
>>> soluzione
At most one of degree not higher than three, by the identity principle, and exactly one if the abscissas are distinct. Of fourth degree infinitely many: to that one we can add any multiple of the product of the four factors $(x-x_i)$.
:::
