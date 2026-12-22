---
id: m16
titolo: Summary of exponentials and logarithms
sottotitolo: [sottotitolo] Formulas, definitions, map of the concepts and traps on one page
tipo: sintesi
livello: base
minuti: 15
luogo: base
concetti: properties of powers; exponential function and its graph; definition of logarithm; properties of logarithms; change of base; doubling time; the number e and continuous growth; logarithmic scales (decibels, magnitudes, pH)
fonti: [fonti] Matematica di base, course book; unit “Exponentials and logarithms” of the guided path
c-Mm: 0.387*0.044+0.613*0.028
c-H: 8.314*T/(Mm*g)
c-q3: 1.3
c-m7: 40*q3^7
c-n5: ln(5000/40)/ln(q3)
c-hp: H*ln(2)
---
## [tit] The formulas {#formule}

| Topic | Formula |
|---|---|
| Product and quotient of powers | $a^m a^n = a^{m+n}$, $\;a^m/a^n = a^{m-n}$ |
| Power of a power | $(a^m)^n = a^{mn}$ |
| Zero, negative, fractional exponent | $a^0 = 1$, $\;a^{-n} = 1/a^n$, $\;a^{m/n} = \sqrt[n]{a^m}$ |
| Exponential growth | $N(t) = N_0 q^t = N_0 e^{kt}$, $\;q = 1 + r$, $\;k = \ln q$ |
| Definition of logarithm | $\log_a b = x \iff a^x = b$ |
| Properties of logarithms | $\log(xy) = \log x + \log y$, $\;\log(x/y) = \log x - \log y$, $\;\log x^k = k\log x$ |
| Change of base | $\log_a b = \log_c b/\log_c a$ |
| Doubling time | $t_2 = \ln 2/\ln q \approx 70/r\%$ |
| Halving time | $t_{1/2} = \ln 2/\ln(1/q)$ |
| Number $e$ | $e = \lim_{n\to\infty}(1 + 1/n)^n \approx 2.71828$ |
| Isothermal atmosphere | $p = p_0 e^{-h/H}$, $\;H = RT/(Mg)$ |
| Beer–Lambert law | $I = I_0 e^{-\tau}$ |
| Logistic model | $N(t) = K/\left(1 + \frac{K - N_0}{N_0}e^{-rt}\right)$ |

## [tit] The ideas in a few lines {#idee}

In linear growth the same quantity is added at equal intervals; in exponential growth we multiply by the same factor. A phenomenon is exponential when its variation is proportional to the quantity present: algae, radioactive nuclei, air pressure at altitude, light in dust. The logarithm answers the inverse question of the power, that is which exponent gives a certain result, and turns products into sums. The number $e$ is the natural base of continuous growth. No growth is exponential for ever: resources, small numbers and changes in conditions slow it down.

## [tit] The numbers of {{pianeta}} {#numeri}

- Pressure at the surface: about {{pPa|0}} Pa; scale height of the atmosphere: about {{H|0}} m.
- Algae of the greenhouses: growth of 30% a day, doubling time of about 2.6 days.
- Star seen from the planet: flux {{flux|2}} times that of the Sun on the Earth, magnitude about 0.7 brighter.

## [tit] Three questions and the method for each {#domande}

Almost all the problems of this planet come down to one of three questions. Recognising which one is being asked makes it possible to choose the tool at once.

**How much does it become?** We know the initial quantity, the factor per interval and the number of intervals; we look for the final quantity. A power is enough. Forty grams of algae that grow by 30% a day become, after a week, $40 \cdot 1.3^7 \approx {{m7|0}}$ grams. No logarithm is needed.

**When does it get there?** We know the initial quantity, the factor and the final quantity; we look for the time. The unknown is in the exponent and we need the logarithm. The same algae exceed five kilograms when $1.3^n = 125$, that is after $n = \ln 125/\ln 1.3 \approx {{n5|1}}$ days. The same scheme answers questions such as “at what height is the pressure halved?”: with the scale height of {{pianeta}} the answer is $H\ln 2 \approx {{hp|0}}$ metres.

**At what pace?** We know two measurements and the interval between them; we look for the factor or the doubling time. We work out the ratio, take its root with index equal to the number of intervals to obtain the unit factor, and the logarithm of the factor gives the continuous rate. It is the calculation of the tank diary, where two weighings two days apart are enough for a first prediction.

A fourth question, less frequent, concerns comparison: when does one growth overtake another? We write the inequality between the two expressions, divide the two sides so as to collect the factors into a single power, and apply the logarithm, remembering to reverse the direction if the base is less than 1.

## [tit] The map of the concepts {#mappa}

1. **Powers and exponents** (chapter “Growing by multiplication”): from the repeated product to real exponents.
2. **Exponential function**: equal steps, equal factors; constant doubling time.
3. **Logarithm** (chapter “The logarithm, the exponent we are looking for”; proofs): definition, properties, change of base, equations.
4. **The number e and continuous growth** (chapter on the number $e$): compound interest, slope, atmosphere, light.
5. **Data and graphs** (greenhouse register, radioactive dice, diary): constant ratios, semi-logarithmic graphs.
6. **Logarithmic scales** (dialogue): magnitudes, decibels, pH.
7. **History and instruments** (tables of Napier and Briggs, slide rule).
8. **Applications and limits** (leak in the dome, supplies of the colony, bridge between disciplines, limits of the model).

## [tit] The traps {#trappole}

- Adding successive percentages instead of multiplying the factors.
- Believing that after two halving times nothing is left.
- Writing $\log(x + y) = \log x + \log y$.
- Working out the logarithm of zero or of a negative number.
- Reading a logarithmic axis as a linear axis.
- Extrapolating exponential growth beyond the limits of the resources.

## [tit] Check question {#controllo}

::: esercizio [blocco] One line for recognising [base]
How do we recognise, from a table of measurements made at equal intervals, whether a growth is linear or exponential?
>>> soluzione
We work out the differences and the ratios between successive measurements: if the differences are constant the growth is linear, if the ratios are it is exponential.
:::

::: esercizio [blocco] Which question? [base]
For each problem say whether it asks “how much does it become”, “when does it get there” or “at what pace”: a) after how many years a quarter of the potassium-40 of a lava is left; b) how much light passes through a layer of dust of optical depth 2; c) what is the growth rate of a culture that goes from 12 to 30 grams in three days.
>>> soluzione
a) “When does it get there”: two half-lives, obtained with the logarithm. b) “How much does it become”: the fraction transmitted is $e^{-2} \approx 0.14$. c) “At what pace”: the daily factor is $(30/12)^{1/3} \approx 1.36$, that is a growth of about 36% a day.
:::
