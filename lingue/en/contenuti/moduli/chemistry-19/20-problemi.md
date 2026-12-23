---
id: m20
titolo: Problems of the planet
sottotitolo: Eighteen exercises on equilibrium, constant, quotient and calculations
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: equilibrium constant; reaction quotient; table of quantities; pressure constant; heterogeneous equilibrium; standard Gibbs energy of reaction; conversion; small-term approximation; combined constant
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 15-1 to 15-5 and 13-5; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998; Book of the galaxy, chapter “Chemical equilibrium”, section “Exercises”
c-pco2: pBar*co2
---

## How to use these problems {#uso}

The first six require writing expressions and applying the rules of combination, the next seven ask for calculations of composition, the last five ask you to link equilibrium to thermodynamics and to discuss real cases.

The planet’s data recur in several problems: the total pressure is {{pBar|3}} bars, the partial pressure of carbon dioxide {{pco2|3}} bars, the average temperature {{Tc|1}} degrees and gravity {{g|2}} metres per second squared. Where it is needed, the gas constant is taken as 8.314 joules per mole per kelvin, or 0.08314 litre bars per mole per kelvin.

## The data that recur {#dati}

| Quantity | Value |
|---|---|
| Constant of the esterification of the acetate at 30 °C | 4.1 |
| First dissociation of carbonic acid at 25 °C | $4.3\times10^{-7}$ |
| Solubility product of calcite at 25 °C | $3.3\times10^{-9}$ |
| Decomposition of calcium carbonate at 900 °C | 2.8 bar |
| Synthesis of ammonia at 450 °C | $6.4\times10^{-5}$ bar⁻² |
| Henry’s constant of carbon dioxide at 20 °C | 0.034 mol/(L·bar) |
| Enthalpy of decomposition of the carbonate | +178.3 kJ/mol |
| Entropy of decomposition of the carbonate | +160.6 J/(mol·K) |

The values are those used in the previous modules, and it is best to have them in view while solving the problems instead of looking for them each time.

## How a solution is presented {#presentare}

The equilibrium register asks that every equilibrium calculation deposited contain five elements, and the same structure applies to the problems that follow.

The balanced reaction, written with the double arrow, because the expression of the constant depends on how it is written.

The expression of the constant, written out in full before substituting the numbers.

The table of amounts, with the initial row taken from the total contents of the vessel.

The calculation, with the approximations stated and checked.

The three checks: positive concentrations, a quotient that reproduces the constant, the material balance.

Nadia Belkacem marks the assignments on the presence of the five elements before the numerical result, because a right result obtained without them is hard to tell from a lucky one.

## Questions {#esercizi}

::: esercizio Writing three constants [base]
Write the expression of $K_c$ for: $\mathrm{H_2} + \mathrm{I_2} \rightleftharpoons 2\,\mathrm{HI}$; $\mathrm{PCl_5} \rightleftharpoons \mathrm{PCl_3} + \mathrm{Cl_2}$; $\mathrm{Zn(s)} + \mathrm{Cu^{2+}} \rightleftharpoons \mathrm{Zn^{2+}} + \mathrm{Cu(s)}$.
>>> soluzione
$[\mathrm{HI}]^2/([\mathrm{H_2}][\mathrm{I_2}])$; $[\mathrm{PCl_3}][\mathrm{Cl_2}]/[\mathrm{PCl_5}]$; $[\mathrm{Zn^{2+}}]/[\mathrm{Cu^{2+}}]$, since the two solid metals have unit activity.
:::

::: esercizio Reversing and adding [base]
Given $\mathrm{A} \rightleftharpoons \mathrm{B}$ with $K = 12$ and $\mathrm{B} \rightleftharpoons \mathrm{C}$ with $K = 0.30$, what is the constant of $\mathrm{C} \rightleftharpoons \mathrm{A}$?
>>> soluzione
The sum of the two gives $\mathrm{A} \rightleftharpoons \mathrm{C}$ with $K = 12 \times 0.30 = 3.6$. Reversing, $K = 1/3.6 = 0.28$.
:::

::: esercizio The multiplied coefficient [base]
If $K = 6.4\times10^{-5}$ for $\mathrm{N_2} + 3\,\mathrm{H_2} \rightleftharpoons 2\,\mathrm{NH_3}$, what is it for $\frac{1}{2}\mathrm{N_2} + \frac{3}{2}\mathrm{H_2} \rightleftharpoons \mathrm{NH_3}$?
>>> soluzione
The coefficients are halved, so the constant is raised to the power one half: $\sqrt{6.4\times10^{-5}} = 8.0\times10^{-3}$.
:::

::: esercizio The open kiln [base]
In the lime kiln at 900 degrees, with $K_p = 2.8$ bars, what partial pressure of carbon dioxide stops the decomposition?
>>> soluzione
Exactly 2.8 bars: at that value the quotient equals the constant. Below it, the decomposition proceeds; above it, the oxide takes up carbon dioxide again.
:::

::: esercizio The absent solid [base]
Why do only two species appear in the constant of the reaction between metallic zinc and copper ions?
>>> soluzione
Because metallic zinc and copper are pure solids, with unit activity. Only the two ions in solution remain.
:::

::: esercizio Da Kc a Kp [medio]
For $\mathrm{PCl_5} \rightleftharpoons \mathrm{PCl_3} + \mathrm{Cl_2}$ at 500 kelvins $K_c = 0.042$ with the concentrations in moles per litre. What is $K_p$ in bars?
>>> soluzione
$\Delta n = 1$, so $K_p = K_c RT = 0.042 \times 0.08314 \times 500 = 1.75$ bars.
:::

::: esercizio The symmetrical table [medio]
0.80 molar of A and 0.80 of B are charged in the reaction $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C} + \mathrm{D}$ with $K = 16$. Calculate the four concentrations at equilibrium.
>>> soluzione
$16 = x^2/(0.80-x)^2$, from which $4.0 = x/(0.80-x)$ and $x = 0.64$. At equilibrium: A and B at 0.16 molar, C and D at 0.64.
:::

::: esercizio The quotient of the reactor [medio]
A reactor contains 0.50 molar of ester, 0.35 of water, 0.22 of acid and 0.40 of alcohol, with $K = 4.1$. In which direction does it proceed?
>>> soluzione
$Q = (0.50 \times 0.35)/(0.22 \times 0.40) = 1.99$, smaller than 4.1: the reaction proceeds towards the products.
:::

::: esercizio The approximation to be checked [medio]
With $K = 2.5\times10^{-4}$ and an initial concentration of 0.050 molar, calculate the extent with the approximation and check whether it is legitimate for the reaction $\mathrm{A} \rightleftharpoons \mathrm{B} + \mathrm{C}$.
>>> soluzione
$x = \sqrt{2.5\times10^{-4} \times 0.050} = 3.54\times10^{-3}$, that is, 7.1 per cent of 0.050: above five per cent, so the approximation has to be rejected and the complete equation solved, which gives $x = 3.41\times10^{-3}$.
:::

::: esercizio The irrigation water [medio]
The water of a greenhouse has an equilibrium partial pressure of carbon dioxide of $8.0\times10^{-4}$ bars, and the air of the greenhouse contains $6.3\times10^{-4}$ of it. In which direction does the exchange take place?
>>> soluzione
From the water to the air, because the equilibrium pressure of the water exceeds that of the air. The water gives up carbon dioxide until the two pressures become equal.
:::

::: esercizio The conversion required [medio]
A plant requires a minimum conversion of ninety-five per cent in a one-to-one reaction. What is the smallest constant needed?
>>> soluzione
$K/(1+K) = 0.95$ gives $K = 19$. A smaller constant makes the target unreachable at equilibrium, whatever the catalyst.
:::

::: esercizio The calcium in a basin [medio]
The water of an intermediate basin contains 10.2 millimoles per litre of calcium and 2.2 micromoles per litre of carbonate. With $K_{ps} = 3.3\times10^{-9}$, is it supersaturated?
>>> soluzione
$Q = 10.2\times10^{-3} \times 2.2\times10^{-6} = 2.2\times10^{-8}$, that is, 6.8 times the solubility product: the water is supersaturated and tends to deposit carbonate.
:::

::: esercizio The charge with a residue [avanzato]
A reactor contains 0.30 molar of C and 0.30 of D; A and B are added, bringing them to 0.50 molar each. With $K = 4.0$ for $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C} + \mathrm{D}$, calculate the final composition.
>>> soluzione
$Q = 0.09/0.25 = 0.36$, smaller than 4: it proceeds towards the products. $4.0 = (0.30+x)^2/(0.50-x)^2$, from which $2.0 = (0.30+x)/(0.50-x)$ and $x = 0.233$. At equilibrium: A and B at 0.267 molar, C and D at 0.533.
:::

::: esercizio From Gibbs to the yield [avanzato]
A one-to-one reaction has $\Delta G^\circ = -6.0$ kilojoules per mole at 298 kelvins. What conversion does it allow?
>>> soluzione
$\ln K = 6000/(8.314 \times 298) = 2.42$, so $K = 11.3$ and the conversion is $11.3/12.3 = 0.92$, that is, ninety-two per cent.
:::

::: esercizio The temperature of the kiln [avanzato]
With $\Delta H^\circ = +178.3$ kilojoules per mole and $\Delta S^\circ = +160.6$ joules per mole per kelvin, at what temperature does the equilibrium pressure of calcium carbonate reach the partial pressure that carbon dioxide has in the air of {{pianeta}}?
>>> soluzione
What is needed is $K_p = {{pco2|3}}$, so $\Delta G^\circ = -RT\ln({{pco2|3}}) = +RT \times 1.434$. Setting it equal to $178{,}300 - 160.6\,T$ one obtains $T(160.6 + 11.92) = 178{,}300$, that is, $T = 1034$ kelvins, equal to 761 degrees.
:::

::: esercizio The coupled system [avanzato]
List the equations needed to calculate the composition of a water in equilibrium with calcite and with the carbon dioxide of the air.
>>> soluzione
The two dissociation constants of carbonic acid, the ionic product of water, the solubility product of calcite, Henry’s law for carbon dioxide, the mass balance on calcium and the condition of electroneutrality: seven relations for seven unknowns, that is, the six concentrations and the quantity of calcite dissolved.
:::

::: esercizio The reactor with removal [avanzato]
The acetate plant distils off the water while the reaction proceeds, reaching ninety-two per cent conversion against the sixty-seven of equilibrium. Explain the mechanism in terms of the quotient.
>>> soluzione
Removing the water reduces the numerator of the quotient, which therefore stays below the constant even when the ester accumulates. The system goes on proceeding towards the products, chasing an equilibrium that the removal shifts continually.
:::

::: esercizio The sum that is done first [avanzato]
Write, in five lines, the procedure for establishing whether a proposed synthesis is feasible, in the order in which it is to be carried out.
>>> soluzione
One writes the balanced reaction; one calculates the standard Gibbs energy from the tables and from it the constant; one calculates the conversion at equilibrium in the conditions planned and compares it with the one required; if it is insufficient one considers pressure, temperature and removal of the product; only afterwards does one go on to the kinetics and to the choice of the catalyst.
:::
