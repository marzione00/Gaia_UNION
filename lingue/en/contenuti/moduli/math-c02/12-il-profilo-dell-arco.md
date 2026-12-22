---
id: m12
titolo: The profile of the arch
sottotitolo: [sottotitolo] Reading data under a rock arch thirty-two metres wide, measured point by point with a rangefinder, to recognise from the successive differences that the profile is almost a polynomial of the second degree, write its formula starting from the zeros and judge how far the model departs from the measurements
tipo: dati
livello: applica
minuti: 30
luogo: raro:arco
concetti: polynomials and degree; zeros and multiplicity; quadratic trinomial; identity and checking by expansion
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Factorising: reading distributivity backwards” and “Zeros and multiplicity”; the values in the table are invented measurements, rounded to the decimetre
c-k: 19/256
c-a1: 32*k
c-m8: k*8*(32-8)
c-m4: k*4*(32-4)
c-sd: -2*k*16
---
## [tit] The arch of Lernor {#arco}

South of the lagoon the Arcus Lernor crosses a hollow with a span of 32 metres, and rises 19 metres at its highest point. Water and wind carved it into a layer of soft rock lying beneath a more resistant one. Under its own weight the rock of the arch is compressed along the curve, like the voussoirs of a stone arch, and the arch holds as long as its shape follows the line of thrust. Ermanno Castelvetro wants to keep it under observation, because a path of {{colonia}} passes beneath the span, and he has asked Lucilla Arcangeli to measure the profile of the intrados, that is of the lower surface, every four metres.

## The data {#tabella}

Lucilla takes the western foot of the arch as the origin and measures, with a laser rangefinder pointed upwards, the height of the intrados at horizontal intervals of 4 metres. The measurements are rounded to the decimetre.

| $x$ (m) | 0 | 4 | 8 | 12 | 16 | 20 | 24 | 28 | 32 |
|---|---|---|---|---|---|---|---|---|---|
| height (m) | 0.0 | 8.4 | 14.2 | 17.9 | 19.0 | 17.7 | 14.3 | 8.2 | 0.0 |

The first observation is the symmetry: the values at equal distances from the centre, at 16 metres, are almost equal, such as 8.4 and 8.2 or 17.9 and 17.7. The second is the shape: the height grows quickly near the feet and slowly near the top.

## [tit] The differences {#differenze}

To understand what kind of polynomial could describe the profile, Lucilla uses the method of successive differences, valid for values measured at equal steps. The first differences, that is the increments from one point to the next, are
$$8.4;\ 5.8;\ 3.7;\ 1.1;\ -1.3;\ -3.4;\ -6.1;\ -8.2.$$
They decrease regularly. The second differences are
$$-2.6;\ -2.1;\ -2.6;\ -2.4;\ -2.1;\ -2.7;\ -2.1,$$
all close to $-2.4$. If the profile were exactly a polynomial of the second degree, the second differences would be constant; here they oscillate by a few tenths around a mean value. The oscillations are compatible with the rounding to the decimetre: an error of half a decimetre on each measurement can shift a second difference by almost two decimetres, because each second difference combines three measurements, one of them with double weight. The prudent conclusion is that a polynomial of the second degree describes the profile within the uncertainty of the measurements.

## [tit] The formula from the zeros {#formula}

A polynomial of the second degree that is zero at $x=0$ and at $x=32$ can be written in factorised form,
$$h(x)=k\,x\,(32-x),$$
where $k$ is a number to be determined. The factorised form already incorporates the two zeros, and a single coefficient is left. Lucilla obtains it from the top: for $x=16$ we must have $h(16)=19$, so $k\cdot16\cdot16=19$ and
$$k=\frac{19}{256}\approx{{k|4}}.$$
Expanding, $h(x)=32k\,x-k\,x^2\approx{{a1|3}}\,x-{{k|4}}\,x^2$. The model is symmetric about $x=16$ by construction, because swapping $x$ with $32-x$ leaves the product $x(32-x)$ the same.

## [tit] The comparison with the measurements {#confronto}

The model predicts, for example, $h(8)\approx{{m8|2}}$ metres, against the 14.2 measured, and $h(4)\approx{{m4|2}}$ metres, against the 8.4 measured. The gaps are of a few centimetres, within the rounding. The second difference predicted by the model, with a step of 4 metres, is $-2k\cdot16\approx{{sd|3}}$ metres, in agreement with the mean of the measured second differences.

Lucilla points out a detail, however. In two of the three pairs of symmetric points the eastern side turns out two decimetres lower, 17.7 against 17.9 and 8.2 against 8.4, while the third pair goes the other way, 14.3 against 14.2. It could be chance, or the arch could be slightly asymmetric, with the eastern side a little lower. With measurements rounded to the decimetre the question stays open, and Ermanno decides to repeat the measurements to the centimetre.

## [tit] Measuring better {#meglio}

Ermanno and Lucilla prepare the second round of measurements. The second differences of data rounded to the decimetre oscillate by a few tenths, and deciding whether the arch is symmetric requires measurements that are more precise and more numerous. Lucilla suggests three measures. Measuring to the centimetre, with a better rangefinder, reduces the rounding error by a factor of ten. Measuring every two metres instead of every four doubles the points, and allows the model to be compared with the profile at more positions. Repeating each measurement three times and taking the mean reduces the random errors of the instrument.

There is a trade-off, however, which Ermanno points out to her. With a step of two metres the second differences become four times smaller, because for a polynomial of the second degree they equal $2ap^2$, while the measurement errors stay the same: the ratio of signal to noise in the second differences gets worse. Successive differences amplify errors, and serve to recognise the degree of a polynomial; for measuring its coefficients precisely they are poorly suited. For the coefficients it is better to use all the points together, looking for the polynomial that passes closest to each of them, as is done with the least-squares line on another planet of the path.

## [tit] What the model says and what it does not say {#limiti}

The model is a compact description: two numbers, the zeros, and one coefficient are enough to reproduce nine measurements. It makes it possible to estimate the height at points that were not measured, for example 10 metres from the foot, and to compare the profile with the one measured a year from now, to notice a deformation. It does not explain why the arch has this shape. Engineers know that the ideal shape of an arch loaded only by its own weight is a curve slightly different from the parabola, the inverted catenary, and that the parabola is the ideal shape for a load distributed uniformly along the horizontal. On an arch as tall as this one the two curves differ by almost a metre halfway between the top and the foot, and Lucilla’s measurements, precise to the decimetre, are on the side of the parabola. A polynomial of the second degree is here a good descriptive model, valid over the stretch measured. Ermanno files it together with the raw measurements, so that whoever comes later can try other models on the same data and compare them with Lucilla’s.

## Check questions {#controllo}

::: esercizio [tit] The formula from the zeros [medio]
Another arch has a span of 20 m and a maximum height of 8 m. Write the polynomial of the profile in factorised form, taking the origin at one foot, and work out the height 5 m from the foot.
>>> soluzione
$h(x)=k\,x(20-x)$, with $h(10)=100k=8$, so $k=0.08$. At 5 m: $h(5)=0.08\cdot5\cdot15=6$ m. Anyone who writes $h(x)=k(x-20)^2$ builds a polynomial with a single double zero, at $x=20$, that is a curve that touches the ground at one foot only.
:::

::: esercizio [blocco] The second differences [medio]
For the model $h(x)=0.08\,x(20-x)$, what constant value do the second differences have with a step of 2 m? Why are they negative?
>>> soluzione
$h(x)=1.6x-0.08x^2$, and for a polynomial $ax^2+bx+c$ with step $p$ the second difference equals $2ap^2$: here $2\cdot(-0.08)\cdot4=-0.64$ m. They are negative because the coefficient of $x^2$ is negative: the increments decrease, and the curve bends downwards, like the vault of an arch.
:::

::: esercizio [blocco] The height at ten metres [medio]
With the model $h(x)=\frac{19}{256}\,x(32-x)$, how high is the arch 10 m from the western foot? And at 22 m?
>>> soluzione
$h(10)=\frac{19}{256}\cdot10\cdot22\approx16.3$ m. For $x=22$ the product $22\cdot10$ is the same, and so is the height: it is the symmetry about the centre, at 16 m, written into the factorised form. Anyone who finds different values has made a mistake, because the model is symmetric by construction.
:::
