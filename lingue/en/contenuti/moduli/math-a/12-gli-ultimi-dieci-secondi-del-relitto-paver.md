---
id: m12
titolo: The last ten seconds of the Paver wreck
sottotitolo: The recorder of a crashed tug preserves the altitude in the last ten seconds of flight; the successive differences of the data reveal a third-degree polynomial, the known zero of the impact factorises it, the other roots fall outside the interval of the data, and a single dirty reading is enough to break the regularity
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: zeros of a polynomial; remainder theorem; Ruffini's rule; reconstructing a polynomial from its zeros; qualitative graph of a polynomial
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraph “Multiplicity and change of sign”, and worked exercise A.12; chapter “Algebra”, paragraphs on division of polynomials and on Ruffini’s rule; the data of the recorder are invented
---
## The tug and its recorder {#relitto}

The Naufragium Paver is a mining tug that crashed nine years ago during the descent towards {{colonia}}, because of a failure of the braking engines. The air, at {{pBar|2}} bar, slowed the fall, and the hull reached the ground broken in two and still recognisable. The flight recorder was recovered at once; the commission of inquiry has recently made its data public, and Graziella Ingrassia has had a copy for the school. In the last rows there is the altitude of the tug above the ground in the last ten seconds, every two seconds.

## The data {#dati}

| Time $t$ (s) | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| Altitude $h$ (m) | 500 | 464 | 372 | 248 | 116 | 0 |

At time 10 the tug touches the ground. Ilde Vaccari asks whether there is a simple polynomial that describes the six values, and how to find it without guessing.

## Successive differences {#differenze}

Graziella proposes a method that uses only subtractions. We calculate the differences between consecutive values, then the differences of the differences, and so on. For the data of the recorder:

| | | | | | |
|---|---|---|---|---|---|
| altitudes | 500 | 464 | 372 | 248 | 116 | 0 |
| first differences | $-36$ | $-92$ | $-124$ | $-132$ | $-116$ | |
| second differences | $-56$ | $-32$ | $-8$ | 16 | | |
| third differences | 24 | 24 | 24 | | | |

The third differences are constant. For values taken at a constant step, a first-degree polynomial has constant first differences, a second-degree one constant second differences, a third-degree one constant third differences. The data are therefore those of a third-degree polynomial.

## Rebuilding the polynomial {#ricostruire}

The constant value of the third differences gives the leading coefficient. For $h(t)=a\,t^3+\dots$ with step 2, the third difference is $6a\cdot2^3=48a$, and so $48a=24$, $a=0.5$. Ilde takes $0.5\,t^3$ away from the data: 500, 460, 340, 140, $-140$, $-500$ remain, with constant second differences equal to $-80$. For a term $b\,t^2$ with step 2 the second difference is $2b\cdot2^2=8b$, so $b=-10$. Once $-10\,t^2$ has been taken away too, six values remain, all equal to 500: the first-degree term is zero and the constant term is 500. The polynomial is
$$h(t)=0.5\,t^3-10\,t^2+500.$$
Ilde checks one value: $h(6)=108-360+500=248$. Graziella recalls the identity principle: through four points with distinct abscissas there passes at most one third-degree polynomial, and here the points are six, all on the same polynomial. The consistency between six data and four coefficients is a strong check of the model.

## A simpler model is not enough {#semplice}

Ilde first tries a second-degree polynomial, which is easier to handle. The second differences of the data, however, are $-56$, $-32$, $-8$ and 16, far from being constant: a parabola that passed through three of the points would be wrong about the others by tens of metres. For example the parabola for the points at 0, 4 and 8 seconds, $500-16t-4t^2$, would give at the sixth second an altitude of 260 m instead of 248, and at the tenth an altitude of $-60$ m. The degree of the model must be chosen on the basis of the data, before convenience, and the successive differences are the simplest way to choose it.

## The zero of the impact {#zero}

At time 10 the altitude is zero: $t=10$ is a zero of $h$. By the remainder theorem $h(t)$ is divisible by $t-10$. Ruffini’s rule, with the coefficients 0.5, $-10$, 0, 500, gives:

| | 0.5 | $-10$ | 0 | 500 |
|---|---|---|---|---|
| $t=10$ | | 5 | $-50$ | $-500$ |
| | 0.5 | $-5$ | $-50$ | 0 |

So $h(t)=(t-10)\,(0.5\,t^2-5t-50)=0.5\,(t-10)(t^2-10t-100)$. The roots of the quadratic factor are $5\pm\sqrt{125}$, about 16.2 and $-6.2$. Both fall outside the interval of the data, between 0 and 10 seconds, and are foreign to the flight; they only say where the polynomial, extended beyond the data, would cross the axis again. Ilde notices that between $-6.2$ and 10 the polynomial is positive, and that the root 10 is simple: the graph crosses the axis, that is, the extended model “would enter the ground”, as an altitude must do that goes down to zero without stopping.

## What the data say {#lettura}

The first differences divided by 2 give the average speeds in every interval of two seconds: 18, 46, 62, 66, 58 m/s. The tug accelerates in the first six seconds, then slows down a little: Tiberio Sangalli, who has read the commission’s report, explains that in the last seconds one of the braking engines came back on for an instant. In the polynomial the change is seen in the second differences, which go from negative to positive between the sixth and the eighth second.

Graziella warns the class. The polynomial describes the data between 0 and 10 seconds; outside, for example at $t=-10$, it would give an altitude of $-500-1000+500=-1000$ m, which makes no sense. A model found from the data is valid where the data are.

Tiberio adds that the commission of inquiry used the polynomial for another question: at what altitude the tug reached its maximum speed. The first differences, divided by the step, grow in absolute value up to the interval between 6 and 8 seconds and then decrease: the maximum speed, about 66 m/s, was reached around the seventh second, at an altitude of about 180 m. It is there that, according to the report, the braking engine gave its last jolt.

## A dirty reading {#sporca}

Ilde asks what would happen if one reading were slightly wrong. Graziella changes the altitude at the sixth second from 248 to 250, an error of two metres. The third differences become 26, 18, 30, instead of 24, 24, 24: the regularity is broken, and an error of two metres on an altitude of 250 produces deviations of up to 6 in the third differences. Successive differences amplify errors, and for this reason with real data, always a little noisy, the third differences are never exactly constant. The data published by the commission had already been smoothed with a polynomial and rounded to the metre; with the original readings, the class would have had to be content with almost constant differences and with a polynomial that approximates.

## What remains {#bilancio}

For data at a constant step, the successive differences reveal the degree of a polynomial: constant differences of order $n$ indicate a polynomial of degree $n$, and their value gives the leading coefficient. A known zero, such as the moment of impact, factorises the polynomial with Ruffini’s rule, and the other roots must be compared with the interval of the data. A model obtained from the data is valid in the interval of the data, and the successive differences amplify measurement errors. The class attaches its calculations to the copy of the report, which goes back to the school archive.

## Check questions {#controllo}

::: esercizio The differences of a square [medio]
Calculate the first and the second differences of $t^2$ for $t=0,1,2,3,4$. What constant value is obtained?
>>> soluzione
Values 0, 1, 4, 9, 16; first differences 1, 3, 5, 7; second differences 2, 2, 2. For $b\,t^2$ with step 1 the second difference is $2b$.
:::

::: esercizio A polynomial from its differences [medio]
The values of a polynomial for $x=0,1,2,3$ are 1, 2, 9, 28. Find the degree and the polynomial, knowing that the third differences are constant.
>>> soluzione
First differences 1, 7, 19; second 6, 12; third 6. With step 1, $6a=6$ gives $a=1$. Taking away $x^3$: 1, 1, 1, 1, constant. The polynomial is $x^3+1$.
:::

::: esercizio The impact after twelve seconds [medio]
Another trajectory is described by $h(t)=0.5\,(t-12)(t^2-12t-120)$. Check that the initial altitude is positive and that between 0 and 12 seconds the polynomial vanishes only at 12.
>>> soluzione
$h(0)=0.5\cdot(-12)\cdot(-120)=720$ m. The roots of $t^2-12t-120$ are $6\pm\sqrt{156}$, about 18.5 and $-6.5$, outside the interval: between 0 and 12 the only zero is 12.
:::

::: esercizio The altitude at the seventh second [medio]
Calculate $h(7)$ with the polynomial $h(t)=0.5\,t^3-10\,t^2+500$ and with the factorised form.
>>> soluzione
$h(7)=171.5-490+500=181.5$ m. With the factorised form: $0.5\cdot(-3)\cdot(49-70-100)=0.5\cdot(-3)\cdot(-121)=181.5$ m.
:::
