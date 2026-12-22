---
id: m02
titolo: Estimating and transforming
sottotitolo: [sottotitolo] Field chapter among the ruins of the first expedition’s observatory, where the planet’s year and its distance from the star were measured, to learn to estimate and compare radicals, to transform them with the product, quotient and invariance properties, to recognise like radicals and to write roots as powers with a fractional exponent
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: estimating and comparing radicals; properties of product and quotient; invariance property of ratios; extracting and moving factors under a root; like radicals; powers with rational exponents
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Estimating and comparing radicals”, “Properties and conditions of validity”, “Extracting factors and recognising like radicals” and “Powers with rational exponents”; for Kepler’s third law, J. Kepler, Harmonices Mundi, Linz, 1619
c-P: year/365.25
c-P2: P^2
c-ak: (Mstar*P^2)^(1/3)
c-r30: sqrt(30)
c-pa: sqrt(2.569^3/Mstar)
c-pd: pa*365.25
---
## [tit] The third law under the collapsed dome {#osservatorio}

The Observatorium Verpa was built by the first expedition and abandoned when {{colonia}} built an observatory of its own. From here the planet’s year was measured, about {{year|0}} Earth days, and its distance from the star, about {{a|2}} astronomical units, two quantities that Kepler’s third law links together. The dome has collapsed and the telescope has been taken to the colony; the base remains, with its coordinates engraved. Elena Castagnola takes Nora Buscaglia and two classmates there for a lesson on radicals, because Kepler’s law, written in the right form, contains a cube root.

Johannes Kepler published the law in 1619: for the planets of one and the same system, the cube of the mean distance from the star is proportional to the square of the period. Measuring the distance in astronomical units, the period in Earth years and the mass of the star in solar masses, we write $a^3=M\,P^2$. To obtain the distance from the period we have to take a cube root:
$$a=\sqrt[3]{M\,P^2}.$$
With a period of about {{P|3}} years and a star of {{Mstar|2}} solar masses we obtain $a=\sqrt[3]{{{Mstar|2}}\cdot{{P2|2}}}\approx{{ak|2}}$ astronomical units, in agreement with the expedition’s measurement.

## [tit] Another planet of the same system {#sistema}

The star of {{colonia}} has other planets, and one of them hosts the colony of a harbour on an atoll, at about 2.57 astronomical units. Nora wants to know how long the year lasts over there, without consulting the archive. From Kepler’s law, solving for the period, we obtain $P^2=a^3/M$, and so
$$P=\sqrt{\frac{a^3}{M}}=\sqrt{\frac{2.569^3}{{{Mstar|2}}}}\approx{{pa|3}}\ \text{years},$$
that is about {{pd|0}} Earth days. The colony’s archive, consulted afterwards, gives 1185 days: the calculation agrees. Nora notices that, to obtain the period from the distance, the root is a square root, while to obtain the distance from the period it was a cube root. The same law, solved for two different quantities, calls for two different roots, because the two quantities appear in it with different exponents.

## [tit] Estimating a root {#stima}

Before using the calculator, Elena asks for an estimate. For $\sqrt{30}$ we look for two consecutive perfect squares that enclose 30: $5^2=25<30<36=6^2$, so $5<\sqrt{30}<6$. The interval can be narrowed with the squares of decimals: $5.4^2=29.16$ and $5.5^2=30.25$, so $5.4<\sqrt{30}<5.5$. Another step gives $5.47^2=29.9209$ and $5.48^2=30.0304$, and so $5.47<\sqrt{30}<5.48$. The calculator gives $\sqrt{30}\approx{{r30|4}}$, inside the last interval. The method explains why the result falls there, which the calculator does not do. The procedure can be continued to obtain as many digits as we like, one at a time.

To compare two radicals there is no need to approximate them. Between $3\sqrt2$ and $2\sqrt5$, both positive, we compare the squares: $(3\sqrt2)^2=9\cdot2=18$ and $(2\sqrt5)^2=4\cdot5=20$. Since squaring preserves the order among positive numbers, $3\sqrt2<2\sqrt5$. If one of the two numbers were negative, comparing the squares could mislead us, and the sign is checked first: $-3<2$, but $(-3)^2>2^2$.

## [tit] The properties of the product and of the quotient {#proprieta}

For $a\ge0$, $b\ge0$ and an index $n\ge2$ we have
$$\sqrt[n]{ab}=\sqrt[n]{a}\,\sqrt[n]{b},\qquad \sqrt[n]{\frac ab}=\frac{\sqrt[n]{a}}{\sqrt[n]{b}}\quad(b>0).$$
The first is justified by raising the right-hand side to the power $n$: we obtain $ab$, and the product of two non-negative roots is non-negative, so it is exactly the root we are looking for. For odd indices the same properties hold with negative radicands too; for even indices the conditions on the signs are essential. The expression $\sqrt{(-2)(-8)}=\sqrt{16}=4$ exists, while $\sqrt{-2}\cdot\sqrt{-8}$ is meaningless among the reals, and applying the property to negative factors would produce a senseless result.

Just as important is a false rule, often taken as true: the root of a sum differs from the sum of the roots. With $a=9$ and $b=16$ we have $\sqrt{9+16}=\sqrt{25}=5$, while $\sqrt9+\sqrt{16}=7$. Geometrically, the sum of the sides of two squares of areas 9 and 16 is 7, while the side of the square whose area is the sum of the two areas is 5: they are two different quantities.

## [tit] Extracting factors and taking them back in {#estrarre}

The product property makes it possible to simplify a radical by extracting the perfect squares contained in the radicand. For $b\ge0$,
$$\sqrt{a^2b}=|a|\sqrt b,$$
and if $a$ is a positive number the absolute value is omitted. Thus $\sqrt{50}=\sqrt{25\cdot2}=5\sqrt2$, and $\sqrt[3]{54}=\sqrt[3]{27\cdot2}=3\sqrt[3]2$. The reverse step, taking a factor under the root sign, is used for comparing: $3\sqrt2=\sqrt{9\cdot2}=\sqrt{18}$, and the comparison between $3\sqrt2$ and $2\sqrt5$ becomes the comparison between $\sqrt{18}$ and $\sqrt{20}$. The factor taken inside must be non-negative, because a negative number in front of a square root cannot go under the sign without changing the sign of the whole expression.

## [tit] Like radicals {#simili}

Two radicals are called like radicals when they have the same index and the same radicand, such as $5\sqrt3$ and $-2\sqrt3$. Like the corresponding monomials, they are added by adding the coefficients:
$$\sqrt{75}+\sqrt{12}-\sqrt{27}=5\sqrt3+2\sqrt3-3\sqrt3=4\sqrt3.$$
Before the extraction the three radicals looked different; afterwards, we see that they have the same radical part. It is the distributive property once more: $5\sqrt3+2\sqrt3=(5+2)\sqrt3$. Radicals with different radicands, as in $\sqrt2+\sqrt3$, stay separate: the sum has two terms, and is about 3.146, while $\sqrt5$ is about 2.236.

## [tit] The invariance property {#invariantiva}

For $a\ge0$ and positive integers $m$, $n$, $k$ we have
$$\sqrt[n]{a^m}=\sqrt[kn]{a^{km}}.$$
The index and the exponent of the radicand can be multiplied or divided by the same number, as we do with the numerator and denominator of a fraction. For example $\sqrt[6]{8}=\sqrt[6]{2^3}=\sqrt2$. The condition $a\ge0$ is essential: $\sqrt[3]{-8}=-2$, while $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$. Applying the property to a negative radicand would change the sign of the result.

The property also serves to compare radicals with different indices, by bringing them to a common index. Which is greater, $\sqrt[3]2$ or $\sqrt[4]3$? The least common multiple of the indices is 12, and
$$\sqrt[3]2=\sqrt[12]{2^4}=\sqrt[12]{16},\qquad \sqrt[4]3=\sqrt[12]{3^3}=\sqrt[12]{27}.$$
With the same index it is enough to compare the radicands: $16<27$, so $\sqrt[3]2<\sqrt[4]3$. It is the procedure we use with fractions, when we reduce them to the same denominator to compare them, and it works for the same reason.

## [tit] Roots as powers {#esponenti}

The invariance property suggests writing roots as powers with a fractional exponent. For $a>0$, $m$ an integer and $n$ a positive integer we define
$$a^{m/n}=\sqrt[n]{a^m}.$$
The definition does not depend on the fraction chosen for the same number, thanks to the invariance property: $a^{2/4}=\sqrt[4]{a^2}=\sqrt a=a^{1/2}$. Thus $16^{3/4}=\left(\sqrt[4]{16}\right)^3=2^3=8$, and $27^{-2/3}=1/\sqrt[3]{27^2}=1/9$. With a positive base the laws of powers already known hold, $a^u\cdot a^v=a^{u+v}$ and $(a^u)^v=a^{uv}$, for fractional exponents as well.

Kepler’s law can then be written $a=(M\,P^2)^{1/3}=M^{1/3}P^{2/3}$. In this form we see at once how the distance depends on the period: doubling the period, for the same star, the distance grows by a factor $2^{2/3}\approx1.59$. A planet with a year twice as long as this planet’s would orbit at about one and a half times its distance.

## [tit] The colony’s telescope {#telescopio}

The telescope taken from the observatory to the colony has a mirror 40 centimetres in diameter. The light it collects is proportional to the area of the mirror, that is to the square of the diameter. Corrado Bentivoglio, the geologist, who enjoys astronomy at night, would like an instrument that collects three times as much light. The diameter has to grow by a factor $\sqrt3$, and so to become $40\sqrt3\approx69$ centimetres; tripling the diameter, to 120 centimetres, would give nine times the light. The finest detail that a telescope can distinguish, on the other hand, is inversely proportional to the diameter: with a mirror $\sqrt3$ times as large, the smallest separation between two distinguishable stars is reduced by the same factor, from a value $\theta$ to $\theta/\sqrt3\approx0.58\,\theta$.

Elena remarks that the two examples use the same idea as Kepler’s law: a quantity that depends on another through a power is inverted with the corresponding root. If the light goes as $D^2$, the diameter goes as the square root of the light; if the cube of the distance goes as the square of the period, the distance goes as the two-thirds power of the period. Roots are the inverses of powers, and the colony’s problems call for them every time we go back from an effect to its geometric cause.

## [tit] Which form to choose {#forme}

The same number has many ways of being written: $\sqrt{50}$, $5\sqrt2$, $50^{1/2}$, $7.07$. None is right in absolute terms. The form with the factor extracted, $5\sqrt2$, serves for adding, because it reveals like radicals. The form with the factor taken inside, $\sqrt{50}$, serves for comparing with other radicals. The form with the exponent, $50^{1/2}$, serves when powers have to be combined, as in Kepler’s law. The decimal form serves for measuring and cutting. Nora sums up the rule in one line of her exercise book: choose the form after reading the question, and approximate last of all.

## What remains {#bilancio}

A root is estimated by enclosing the radicand between perfect squares; two positive radicals are compared by comparing powers. The product and quotient properties hold with non-negative radicands, and the root of a sum cannot be split. Extracting factors reveals like radicals, which are added like monomials. The invariance property requires a non-negative radicand, and justifies writing roots as powers with a fractional exponent. Nora writes Kepler’s law in her exercise book in its two forms, with the root and with the exponent. Before they leave the base of the observatory, Elena asks her to work out the planet’s distance again with the period rounded to 3.8 years, and Nora discovers that the relative error on the distance is about two thirds of the relative error on the period, as the exponent two thirds predicts.

## Check questions {#controllo}

::: esercizio [blocco] Comparing without a calculator [medio]
Put $2\sqrt7$, $3\sqrt3$ and $\sqrt{26}$ in order from the smallest to the greatest.
>>> soluzione
We compare the squares, because the three numbers are positive: $(2\sqrt7)^2=28$, $(3\sqrt3)^2=27$, $(\sqrt{26})^2=26$. The order is $\sqrt{26}<3\sqrt3<2\sqrt7$. Anyone who compares the coefficients, 2 and 3, obtains the wrong order, because the radicands are different.
:::

::: esercizio [blocco] Simplifying and adding [medio]
Work out $\sqrt{48}-\sqrt{27}+2\sqrt{12}$.
>>> soluzione
$\sqrt{48}=4\sqrt3$, $\sqrt{27}=3\sqrt3$, $2\sqrt{12}=4\sqrt3$. The sum is $(4-3+4)\sqrt3=5\sqrt3$. Anyone who adds the radicands, $48-27+12$, applies to the sum a property that holds only for the product.
:::

::: esercizio [blocco] Fractional exponents [medio]
Work out $8^{2/3}$ and $32^{-3/5}$, and explain why the form $(-8)^{1/3}$ is dangerous.
>>> soluzione
$8^{2/3}=(\sqrt[3]8)^2=4$; $32^{-3/5}=1/(\sqrt[5]{32})^3=1/8$. With the negative base $-8$, reading $(-8)^{1/3}$ as a cube root gives $-2$; but the exponent $1/3$ can also be written $2/6$, and $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$. Two ways of writing the same exponent would give two different results: this is why the definition of powers with a fractional exponent is limited to positive bases.
:::
