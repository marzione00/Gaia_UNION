---
id: m02
titolo: The logarithm, the exponent one looks for
sottotitolo: [sottotitolo] Definition, properties, change of base and exponential equations, with the greenhouses’ inverse question and the stars of the observatory
tipo: capitolo
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: definition of logarithm; properties of logarithms; change of base; exponential equations; doubling time; half-life; rule of 70; logarithmic scales (decibels, magnitudes, pH)
fonti: [fonti] Matematica di base, course book (chapter on logarithms and exponential equations); N. R. Pogson, Magnitudes of thirty-six of the minor planets, Monthly Notices of the Royal Astronomical Society 17 (1856); IAU, nominal value of the apparent magnitude of the Sun
c-m0: 40
c-q: 1.3
c-target: 1000
c-ratio: target/m0
c-n: ln(ratio)/ln(q)
c-t2: ln(2)/ln(q)
c-r70: 70/30
c-t2s: ln(2)/ln(1.03)
c-r70s: 70/3
c-xb: ln(3)/(ln(3)-ln(2))
c-msun: -26.74-2.5*log10(flux)
c-pog: 100^(1/5)
c-lg2: log10(2)
c-lg3: log10(3)
c-lg6: log10(6)
---
## [tit] The inverse question {#inversa}

The first field chapter of this planet described the growth of the algae in the greenhouse with the formula $m(n) = {{m0}} \cdot {{q|1}}^n$ grams, where $n$ is the number of days. The formula answers questions of the type: how much mass will there be in $n$ days’ time? Lina Ostrova, the colony’s agronomist, also needs to answer the opposite question: in how many days will the tank contain a kilogram of algae, the quantity needed to start a new culture? We have to solve

$${{m0}} \cdot {{q|1}}^n = {{target}} \qquad\text{that is}\qquad {{q|1}}^n = {{ratio}} .$$

The unknown is in the exponent. None of the operations of elementary arithmetic isolates it: dividing is not enough, nor is taking a root. We need a new operation, which starting from the result of a power and from its base gives back the exponent. This operation is called the logarithm, and its name, coined at the beginning of the seventeenth century by John Napier, comes from Greek and means more or less “number of the ratio”.

## [tit] The definition {#definizione}

::: definizione [blocco] Logarithm
Given two positive numbers $a$ and $b$, with $a \neq 1$, the logarithm to base $a$ of $b$ is the exponent $x$ to which $a$ must be raised to obtain $b$:
$$\log_a b = x \quad\Longleftrightarrow\quad a^x = b .$$
:::

Some examples make the definition concrete. $\log_2 8 = 3$, because $2^3 = 8$. $\log_{10} 1000 = 3$, because $10^3 = 1000$. $\log_{10} 0.01 = -2$, because $10^{-2} = 0.01$. $\log_5 \sqrt5 = 1/2$, because $5^{1/2} = \sqrt5$. For any base, $\log_a 1 = 0$ and $\log_a a = 1$.

The conditions on the base and on the argument are not arbitrary. The base must be positive because powers with a real exponent are defined only for positive bases; it must be different from 1 because the powers of 1 always equal 1 and would not allow us to obtain other numbers. The argument $b$ must be positive because a power of a positive base is always positive: there is no exponent that gives zero or a negative number. The logarithm of zero and that of a negative number do not exist.

Two bases are used most. The logarithm to base 10, or decimal logarithm, is often written $\log$ or $\mathrm{Lg}$ and is suited to counting orders of magnitude. The logarithm to base $e$, a number close to 2.718 that the third field chapter presents in full, is called the natural logarithm and is written $\ln$. Calculators have both keys.

## [tit] The properties {#proprieta}

Since the logarithm is an exponent, its properties are the properties of powers read backwards. If $x = a^u$ and $y = a^v$, the product $xy = a^{u+v}$ has as its exponent the sum of the exponents. In terms of logarithms:

::: legge [blocco] Properties of logarithms
For $x, y > 0$, a base $a > 0$ different from 1 and any real number $k$:
$$\log_a(xy) = \log_a x + \log_a y, \qquad \log_a\frac{x}{y} = \log_a x - \log_a y, \qquad \log_a x^k = k\log_a x .$$
:::

The first property is the one that made logarithms famous. It turns a multiplication into an addition: to multiply two large numbers it is enough to add their logarithms, read from a table, and to look in the table for the number whose logarithm is the sum. For almost three centuries astronomers, navigators and engineers multiplied like this; the module on the history of logarithms and the one on the slide rule tell how.

The third property makes it possible to bring an exponent out of the logarithm, and it is the one needed for solving equations with the unknown in the exponent. The “Proof” module of this planet derives the three properties with every step.

::: errore [blocco] The logarithm of a sum
There is no simple rule for $\log_a(x + y)$. In particular $\log_a(x + y) \neq \log_a x + \log_a y$: for example $\log_{10}(10 + 10) = \log_{10} 20 \approx 1.30$, while $\log_{10} 10 + \log_{10} 10 = 2$. The logarithm turns products into sums, never sums into products.
:::

## [tit] Changing base {#base}

Calculators give logarithms to base 10 and to base $e$. To calculate a logarithm to another base we use the change of base formula:

$$\log_a b = \frac{\log_c b}{\log_c a},$$

valid for any admissible base $c$. The formula is derived from the third property: if $x = \log_a b$, then $a^x = b$; applying $\log_c$ to both sides we have $x\log_c a = \log_c b$, and dividing we obtain the formula. For example $\log_2 10 = \log_{10} 10/\log_{10} 2 = 1/{{lg2|4}} \approx 3.32$: it takes about 3.32 doublings to multiply by ten.

The formula also shows that logarithms to different bases are proportional to one another: changing base is equivalent to multiplying all the logarithms by the same constant. This is why the choice of the base is a matter of convenience, like the choice of a unit of measurement.

## [tit] Solving exponential equations {#equazioni}

Let us go back to the tank. The equation ${{q|1}}^n = {{ratio}}$ is solved by applying a logarithm, to any base, to both sides:

$$n\,\ln {{q|1}} = \ln {{ratio}} \qquad\Longrightarrow\qquad n = \frac{\ln {{ratio}}}{\ln {{q|1}}} \approx {{n|2}} .$$

The tank will contain a kilogram of algae after a little more than twelve days, if the growth keeps its pace. The same method solves every equation in which the unknown appears in a single exponent. When the unknown appears in several exponents with different bases, as in $2^x = 3^{x-1}$, we apply the logarithm and obtain an equation of the first degree:

$$x\ln 2 = (x - 1)\ln 3 \qquad\Longrightarrow\qquad x = \frac{\ln 3}{\ln 3 - \ln 2} \approx {{xb|3}} .$$

Some equations can be solved without a calculator, by rewriting the two sides as powers of the same base. For example $3^{x-1} = 27$ becomes $3^{x-1} = 3^3$, and equating the exponents $x = 4$. The method works because the exponential function is injective: two powers of the same base are equal only if their exponents are.

## [tit] The graph of the logarithm {#grafico}

Since the logarithm to base $a$ is the inverse function of the exponential with base $a$, its graph is obtained from that of $a^x$ by swapping the roles of the axes, that is by symmetry about the bisector of the first and third quadrants. The properties of the exponential translate one by one. The exponential passes through $(0; 1)$, the logarithm through $(1; 0)$. The exponential is defined for every real number and takes only positive values; the logarithm is defined only for positive numbers and takes every real value. The exponential with a base greater than 1 has the horizontal axis as an asymptote towards the left; the logarithm has the vertical axis as an asymptote downwards, because when the argument approaches zero the logarithm becomes negative and large in absolute value.

The most important difference concerns the speed of growth. The exponential grows faster than any power; the logarithm grows more slowly than any power, however small the exponent. In passing from a thousand to a million, the decimal logarithm goes only from 3 to 6. This slowness is the reason why logarithmic scales compress enormous intervals into a few manageable numbers: the same property that makes them useful also makes them misleading, as the dialogue of this planet discusses.

## [tit] Logarithms and information {#informazione}

The logarithm to base 2 has a meaning that closely concerns the colony’s communications. To identify one object among $N$ possible ones with yes-or-no questions, each of which halves the possibilities, about $\log_2 N$ questions are needed. To choose one message among 1024 possible ones 10 binary answers are enough, because $2^{10} = 1024$; for a message among a million about 20 are needed. The number $\log_2 N$ is the quantity of information, measured in bits, contained in the choice of one among $N$ equally probable messages.

The colony’s station transmits the sensor data to the ship in orbit every day. If a sensor can give 4096 different readings, each measurement carries $\log_2 4096 = 12$ bits of information. Doubling the precision of the sensor, that is the number of distinguishable readings, adds only one bit per measurement: another example of how the logarithm turns multiplications into additions.

## [tit] Doubling times, halving times and the rule of 70 {#tempi}

The doubling time of a growth with factor $q$ per period is the solution of $q^{t} = 2$:

$$t_2 = \frac{\ln 2}{\ln q} .$$

For the algae, with $q = {{q|1}}$, we obtain $t_2 \approx {{t2|2}}$ days. In the same way the halving time of a decay with factor $q < 1$ is $\ln(1/2)/\ln q = \ln 2/\ln(1/q)$.

For small rates there is a much-used shortcut. If the factor is $q = 1 + r$ with small $r$, the approximation $\ln(1 + r) \approx r$ holds, which the third field chapter justifies. So $t_2 \approx \ln 2/r \approx 0.693/r$. Expressing the rate as a percentage, the doubling time is about 70 divided by the percentage rate: this is the rule of 70. With a rate of 3% a year the exact doubling time is {{t2s|2}} years and the rule gives {{r70s|2}}: an excellent approximation. With the algae’s 30% a day the rule would give {{r70|2}} days, against the exact {{t2|2}}: for large rates the rule underestimates the doubling time, because the approximation $\ln(1 + r) \approx r$ gets worse.

## [tit] The logarithm as a measure of orders of magnitude {#ordini}

The decimal logarithm of a number says, in essence, how many digits it has. A number between 1000 and 9999 has a logarithm between 3 and 4; a number between 0.01 and 0.1 has a logarithm between $-2$ and $-1$. For this reason, when a quantity varies over many orders of magnitude, it is convenient to represent it by its logarithm: we obtain a scale in which each step corresponds to multiplication by a fixed factor.

The observatory of the area uses a scale of this type, the magnitude of stars. In 1856 the English astronomer Norman Pogson proposed defining the difference in magnitude between two stars so that a difference of five magnitudes would correspond exactly to a ratio of 100 in their luminous fluxes. One magnitude therefore corresponds to a ratio of $100^{1/5} \approx {{pog|3}}$, and the relation between magnitudes and fluxes is

$$m_1 - m_2 = -2.5\,\log_{10}\frac{F_1}{F_2} .$$

The minus sign reflects an ancient convention: the brightest stars have the smallest magnitude. From the Earth the Sun has an apparent magnitude of about $-26.74$. The star of {{pianeta}} sends the planet a flux {{flux|2}} times the one the Sun sends the Earth, so seen from the planet it has magnitude $-26.74 - 2.5\log_{10}{{flux|2}} \approx {{msun|2}}$: it is brighter than the Sun seen from the Earth, because the planet orbits very close to it.

Other logarithmic scales are met in all the sciences: decibels for the intensity of sounds, pH for acidity, the magnitude of earthquakes. The “Dialogue” module of this planet discusses their advantages and traps.

::: sintesi [blocco] What to take away
- $\log_a b$ is the exponent to be given to $a$ to obtain $b$; it exists only for $b > 0$, $a > 0$, $a \neq 1$.
- The logarithm turns products into sums, quotients into differences, powers into products; for sums there is no rule.
- $\log_a b = \log_c b/\log_c a$: different bases differ by a constant factor.
- An equation with the unknown in the exponent is solved by applying a logarithm to both sides; the doubling time is $\ln 2/\ln q$, about 70 divided by the percentage rate for small rates.
:::

## Check questions {#controllo}

::: esercizio [blocco] Logarithms in your head [base]
Work out without a calculator $\log_3 81$, $\log_{10} 0.001$, $\log_4 2$ and $\log_2 \frac18$.
>>> soluzione
$\log_3 81 = 4$, because $3^4 = 81$; $\log_{10} 0.001 = -3$; $\log_4 2 = 1/2$, because $4^{1/2} = 2$; $\log_2 \frac18 = -3$, because $2^{-3} = \frac18$. In every case it is best to ask to which exponent the base has to be raised.
:::

::: esercizio [blocco] Multiplying with the tables [medio]
Knowing that $\log_{10} 2 \approx {{lg2|4}}$ and $\log_{10} 3 \approx {{lg3|4}}$, work out $\log_{10} 6$, $\log_{10} 1.5$ and $\log_{10} 8$ without a calculator.
>>> soluzione
$\log_{10} 6 = \log_{10} 2 + \log_{10} 3 \approx {{lg6|4}}$; $\log_{10} 1.5 = \log_{10} 3 - \log_{10} 2 \approx 0.1761$; $\log_{10} 8 = 3\log_{10} 2 \approx 0.9031$. These are exactly the sums that users of the tables used to do.
:::

::: esercizio [blocco] The faintest star [medio]
One star has magnitude 6 and another magnitude 1. How many times as bright is the second? And if the difference were 7.5 magnitudes?
>>> soluzione
By definition five magnitudes correspond to a ratio of 100. With 7.5 magnitudes the ratio is $100^{7.5/5} = 100^{1.5} = 1000$.
:::
