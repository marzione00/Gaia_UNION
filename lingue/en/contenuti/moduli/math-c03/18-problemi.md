---
id: m18
titolo: Problems
sottotitolo: [sottotitolo] Fifteen problems on three levels, from taking factors out to powers with a fractional exponent, from radical equations to nested radicals, with the horizon from a pinnacle, the volume of a balanced boulder and the scaling laws of arches and trees
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: square root and nth root; domain of a radical; estimating and comparing radicals; extracting and moving factors under a root; like radicals; powers with rational exponents; rationalisation; nested radicals; radical equations and extraneous solutions; Pythagorean theorem and distances; scaling laws; Heron's method; approximation and significant figures
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Review and connections” and “Multiple-choice questions”; original problems written for this planet
c-dc: sqrt(2*R*1000*18)/1000
---
## The data {#dati}

Some problems use data from the area of {{colonia}}. The planet has a radius of {{R|0}} km, a gravity of {{g|2}} m/s² and an escape velocity of {{vesc|1}} km/s. The Obelisci Ulos are thirteen pinnacles up to 18 m high. The Saxum Silnor, balanced on a pedestal, has a mass of about 644 t. The Crater Osbe is 82 m wide and was dug by a body of about 4.1 m. According to the colony’s geologists, a rock arch can be about 1.08 times as large as one on Earth of the same rock and of the same shape before giving way. The remaining problems are solved with the data in the text alone.

## How to check a result {#verifica}

With radicals every result carries at least one check with it. A root is checked by raising the result to the power of the index; a simplification with letters is checked by looking at the sign, because a principal root is positive or zero; a solution of a radical equation is checked by substituting it into the starting equation. A numerical value calculated with the exact form and with the transformed one must coincide, and a formula with fractional exponents must give the right units.

## Basic level {#base}

::: esercizio [blocco] Extracting and adding [base]
Simplify $\sqrt{72}$ and $\sqrt[3]{54}$, then work out $\sqrt{50}+\sqrt{32}-\sqrt{18}$.
>>> soluzione
We have $\sqrt{72}=\sqrt{36\cdot2}=6\sqrt2$ and $\sqrt[3]{54}=\sqrt[3]{27\cdot2}=3\sqrt[3]2$. In the sum, $\sqrt{50}=5\sqrt2$, $\sqrt{32}=4\sqrt2$, $\sqrt{18}=3\sqrt2$: the radicals are alike and the result is $6\sqrt2$. Numerical check: $7.07+5.66-4.24\approx8.49$, and $6\sqrt2\approx8.49$.
:::

::: esercizio [blocco] Three domains [base]
Find the domain of $\sqrt{2x-6}$, of $\sqrt[4]{5-x}$ and of $\sqrt[3]{x+1}$.
>>> soluzione
The first requires $2x-6\ge0$, that is $x\ge3$. The second has an even index and requires $5-x\ge0$, that is $x\le5$. The third has an odd index and exists for every real $x$. Anyone who imposes $x+1\ge0$ in the third case too treats the odd index as if it were even.
:::

::: esercizio [blocco] Two rationalisations [base]
Rationalise $\dfrac{6}{\sqrt3}$ and $\dfrac{4}{\sqrt5-1}$.
>>> soluzione
In the first case we multiply by $\sqrt3$: $6\sqrt3/3=2\sqrt3$. In the second we multiply by the conjugate $\sqrt5+1$: the denominator becomes $5-1=4$, and the result is $\sqrt5+1$. Numerical check: $4/1.236\approx3.236$ and $\sqrt5+1\approx3.236$.
:::

::: esercizio [blocco] Fractional exponents [base]
Work out $27^{2/3}$, $16^{-3/4}$ and $(\sqrt[3]5)^6$.
>>> soluzione
$27^{2/3}=(\sqrt[3]{27})^2=3^2=9$. $16^{-3/4}=1/(\sqrt[4]{16})^3=1/2^3=1/8$. $(\sqrt[3]5)^6=5^{6/3}=5^2=25$. It is always best to take the root first and then raise to the power, to work with small numbers.
:::

::: esercizio [blocco] Sides and edges [base]
A living module with a square plan must have a floor of 60 m², and a cubic tank must hold 5 m³. Find the side and the edge, in exact and in approximate form.
>>> soluzione
The side is $\sqrt{60}=2\sqrt{15}\approx7.75$ m, the edge $\sqrt[3]5\approx1.71$ m. Check: $7.75^2\approx60.1$ and $1.71^3\approx5.00$. Two decimal places are enough for a design with uncertainties of centimetres.
:::

## Intermediate level {#medio}

::: esercizio [blocco] One solution too many [medio]
Solve $\sqrt{x+7}=x+1$.
>>> soluzione
We impose $x+1\ge0$, that is $x\ge-1$. Squaring: $x+7=x^2+2x+1$, that is $x^2+x-6=0$, with solutions $2$ and $-3$. The second violates the condition and is extraneous: for $x=-3$ the left-hand side is 2 and the right-hand side $-2$. The only solution is $x=2$, and the check gives $\sqrt9=3=2+1$.
:::

::: esercizio [blocco] Ordering without a calculator [medio]
Put $\sqrt[3]5$, $\sqrt3$ and $\sqrt[6]{30}$ in increasing order.
>>> soluzione
We bring them to the same index 6 with the invariance property: $\sqrt[3]5=\sqrt[6]{25}$, $\sqrt3=\sqrt[6]{27}$. With the same index we compare the radicands: $25<27<30$, so $\sqrt[3]5<\sqrt3<\sqrt[6]{30}$.
:::

::: esercizio [blocco] A nested radical [medio]
Simplify $\sqrt{11-6\sqrt2}$, looking for a square of the form $(a-b\sqrt2)^2$.
>>> soluzione
We look for $a^2+2b^2=11$ and $2ab=6$: $a=3$ and $b=1$ work, because $(3-\sqrt2)^2=9-6\sqrt2+2=11-6\sqrt2$. Since $3-\sqrt2$ is positive, the principal root is $3-\sqrt2\approx1.586$. The form $\sqrt2-3$ has the same square and is negative, so it has to be discarded.
:::

::: esercizio [blocco] Two steps of Hero’s method [medio]
Approximate $\sqrt{20}$ with two steps of Hero’s method, starting from 4. How many decimal places are correct?
>>> soluzione
First step: the mean of 4 and $20/4=5$ is 4.5. Second step: the mean of 4.5 and $20/4.5\approx4.4444$ is about 4.4722. The value of $\sqrt{20}$ is 4.47214: the first three decimal places are already correct, and the error is about nine hundred-thousandths.
:::

::: esercizio [blocco] A double crater [medio]
The Crater Osbe is about twenty times as wide as the body that dug it. What body would a crater twice as wide, 164 m, require? How many times as heavy would it be, for the same material? And for a body with 27 times the mass, how wide would the crater be?
>>> soluzione
With the same ratio, the body would measure about 8.2 m, twice as much. The mass grows with the cube of the diameter: $2^3=8$ times. For 27 times the mass the diameter grows by $27^{1/3}=3$, and the crater would be about $3\cdot82=246$ m wide, if the proportion to the diameter stayed the same.
:::

## Advanced level {#avanzato}

::: esercizio [blocco] The horizon from a pinnacle [avanzato]
Estimate the distance of the horizon from the top of the highest of the Obelisci Ulos, neglecting the observer’s height. If the height of the pinnacle were known with an uncertainty of 1 m, what uncertainty would the distance have?
>>> soluzione
With $d\approx\sqrt{2Rh}$ and $h=18$ m we obtain $d\approx{{dc|1}}$ km. The relative uncertainty on the height is about $1/18\approx5.6\%$, and on the distance it is halved, about 2.8%: a few hundred metres. The neglected term $h^2$ is, compared with $2Rh$, about one and a half millionths.
:::

::: esercizio [blocco] The volume of the boulder [avanzato]
Suppose that the Saxum Silnor is made of granite, with density $2700\ \text{kg/m}^3$. Work out its volume, the edge of a cube with the same volume and the diameter of a sphere with the same volume.
>>> soluzione
The volume is $644{,}000/2700\approx238.5\ \text{m}^3$. The edge of the cube is $\sqrt[3]{238.5}\approx6.20$ m. For the sphere, $V=\pi d^3/6$ gives $d=\sqrt[3]{6V/\pi}\approx\sqrt[3]{455.5}\approx7.69$ m. Check: $6.2^3\approx238$. The real shape of the boulder is irregular, and the two values give its order of magnitude.
:::

::: esercizio [blocco] Arches and trees [avanzato]
The greatest size of a rock arch, at constant shape, is proportional to $g^{-1}$; the greatest height of a trunk, at fixed diameter, is proportional to $g^{-1/3}$. With a gravity equal to 0.93 times the Earth’s, work out the two factors and explain why they are so different.
>>> soluzione
For the arch the factor is $1/0.93\approx1.075$, about 1.08 as the geologists estimate; for the trunk it is $(1/0.93)^{1/3}\approx1.025$. With exponent $-1$ a 7% variation in gravity passes almost entirely to the result; with exponent $-1/3$ about a third of it does. The exponent measures how sensitive the quantity is to the cause.
:::

::: esercizio [blocco] Five digits [avanzato]
Work out $\sqrt{10001}-100$ rounding every step to five significant figures, first directly and then with the rationalised form. Compare with the exact value, about 0.0049999.
>>> soluzione
With five digits $\sqrt{10001}\approx100.00$, and the direct difference gives 0: all the digits have cancelled. The rationalised form $1/(\sqrt{10001}+100)\approx1/200.00=0.0050000$ is correct to the fifth digit. The same expression, in two equivalent forms, gives a zero result and an almost exact one.
:::

::: esercizio [blocco] A number and its reciprocal [avanzato]
Prove that for every $a>0$ we have $a+\dfrac1a\ge2$, and state when equality holds. What does the result say about the perimeter of a rectangle of area 1?
>>> soluzione
By the inequality between the means, $\frac12\left(a+\frac1a\right)\ge\sqrt{a\cdot\frac1a}=1$, so the sum is at least 2. Alternatively, $a+1/a-2=(\sqrt a-1/\sqrt a)^2\ge0$. Equality holds only for $a=1$. A rectangle of area 1 with sides $a$ and $1/a$ has perimeter $2(a+1/a)\ge4$, and the minimum is reached with the square of side 1.
:::
