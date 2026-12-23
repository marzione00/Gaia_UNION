---
id: m19
titolo: Summary of temperature and activation
sottotitolo: The barrier and the activated complex, the fraction of molecules that gets over it, the Arrhenius equation with its plot and its two-temperature form, catalysts in their three families, with the links between the modules of {{pianeta}} and the mistakes that come back most often
tipo: sintesi
livello: base
minuti: 25
luogo: minore:affioramento, minore:cippo
concetti: energy barrier; activated complex; activation energy; distribution of molecular energies; Arrhenius equation; pre-exponential factor; Arrhenius plot; comparison between two temperatures; ten-degree rule; catalysts; homogeneous catalysis; heterogeneous catalysis; enzymes; intermediates and transition states
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 17D and 18C; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 4; Book of the galaxy, chapter “Temperature and activation”, summary
---
## What it brings together {#riunisce}

The modules of {{pianeta}} have followed a single question in many places: why temperature changes the rate of a reaction so much, and what can be done when the temperature cannot be raised. The question holds for the colony’s heated reactors, for the four flasks in the greenhouses, for the lighthouse stock kept in the cold, for the tanks of the mine and for the petrified trunks that have lasted for millions of years. On an outcrop beside a boundary stone, along the path to the observatory, somebody has carved the sentence that in the laboratory is repeated as a rule: the barrier stays, what changes is who can climb over it.

## The barrier {#barriera}

Between reactants and products there is a maximum of energy, and its height from the reactants is the activation energy. On the top stands the activated complex, which lasts for the time of one vibration and cannot be isolated. The difference between the barriers in the two directions is the enthalpy of reaction.

The fraction of molecules with enough energy is $e^{-E_a/RT}$, where $RT$ is the molar thermal energy, 2.44 kilojoules per mole at twenty degrees. Heating shifts the average of the energies little and the tail a great deal, and this is why temperature is the most powerful factor in kinetics.

## The equation {#equazione}

$$k = A\,e^{-E_a/RT} , \qquad \ln k = \ln A - \frac{E_a}{R}\cdot\frac{1}{T} , \qquad \ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$

The graph of $\ln k$ against $1/T$ is a straight line of slope $-E_a/R$; the two-temperature form eliminates the pre-exponential factor and is the one used in the sums. The temperature is always in kelvins.

The ten-degree rule, that is, the doubling of the rate every ten degrees, corresponds to an activation energy of about fifty kilojoules per mole around room temperature; the same jump is worth more in the cold than in the warm.

## Catalysts {#catalizzatori}

A catalyst opens a path with a lower barrier, speeds up the two directions of the reaction to the same extent, leaves the enthalpy and the position of the equilibrium unchanged and is found intact at the end. The gain is $e^{\Delta E_a/RT}$, and it is greater at low temperature.

Homogeneous catalysis has perfect contact and difficult separation; heterogeneous catalysis the opposite, and it works only on the surface. Enzymes are selective catalysts that stabilise the transition state, and reach enormous accelerations at room temperature. Every catalyst has a lifetime, limited by poisoning, sintering and fouling.

## The mistakes that come back {#errori}

There are six, in the modules of {{pianeta}}. Using degrees Celsius in the equation. Confusing the activation energy with the enthalpy of reaction. Believing that a catalyst shifts the equilibrium. Applying the ten-degree rule to any reaction. Extrapolating an Arrhenius straight line far outside the interval measured. Optimising a temperature by looking only at the reaction wanted, forgetting the side reactions.

## Links {#collegamenti}

The first module built the barrier and the active fraction, the second the equation and its plot, the third the catalysts. The experiment in the greenhouses and the report from the mine measured activation energies; the probe’s data showed a curved plot and its meaning; the estimate of the chimneys applied the exponential to the hours of a day; the bridge of the fossils took the same mathematics to the preservation of foods, medicines and ancient remains; the module on the limits said where the equation bends. There are two links with other units: the rate of reaction and the orders are the subject of the previous planet, and chemical equilibrium, with its constant that is the ratio between two rate constants, that of the next planet.

## A guided example {#esempio}

A reaction has $E_a = 72$ kilojoules per mole and at 300 kelvins a cycle time of eight hours. At what temperature does the cycle last two hours? A factor of four is needed, so $\ln 4 = 1.386 = (72{,}000/8.314)(1/300 - 1/T)$, from which $1/T = 3.173 \times 10^{-3}$ and $T = 315$ kelvins: fifteen degrees more. A catalyst that lowered the barrier by ten kilojoules per mole would give, at 300 kelvins, a factor of $e^{10{,}000/(8.314 \times 300)} = 55$: a cycle of nine minutes.

## The numbers to remember {#numeri}

The molar thermal energy, 2.44 kilojoules per mole at twenty degrees; the factor of two every ten degrees for barriers of fifty kilojoules per mole; the sensitivity of about eight per cent per degree with barriers of sixty kilojoules per mole at three hundred kelvins; the factor of almost five hundred for a lowering of fifteen kilojoules per mole at room temperature.

## How to check a result {#controllo}

Four quick checks, which the modules have used several times.

The units of the temperature: always kelvins. An enormous result or a division by zero point to degrees Celsius.

The order of magnitude of the exponent: in chemical reactions it is almost always between minus fifty and plus fifty. Beyond that, there is a mistake.

The direction: on heating the rate grows, and a catalyst makes it grow; a result that goes in the opposite direction needs an explanation, like the fast exothermic equilibrium in the module on the limits.

The order of magnitude of the factor: for differences of ten degrees the factors are between 1.3 and 5; for differences of fifty degrees, between 10 and 1000. A factor of a million for twenty degrees is a mistake in the calculation.

## The two levers {#leve}

The thread that holds together the modules of {{pianeta}} can be summed up in two levers, and it is what Ingvild asks the class to remember even a year from now.

The first lever is temperature. It costs energy, acts on all reactions together, is adjusted continuously and its effect is calculated with the Arrhenius equation. It pays where there is energy, where there are few side reactions and where the material withstands the heat.

The second lever is the catalyst. It costs a preparation and some maintenance, acts on one reaction only, is chosen instead of adjusted and its effect depends on the barrier it lowers. It pays where energy is expensive, where selectivity matters and where the reaction has to take place at temperatures that cannot be raised.

On {{pianeta}}, with {{Tc|0}} degrees outside and energy arriving from a distant star, the second lever is worth more than the first, and it is the reason why the catalyst laboratory has priority for funds. The students notice however that all the decisions told in the modules have chosen a combination of the two, instead of one alone.

## Questions {#esercizi}

::: esercizio The path of the calculation [base]
With $E_a = 55$ kilojoules per mole, how many times does a reaction speed up in going from 280 to 300 kelvins?
>>> soluzione
$\ln(k_2/k_1) = (55{,}000/8.314)(1/280 - 1/300) = 1.575$, so the ratio is 4.8.
:::

::: esercizio Heating or catalysing [base]
A catalyst lowers the barrier by 12 kilojoules per mole at 300 kelvins. To how many degrees of heating is it equivalent, with $E_a = 70$ kilojoules per mole?
>>> soluzione
The catalyst gives a factor of $e^{12{,}000/(8.314 \times 300)} = 124$. For the same factor by heating: $1/T = 1/300 - (8.314 \times 4.82)/70{,}000 = 2.761 \times 10^{-3}$, that is, $T = 362$ kelvins, sixty-two degrees more.
:::

::: esercizio The check on the units [base]
A calculation gives an acceleration factor of $10^{18}$ for a jump from 20 to 30 degrees. Which check reveals the mistake?
>>> soluzione
The order of magnitude: for ten degrees the factors are between 1.3 and 5. The mistake is almost certainly the temperature in degrees Celsius instead of in kelvins.
:::
