---
id: m15
titolo: How far a trunk can grow
sottotitolo: [sottotitolo] In front of the trunks of the Silva lapidea Dabe a geologist and a student use fractional exponents to understand how tall a tree of that diameter could have been, why the planet’s gravity counts for little, and how biology measures the energy consumption of animals with a fourth root
tipo: ponte
livello: applica
minuti: 35
luogo: raro:fossili
concetti: powers with rational exponents; scaling laws; square root and nth root; approximation and significant figures
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraph “Powers with rational exponents”; Alfred George Greenhill, Proceedings of the Cambridge Philosophical Society, 1881; Thomas McMahon, Size and shape in biology, Science 179, 1973; Max Kleiber, Body size and metabolism, Hilgardia 6, 1932
c-fr: cbrt(9.81/g)
c-cp: cbrt(1e10/(800*g))
c-hk: 0.79*cbrt(1e10/(800*g))*pow(0.4,2/3)
---
## [tit] The stone trunks {#tronchi}

The Silva lapidea Dabe preserves eight trunks, the longest of 15 metres, broken into sections by fractures in the stone. The wood, quickly buried by mud, was permeated by water rich in silica, which replaced the organic matter cell by cell: the shape of the rings has remained, the material has become quartz. The red and the yellow come from iron oxides, the purple and the black from those of manganese. Those trees were perhaps ancestors of Stylonoella campestris, which still grows on the planet.

Corrado Bentivoglio, the geologist of {{colonia}}, measures the diameter at the base of the longest trunk: about 40 centimetres. Nora Buscaglia asks how tall the tree could have been when it was alive. The fossil trunk is incomplete, and the crown has been lost; but mechanics sets a limit to the height of a stem of that diameter, and the limit is written with a fractional exponent.

## [tit] The limit of instability {#greenhill}

A thin vertical column, loaded by its own weight, stays straight as long as it is short enough. Beyond a certain height a tiny sideways push is enough for it to bend without ever straightening again. This is buckling. In 1881 the English mathematician Alfred George Greenhill calculated the critical height of a solid cylindrical pole, fixed at its base, that bears only its own weight. With $d$ the diameter, $E$ the elastic modulus of the material, $\rho$ the density and $g$ gravity, the result is written
$$h_{\max}\approx0.79\left(\frac{E}{\rho g}\right)^{1/3}d^{2/3}.$$
The formula contains two fractional exponents. The first, one third, says that the material and gravity count through a cube root; the second, two thirds, says that the possible height grows less than proportionally to the diameter. A stem eight times as thick can be only $8^{2/3}=4$ times as tall.

Read backwards, the law says how much a tree must thicken in order to grow in height: $d$ is proportional to $h^{3/2}$. To double the height the diameter must increase by $2^{3/2}=2\sqrt2\approx2.83$ times. This is why very tall trees have such massive trunks.

## [tit] The calculation for the Dabe trunk {#calcolo}

Corrado uses typical values for green wood, which contains a great deal of water: elastic modulus $E\approx10^{10}$ Pa, density $\rho\approx800\ \text{kg/m}^3$. With the planet’s gravity, $g\approx{{g|2}}\ \text{m/s}^2$, the ratio $E/(\rho g)$ is about $1.4\cdot10^6$ m, and its cube root about {{cp|0}} $\text{m}^{1/3}$. For $d=0.4$ m, $d^{2/3}\approx0.543\ \text{m}^{2/3}$, and so
$$h_{\max}\approx0.79\cdot{{cp|0}}\cdot0.543\approx{{hk|0}}\ \text{m}.$$
The units work out: $\text{m}^{1/3}\cdot\text{m}^{2/3}=\text{m}$, a check that with fractional exponents is always worth making.

The result indicates the limit beyond which a stem of that diameter would have bent by itself, and the real tree was certainly shorter. Real trees stay below it with a safety margin, because they also have to withstand the wind and the weight of the crown. In 1973 the American biologist Thomas McMahon compared the formula with the measurements of the largest trees in the United States, collected in a register of champion trees, and found that the height grew with the diameter to the power two thirds, the same as in the formula, staying below the limit by a wide margin. The Dabe trunk therefore belonged to a tree at least 15 metres tall, the length of the fossil, and certainly less than {{hk|0}}.

## [tit] The weight of gravity {#gravita}

Nora asks whether on a planet with a different gravity trees could be much taller. The formula answers with the cube root: $h_{\max}$ is proportional to $g^{-1/3}$. This planet has a gravity about 7% lower than the Earth’s, and a stem of the same diameter can be taller only by a factor $\sqrt[3]{9.81/{{g|2}}}\approx{{fr|3}}$, that is by 2 or 3%. To double the possible height a gravity eight times smaller would be needed. The cube root greatly dampens the differences, and the same holds for the material: a wood twice as stiff allows trees only 26% taller, because $\sqrt[3]2\approx1.26$.

## [tit] A bridge to animal biology {#kleiber}

Fractional exponents appear throughout the biology of size. In 1932 the Swiss animal scientist Max Kleiber, working in California, compared the resting energy consumption of animals of very different masses and found that it grew roughly as the mass to the power three quarters:
$$P\propto M^{3/4}=\left(\sqrt[4]{M}\right)^3.$$
An animal sixteen times as heavy uses about $16^{3/4}=(\sqrt[4]{16})^3=2^3=8$ times as much energy, that is half as much per kilogram of weight. The ratio of consumption to mass decreases as $M^{-1/4}$: a mouse uses, for each gram of its body, far more than an elephant. Kleiber’s law is an empirical regularity, still debated today in its details, and the exponents measured vary a little from one group of animals to another.

Corrado stresses a difference between the two laws. The exponent two thirds of the trees is derived from a mechanical model, with declared hypotheses; Kleiber’s exponent three quarters came from a graph of measurements, and the explanations arrived afterwards. In both cases the fractional exponent condenses into one number the way in which the form of an organism changes with its size.

## [tit] The limits of the law {#limiti}

Greenhill’s formula describes a uniform cylinder, and a real trunk tapers upwards, carries branches and leaves and sways in the wind. Greenhill himself calculated the critical height for tapered columns as well, obtaining different coefficients and the same exponent two thirds. Mechanics, moreover, is only one of the limits. On Earth the tallest trees, some of the Californian redwoods, are a little over 115 metres, and a study published in Nature in 2004 by George Koch and colleagues placed the limit in the transport of water from the roots to the highest leaves, estimating a maximum height of around 120-130 metres. A scaling law answers the question for which it was built, and the complete answer requires a comparison of all the limits at play.

## What remains {#bilancio}

Writing a law as a power with a fractional exponent makes it possible to answer questions of scale at once: how much the height changes if the diameter doubles, how much gravity counts, how much energy a larger animal uses. Calculating with cube and fourth roots requires the same rules as whole powers, valid for positive bases, and a check on the units that follows the same rules. The stone of the Dabe trunks preserves the rings; Greenhill’s formula adds an idea of their height.

## Check questions {#controllo}

::: esercizio [blocco] A thicker trunk [medio]
One stem has a diameter 27 times that of another, of the same wood. How much taller can it be, according to Greenhill’s law?
>>> soluzione
The critical height is proportional to $d^{2/3}$, so the factor is $27^{2/3}=(\sqrt[3]{27})^2=3^2=9$. Anyone who answers 27 treats the height as proportional to the diameter.
:::

::: esercizio [blocco] Gravity and trees [medio]
On a planet with a gravity 27 times smaller than the Earth’s, how much taller could a tree of the same diameter and of the same wood be?
>>> soluzione
The critical height is proportional to $g^{-1/3}$; with $g$ reduced 27 times the factor is $\sqrt[3]{27}=3$. An enormous difference in gravity produces a modest difference in the possible height.
:::

::: esercizio [blocco] Consumption per kilogram [medio]
According to Kleiber’s law, one animal has 81 times the mass of another. How many times as much energy does it use, and how much does it use per kilogram compared with the other?
>>> soluzione
Consumption grows as $M^{3/4}$: $81^{3/4}=(\sqrt[4]{81})^3=3^3=27$ times. Per kilogram the ratio is $27/81=1/3$, that is the larger animal uses one third as much for each kilogram of its body.
:::
