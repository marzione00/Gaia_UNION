---
id: m14
titolo: Where roots get stuck
sottotitolo: [sottotitolo] The data logger of an abandoned outpost shows what happens to radicals when the digits are finite, when the radicand becomes negative and when a scaling law is used outside its field
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:abbandonato
concetti: rationalisation; approximation and significant figures; even index and odd index; scaling laws; irrational numbers
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Rationalising: using an equivalent form”, “From the exact form to a measurement” and “Review and connections”; Rafael Bombelli, L’Algebra, Bologna, 1572; Galileo Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze, Leiden, 1638; IEEE standard 754 for floating-point arithmetic
c-gh: (R/(R+100))^2
---
## [tit] The outpost’s data logger {#rira}

The Excubitorium Rira was abandoned twenty-eight years ago. The ice beneath the ground, the site’s only reserve of water, ran out, and from then on the water would have had to come from {{colonia}}. The instruments are still in place, covered by the dust of the hamada, the stony expanse that surrounds the site.

Elena Castagnola and Nora Buscaglia recover the station’s data logger, an old model that works with numbers of seven significant figures. In its last weeks of activity the device calculated a calibration correction as the difference between two roots, $\sqrt{x+1}-\sqrt x$, with $x$ equal to a raw reading of the sensor. The log shows reasonable values for small readings and a long column of zeros for the large ones. The technicians of the time had noted “sensor faulty”, but the sensor was working: what had broken down was the arithmetic.

## [tit] First limit: finite digits {#cifre}

A computer represents numbers with a fixed number of digits. IEEE standard 754, used by almost all processors, provides for single-precision formats, about seven decimal digits, and double-precision ones, about sixteen. An irrational number such as $\sqrt2$ has infinitely many digits without a period, and the computer keeps only an approximation of it. In double precision the square of the calculated root of 2 gives 2.0000000000000004; in single precision it gives 1.9999999. Neither result is wrong for the computer, which has rounded correctly at each step; what is wrong is to test the equality of the two numbers as if they were exact.

The practical consequence is a rule of programming: two numbers obtained from calculations with roots are compared with a tolerance, checking that the difference is small relative to their size, and never by asking that they should be identical.

## [tit] Second limit: cancellation {#cancellazione}

The logger’s fault has a more serious cause. When $x$ is large, $\sqrt{x+1}$ and $\sqrt x$ are almost equal, and their difference is much smaller than either of them. With seven significant figures, the digits common to the two numbers cancel in the subtraction and only the less precise ones are left. Nora repeats the calculation in single precision for three values:

| $x$ | direct difference | exact value |
|---|---|---|
| $10^4$ | 0.0049973 | 0.0049999 |
| $10^6$ | 0.00048828 | 0.00050000 |
| $10^8$ | 0 | 0.00005000 |

For $x=10^4$ the error is about 0.05%; for $x=10^6$ it exceeds 2%; for $x=10^8$ the logger can no longer tell $10^8+1$ from $10^8$, because at that size the representable numbers are 8 units apart, and the difference comes out as zero.

The cure is rationalisation, read backwards compared with its use at school. Multiplying and dividing by the sum of the two roots we obtain
$$\sqrt{x+1}-\sqrt x=\frac{1}{\sqrt{x+1}+\sqrt x}.$$
On the right the subtraction has disappeared: two positive numbers are added, an operation that keeps the digits. In single precision the rationalised form gives 0.004999875, 0.00049999985 and 0.00005, all correct to the machine’s precision. The same expression, written in two algebraically equivalent forms, produces in one case a useless result and in the other a result that is exact down to the last digit available. The equivalence of the forms is a property of the real numbers, and the choice of the form becomes a matter of precision when we calculate with finite digits.

## [tit] Third limit: the negative radicand {#negativi}

Among the real numbers the square root of a negative number does not exist, because every square is positive or zero. For centuries mathematicians stopped here. In the sixteenth century the formula for equations of the third degree, published by Gerolamo Cardano in 1545, forced them to reconsider the ban. Applied to the equation $x^3=15x+4$, the formula gives
$$x=\sqrt[3]{2+\sqrt{-121}}+\sqrt[3]{2-\sqrt{-121}},$$
with the root of a negative number in the middle of the calculation, while the equation has the real solution $x=4$, as can be checked at once: $64=60+4$.

Rafael Bombelli, in the Algebra published in Bologna in 1572, decided to calculate with those roots as if they were numbers, following consistent rules. He discovered that $(2+\sqrt{-1})^3=2+\sqrt{-121}$, and that the first cube root is therefore $2+\sqrt{-1}$ and the second $2-\sqrt{-1}$; when they are added, the parts with $\sqrt{-1}$ cancel and 4 is left. The limit of real radicals opened the way to the complex numbers, in which every number, even a negative one, has square roots. The rules of calculation change, however: the property $\sqrt a\cdot\sqrt b=\sqrt{ab}$, true for $a$ and $b$ positive or zero, no longer holds when both are negative.

## [tit] Fourth limit: scaling laws have a field {#scala}

The formulas with roots that appear on this path are almost all approximations valid within certain limits. The distance of the horizon $d\approx\sqrt{2Rh}$ neglects $h^2$: for an observer in orbit at a height equal to the radius of the planet the exact formula gives $\sqrt3\,R$, the approximation $\sqrt2\,R$, with an error of about 18%. The fall time $t=\sqrt{2h/g}$ assumes that $g$ is constant: at an altitude of 100 km the planet’s gravity has already fallen to about {{gh|3}} times its value at the ground, and over heights of that order the formula has to be corrected.

In his Discorsi of 1638, Galileo discussed the most famous limit of scaling laws. If a structure is enlarged keeping its shape, with a factor $k$ on the lengths, the weight grows as $k^3$ and the cross-section of the beams, which determines their strength, only as $k^2$. The stress therefore grows as $k$, and beyond a certain size the structure gives way under its own weight. Galileo drew the bone of a gigantic animal, disproportionately thick, to show that nature cannot enlarge animals while keeping their shape constant. In terms of roots, if a mass has to grow by a factor $m$ at constant shape, the lengths grow as $m^{1/3}$ and the cross-sections as $m^{2/3}$, and the two growths diverge.

## [tit] Roots in processors {#processori}

Today the square root is an elementary operation of processors, carried out by a dedicated circuit. IEEE standard 754 treats it like addition and division: the result must be the representable number closest to the exact value, that is correctly rounded. The errors of the Rira logger, then, came from the subtraction that followed and from the scarcity of digits, and the root itself was calculated in the best way possible.

When speed mattered more than precision, programmers have also used shortcuts. The most famous appears in the code of the video game Quake III Arena, published in 1999: to calculate the inverse of the square root, needed for normalising the vectors of three-dimensional graphics, the program obtains a first estimate by manipulating the bits of the number directly with a hexadecimal constant, and then improves it with a single step of Newton’s method. The result has an error of a few thousandths, good enough for a screen and too coarse for a scientific calculation.

## What remains {#bilancio}

Radicals work without problems inside their hypotheses: positive or zero real numbers, exact calculations, formulas used in the field for which they were derived. The Rira logger, Cardano’s formula and Galileo’s bone show three ways in which the hypotheses can fail. In each case the remedy came from mathematics itself: a more stable equivalent form, an extension of the numbers, a scaling law that declares its own limit.

## Check questions {#controllo}

::: esercizio [blocco] A difference of roots [avanzato]
Rewrite $\sqrt{x^2+1}-x$, for large $x>0$, in a form that avoids cancellation, and estimate its value for $x=1000$.
>>> soluzione
Multiplying and dividing by $\sqrt{x^2+1}+x$ we obtain $1/(\sqrt{x^2+1}+x)$. For $x=1000$ the denominator is about 2000, so the value is about 0.0005. The original form subtracts two numbers close to 1000 and loses almost all the significant figures.
:::

::: esercizio [blocco] Bombelli’s calculation [avanzato]
Check that $(2+\sqrt{-1})^3=2+\sqrt{-121}$, using $(\sqrt{-1})^2=-1$ and $\sqrt{-121}=11\sqrt{-1}$.
>>> soluzione
With $i=\sqrt{-1}$: $(2+i)^3=8+3\cdot4\cdot i+3\cdot2\cdot i^2+i^3=8+12i-6-i=2+11i$, and $11i=\sqrt{-121}$ by the convention stated. The calculation works by treating $i$ as a letter with the single rule $i^2=-1$.
:::

::: esercizio [blocco] The limit of a giant [avanzato]
A scale model of a bridge supports its own weight well. If the real bridge has lengths 50 times as great, by how much do the weight, the cross-section of the beams and the stress on them increase?
>>> soluzione
The weight grows by $50^3=125{,}000$ times, the cross-section by $50^2=2500$ times, and the stress, the ratio of weight to cross-section, by 50 times. This is why a real bridge requires proportions and materials different from those of the model.
:::
