---
id: m18
titolo: Problem bank on exponentials and logarithms
sottotitolo: [sottotitolo] Eighteen problems on three levels, with the data of {{pianeta}} and full solutions
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: properties of powers; growth factor and percentage rate; doubling time; definition of logarithm; properties of logarithms; exponential equations; the number e and continuous growth; radioactive decay and dating; exponential atmosphere and scale height; logarithmic scales (decibels, magnitudes, pH)
fonti: [fonti] Matematica di base, course book; National Nuclear Data Center, data on potassium-40 and carbon-14; I. Newton, Scala graduum caloris, Philosophical Transactions 22 (1701), for the law of cooling
c-Mm: 0.387*0.044+0.613*0.028
c-H: 8.314*T/(Mm*g)
c-p1: pPa*exp(-1000/H)
c-hh: H*ln(10)
c-tK: 1.248
c-age: tK*ln(1/0.7)/ln(2)
c-tr: 3*ln(2)/ln(1.18)
c-xp: ln(5)/ln(1.5)
c-kk: ln(2)/5730
c-c14: 100*exp(-kk*2000)
c-mag: 2.5*log10(flux)
---
## [tit] How to use the bank {#uso}

The problems are divided into three levels. The basic ones require a definition or a property; the intermediate ones an equation or a model; the advanced ones a longer argument or the criticism of a model. It is best to write your own solution before opening the one proposed, and to compare the steps as well as the result.

## Basic level {#base}

::: esercizio [blocco] Powers in your head [base]
Work out without a calculator: $2^{-3}$, $27^{2/3}$, $(\frac{1}{4})^{-1/2}$, $10^{0}$.
>>> soluzione
$2^{-3} = 1/8$; $27^{2/3} = (\sqrt[3]{27})^2 = 3^2 = 9$; $(1/4)^{-1/2} = 4^{1/2} = 2$; $10^0 = 1$. In every case it is best first to turn the negative exponent into a reciprocal and the fractional exponent into a root.
:::

::: esercizio [blocco] The factor of a percentage [base]
Write the multiplicative factor corresponding to an increase of 7%, to a decrease of 15% and to an increase of 120%.
>>> soluzione
1.07; 0.85; 2.20. An increase of 120% means adding 1.2 times the initial value, and so multiplying it by 2.2.
:::

::: esercizio [blocco] Logarithms from the definition [base]
Work out $\log_2 64$, $\log_{10} 0.0001$, $\log_9 3$, $\ln e^5$.
>>> soluzione
6, because $2^6 = 64$; $-4$, because $10^{-4} = 0.0001$; $1/2$, because $9^{1/2} = 3$; 5, because the natural logarithm is the inverse of $e^x$.
:::

::: esercizio [blocco] An equation with the same base [base]
Solve $5^{2x - 1} = 125$.
>>> soluzione
$125 = 5^3$, so $2x - 1 = 3$ and $x = 2$. Two powers of the same base, positive and different from 1, are equal only if their exponents are.
:::

::: esercizio [blocco] The doubling time with the rule of 70 [base]
A colony of bacteria grows by 35% an hour. Estimate the doubling time with the rule of 70 and work it out exactly. Why do the two values differ?
>>> soluzione
Rule of 70: about 2 hours. Exact value: $\ln 2/\ln 1.35 \approx 2.31$ hours. The rule underestimates because it uses $\ln(1 + r) \approx r$, good only for small rates.
:::

::: esercizio [blocco] Ratios and differences [base]
The measurements 12, 18, 27, 40.5 were made every day. What kind of growth do they describe?
>>> soluzione
Constant ratios, 1.5: exponential growth with a rate of 50% a day.
:::

## [tit] Intermediate level {#intermedio}

::: esercizio [blocco] An equation with different bases [medio]
Solve $1.5^x = 5$ and check the result.
>>> soluzione
$x = \ln 5/\ln 1.5 \approx {{xp|3}}$. Check: $1.5^{3.97}$ is close to 5, because $1.5^4 = 5.0625$.
:::

::: esercizio [blocco] Three times as many [medio]
A population grows by 18% every three years. In how many years does it triple? And double?
>>> soluzione
The factor per year is $1.18^{1/3}$. It triples when $1.18^{t/3} = 3$, that is $t = 3\ln 3/\ln 1.18 \approx 19.9$ years; it doubles in $3\ln 2/\ln 1.18 \approx {{tr|1}}$ years.
:::

::: esercizio [blocco] Pressure at altitude [medio]
With the scale height of the atmosphere of {{pianeta}}, about {{H|0}} m, work out the pressure at 1000 m above the plain, where it is {{pPa|0}} Pa. At what height is the pressure a tenth of that on the plain?
>>> soluzione
$p = p_0 e^{-1000/H} \approx {{p1|0}}$ Pa. The pressure is a tenth when $e^{-h/H} = 0.1$, that is $h = H\ln 10 \approx {{hh|0}}$ m, a little more than seventeen kilometres.
:::

::: esercizio [blocco] Dating a lava [medio]
In a crystal of one of the planet’s lavas 70% of the initial potassium-40 is left. With a half-life of {{tK|3}} billion years, how old is the lava?
>>> soluzione
$t = t_{1/2}\ln(1/0.7)/\ln 2 \approx {{age|3}}$ billion years, that is about 640 million years.
:::

::: esercizio [blocco] Carbon-14 [medio]
Carbon-14 has a half-life of about 5730 years. What percentage of it is left in a sample of wood 2000 years old?
>>> soluzione
$k = \ln 2/5730$ per year; after 2000 years $e^{-2000k} \approx {{c14|1}}\%$ is left. Carbon-14 is suited to dating organic materials up to a few tens of thousands of years old, while potassium-40 serves for rocks of millions and billions of years.
:::

::: esercizio [blocco] The magnitude of the star [medio]
The star of {{pianeta}} sends the planet a flux {{flux|2}} times that of the Sun on the Earth. By how many magnitudes is it brighter, seen from the planet, than the Sun seen from the Earth?
>>> soluzione
$\Delta m = -2.5\log_{10}{{flux|2}} \approx -{{mag|2}}$: it is brighter by about {{mag|2}} magnitudes.
:::

## Advanced level {#avanzato}

::: esercizio [blocco] An inequality [avanzato]
For which values of $n$ does the mass of the algae, $40 \cdot 1.3^n$ grams, exceed 5 kilograms?
>>> soluzione
We require $1.3^n > 125$. Since the natural logarithm is increasing, the inequality is preserved when we apply it: $n\ln 1.3 > \ln 125$, and dividing by $\ln 1.3$, which is positive, $n > 18.4$. With a base less than 1 the logarithm of the base would be negative and the direction of the inequality would have to be reversed.
:::

::: esercizio [blocco] Two cultures [avanzato]
One culture starts from 100 g and grows by 20% a day; another starts from 400 g and grows by 10% a day. After how many days does the first exceed the second?
>>> soluzione
We require $100 \cdot 1.2^n > 400 \cdot 1.1^n$, that is $(1.2/1.1)^n > 4$, so $n > \ln 4/\ln(12/11) \approx 15.9$. From the sixteenth day the first culture is larger.
:::

::: esercizio [blocco] The logarithm of a long product [avanzato]
Prove that $\log_2(1 \cdot 2 \cdot 4 \cdot 8 \cdots 2^{10}) = 55$.
>>> soluzione
The logarithm of the product is the sum of the logarithms: $0 + 1 + 2 + \dots + 10 = 55$. The product therefore equals $2^{55}$, a number with seventeen digits.
:::

::: esercizio [blocco] The cooling of the module [avanzato]
During the night the heating of a module breaks down. The difference between the internal and the external temperature goes from 40 to 34 degrees in one hour. After how many hours will the difference have halved? What assumptions are you making?
>>> soluzione
With the law of cooling, $D = D_0 e^{-t/\tau}$ and $\tau = -1/\ln(34/40) \approx 6.15$ hours. The difference is halved after $\tau\ln 2 \approx 4.3$ hours. We assume that the external temperature stays constant and that the module loses heat in proportion to the difference in temperature.
:::

::: esercizio [blocco] Criticism of a prediction [avanzato]
A colonist maintains that, since the number of greenhouses has doubled in the last five years, in fifteen years’ time there will be eight times as many greenhouses as today. Assess the argument.
>>> soluzione
The argument correctly applies the mathematics of a constant doubling time: three doublings in fifteen years give a factor of 8. The weak point is the assumption: nothing guarantees that the doubling will continue, and the growth of the greenhouses depends on water, energy and people, which have limits. An honest prediction would present the factor of 8 as an upper limit, valid only if the conditions of the last five years remain the same.
:::

::: esercizio [blocco] The bit and the million [avanzato]
How many bits are needed to distinguish between a million equally probable messages? How many more are needed to distinguish between two million?
>>> soluzione
$\log_2 10^6 \approx 19.9$, so 20 bits. For two million just one more is needed, because doubling the number of messages adds $\log_2 2 = 1$ bit.
:::
