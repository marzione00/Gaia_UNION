---
id: m20
titolo: Problems
sottotitolo: Seventeen problems on three levels, from the fraction of active molecules to Arrhenius plots, from comparisons between two temperatures to the ten-degree rule, from catalysts to stability tests, with the numbers of the plants of {{colonia}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: energy barrier; activation energy; distribution of molecular energies; Arrhenius equation; pre-exponential factor; Arrhenius plot; comparison between two temperatures; ten-degree rule; catalysts; heterogeneous catalysis; enzymes; orders of magnitude
fonti: original problems written for this planet; relations between constants, temperatures and activation energies from P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17D; Book of the galaxy, chapter “Temperature and activation”, exercises
---
## The data {#dati}

In the problems the value 8.314 joules per mole per kelvin is used for the gas constant. The molar thermal energy $RT$ is 2.44 kilojoules per mole at 293 kelvins. The temperature, in the Arrhenius equation, is always in kelvins. Where nothing else is said, the pre-exponential factor is considered independent of temperature in the interval considered.

## How to tackle them {#metodo}

It is best to establish whether one is looking for a ratio between rates, an activation energy or a temperature. For ratios the two-temperature form is used; for activation energies, the slope of a plot or two points; for temperatures, the same formula solved for the unknown. The final check is always the same: an exponent beyond fifty in absolute value indicates a mistake in the units.

## Basic level {#base}

::: esercizio The active fraction [base]
What fraction of molecules gets over a barrier of 45 kilojoules per mole at 298 kelvins?
>>> soluzione
$e^{-45{,}000/(8.314 \times 298)} = e^{-18.2} \approx 1.3 \times 10^{-8}$, that is, one in seventy-seven million.
:::

::: esercizio The two barriers [base]
A reaction has a forward activation energy of 55 and a reverse one of 88 kilojoules per mole. What is the enthalpy of reaction?
>>> soluzione
$55 - 88 = -33$ kilojoules per mole: the reaction is exothermic.
:::

::: esercizio The energy from the slope [base]
An Arrhenius plot has a slope of $-6000$ kelvins. What is the activation energy?
>>> soluzione
$6000 \times 8.314 = 49{,}900$ joules per mole, that is, about 50 kilojoules per mole.
:::

::: esercizio The factor for ten degrees [base]
With $E_a = 40$ kilojoules per mole, by how much does a reaction speed up between 293 and 303 kelvins?
>>> soluzione
$\exp[(40{,}000/8.314)(1/293 - 1/303)] = e^{0.542} = 1.72$ times.
:::

::: esercizio The catalyst and the equilibrium [base]
A catalyst speeds up the forward reaction fifty times. What does it do to the reverse reaction and to the equilibrium constant?
>>> soluzione
It speeds up the reverse one fifty times too; the equilibrium constant, which is their ratio, stays unchanged.
:::

## Intermediate level {#medio}

::: esercizio The jump in temperature [medio]
With $E_a = 60$ kilojoules per mole, at what temperature does a reaction go five times faster than at 293 kelvins?
>>> soluzione
$1/T = 1/293 - (8.314 \times 1.609)/60{,}000 = 3.190 \times 10^{-3}$, that is, $T = 313$ kelvins, twenty degrees more.
:::

::: esercizio Cooling the stock [medio]
With $E_a = 75$ kilojoules per mole, how many times does a reaction slow down in going from 350 to 330 kelvins?
>>> soluzione
$\exp[(75{,}000/8.314)(1/350 - 1/330)] = e^{-1.56} = 0.21$: it slows down 4.8 times.
:::

::: esercizio The energy from two points [medio]
A constant is $2.0 \times 10^{-3}$ per second at 290 kelvins and $6.0 \times 10^{-3}$ at 300. What is the activation energy?
>>> soluzione
$E_a = R\ln 3/(1/290 - 1/300) = 8.314 \times 1.099/(1.149 \times 10^{-4}) \approx 79.5$ kilojoules per mole.
:::

::: esercizio The gain from the catalyst [medio]
A catalyst lowers the barrier by 20 kilojoules per mole. How many times does it speed up the reaction at 300 kelvins?
>>> soluzione
$e^{20{,}000/(8.314 \times 300)} = e^{8.02} \approx 3000$ times.
:::

::: esercizio The surface of the planet [medio]
With $E_a = 55$ kilojoules per mole, how many times slower is a reaction at 250 kelvins than at 300?
>>> soluzione
$\exp[(55{,}000/8.314)(1/250 - 1/300)] = e^{4.41} = 82$: eighty-two times slower.
:::

::: esercizio The rule that is wrong [medio]
With $E_a = 100$ kilojoules per mole at 293 kelvins, by how much does the reaction speed up in ten degrees? Is the doubling rule adequate?
>>> soluzione
$\exp[(100{,}000/8.314)(1/293 - 1/303)] = e^{1.354} = 3.9$ times: the doubling rule underestimates by a factor of two.
:::

::: esercizio The sensitivity per degree [medio]
With $E_a = 70$ kilojoules per mole at 320 kelvins, by what percentage does the constant change for every degree?
>>> soluzione
$\Delta k/k \approx E_a/(RT^2) = 70{,}000/(8.314 \times 320^2) = 0.082$: about eight per cent.
:::

::: esercizio The cycle time [medio]
A cycle lasts twelve hours at 310 kelvins, with $E_a = 65$ kilojoules per mole. How long does it last at 325 kelvins?
>>> soluzione
$\exp[(65{,}000/8.314)(1/310 - 1/325)] = e^{1.164} = 3.2$: the cycle falls to 3.7 hours.
:::

## Advanced level {#avanzato}

::: esercizio The accelerated test [avanzato]
A product loses ten per cent in three months at 45 degrees. With $E_a = 85$ kilojoules per mole, how long does it take to lose ten per cent at 5 degrees?
>>> soluzione
$\ln(k_5/k_{45}) = (85{,}000/8.314)(1/318 - 1/278) = -4.62$, ratio 0.0099: it takes a hundred times as long, that is, about twenty-five years.
:::

::: esercizio Two competing reactions [avanzato]
The reaction wanted has $E_a = 60$ and the side reaction $E_a = 95$ kilojoules per mole. In going from 320 to 340 kelvins, how does the ratio between the two rates change?
>>> soluzione
The one wanted speeds up by $e^{1.325} = 3.76$, the side reaction by $e^{2.098} = 8.15$: the ratio gets worse 2.2 times, that is, the selectivity falls.
:::

::: esercizio Catalyst or heating [avanzato]
A catalyst lowers the barrier by 18 kilojoules per mole. Starting from 300 kelvins with $E_a = 80$ kilojoules per mole, how many degrees of heating would give the same gain?
>>> soluzione
The catalyst gives $e^{18{,}000/(8.314 \times 300)} = e^{7.22} = 1370$. For the same factor: $1/T = 1/300 - (8.314 \times 7.22)/80{,}000 = 2.583 \times 10^{-3}$, that is, $T = 387$ kelvins, eighty-seven degrees more.
:::

::: esercizio The average that deceives [avanzato]
A material is exposed for half the time at 280 and half at 320 kelvins, with $E_a = 70$ kilojoules per mole. Is the average rate greater or smaller than the one calculated at the average temperature of 300 kelvins? By how many times?
>>> soluzione
With respect to 300 kelvins, the constant is 0.13 at 280 and 5.8 at 320: the average is 3.0, against 1 at the average temperature. The average rate is therefore three times greater than the one calculated at the average of the temperatures.
:::
