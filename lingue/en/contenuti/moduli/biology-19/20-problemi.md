---
id: m20
titolo: Problems
sottotitolo: Exercises on potentials, yields, quotient of reaction and threshold
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: oxidation-reduction; redox couple; reduction potential; free energy; ATP; glycolysis; fermentation; aerobic respiration; final electron acceptor; anaerobic respiration; chemosynthesis; reaction quotient; minimum energy threshold; ATP yield
fonti: D. L. Nelson, M. M. Cox, Lehninger Principles of Biochemistry, 7th ed., exercises of chapters 13-19; Book of the galaxy, chapter “Respiration, fermentation and chemosynthesis”, section “Exercises”
c-gr: g/9.81
c-dayh: dayH
---

The wreck of the descent module, three kilometres from {{colonia}}, houses the station in which the programme has the end-of-chapter exercises carried out.

## The reference data {#dati}

| Redox couple | Reduction potential |
|---|---|
| oxygen and water | +0.82 volts |
| nitrate and nitrite | +0.43 |
| trivalent and bivalent iron at pH 7 | +0.20 |
| sulphate and hydrogen sulphide | −0.22 |
| carbon dioxide and methane | −0.24 |
| protons and molecular hydrogen | −0.41 |
| NAD⁺ and NADH | −0.32 |

The last row serves for the exercises on the chain of transport, where the NADH is the initial donor.

| Constant | Value |
|---|---|
| constant of Faraday | 96,485 coulombs per mole |
| $RT$ at 320 kelvins | 2.66 kilojoules per mole |
| energy per ATP in a cell | 50 kilojoules per mole |
| minimum energetic threshold | from 15 to 20 kilojoules per mole |
| local day | {{dayh|1}} hours |

The second row is the factor that appears in the correction for the quotient, and its product with the natural logarithm of ten is worth 6.1 kilojoules per mole.

## The tables of the exercises {#tabelle}

| Fluid | Hydrogen | Methane | Carbon dioxide |
|---|---|---|---|
| F-1 | 10⁻⁴ bars | 0.1 bars | 0.1 bars |
| F-2 | 3×10⁻⁴ bars | 0.1 bars | 0.1 bars |
| F-3 | 10⁻⁴ bars | 0.9 bars | 0.1 bars |
| F-4 | 10⁻⁵ bars | 0.1 bars | 0.1 bars |

The four fluids differ by one quantity at a time, and the exercises ask for the effect of each variation to be assessed.

| Reactor | Acceptor | Load | Biomass per kilogram treated |
|---|---|---|---|
| A | oxygen | 8.1 kilograms per local day | 0.42 |
| B | nitrate | 3.8 | 0.28 |
| C | sulphate | 1.5 | 0.06 |

The three reactors serve the exercises on the link between energy available and yield in biomass.

## Warnings {#avvertenze}

| Warning | Content |
|---|---|
| sign of the energy | negative for the favourable reactions |
| standard values | they are to be declared as such |
| comparison with the threshold | required in every biological conclusion |
| significant figures | two or three |

The third row is the rule that the programme applies in the exercises as well: an energy calculated with no comparison with the threshold does not answer a biological question.

| Final check | Question |
|---|---|
| consistency of the sign | a favourable reaction gives negative energy |
| order of magnitude | the value is plausible for a redox reaction |
| applicability | the conditions correspond to those declared |

The first row is the check that the exercises make fail most often, because an error in the direction of the difference of potential inverts the sign of the result.

## How an answer is presented {#risposta}

| Element required | Content |
|---|---|
| value with units | kilojoules per mole of reaction |
| indication of the conditions | standard or else effective |
| comparison with the threshold | for every biological conclusion |
| check of the sign | a favourable reaction gives negative energy |

The third row distinguishes a complete answer from a correct calculation, and the programme requires it from the first exercises onwards.

| Recurring error | Frequency out of 61 attempts |
|---|---|
| sign inverted in the difference of potential | 22 |
| standard values used as effective | 29 |
| coefficient of the hydrogen forgotten in the quotient | 18 |
| comparison with the threshold omitted | 34 |

The last row is the most frequent, and the register of the yields attributes it to the habit of considering the calculation finished when the number has been obtained.

## Problems {#esercizi}

::: esercizio Energy from the oxygen [base]
Calculate the standard energy for the oxidation of hydrogen with oxygen.
>>> soluzione
$\Delta E^{\circ\prime}=0.82-(-0.41)=1.23$ volts, so $\Delta G^{\circ\prime}=-2\cdot 96{,}485\cdot 1.23=-237$ kilojoules per mole.
:::

::: esercizio Energy from the nitrate [base]
Calculate the standard energy for the oxidation of hydrogen with nitrate.
>>> soluzione
$\Delta E^{\circ\prime}=0.43+0.41=0.84$ volts, so $-2\cdot 96{,}485\cdot 0.84=-162$ kilojoules per mole.
:::

::: esercizio The sulphide with the oxygen [medio]
Calculate the standard energy for the oxidation of hydrogen sulphide with oxygen.
>>> soluzione
$\Delta E^{\circ\prime}=0.82+0.22=1.04$ volts, so $-2\cdot 96{,}485\cdot 1.04=-201$ kilojoules per mole.
:::

::: esercizio The chain of transport [medio]
Which energy is available between NADH and oxygen?
>>> soluzione
$\Delta E^{\circ\prime}=0.82+0.32=1.14$ volts, so $-2\cdot 96{,}485\cdot 1.14=-220$ kilojoules per mole, which the chain converts into ten protons pumped.
:::

::: esercizio Quotient of the fluid F-1 [medio]
Calculate the quotient of reaction for the methanogenesis in the fluid F-1.
>>> soluzione
$Q=p_\mathrm{CH_4}/(p_\mathrm{CO_2}\,p_\mathrm{H_2}^4)=0.1/(0.1\cdot 10^{-16})=10^{16}$.
:::

::: esercizio Energy in the fluid F-1 [medio]
Calculate the energy available in the fluid F-1, with a standard energy of −131 kilojoules per mole.
>>> soluzione
$\Delta G=-131+2.66\cdot\ln 10^{16}=-131+98=-33$ kilojoules per mole.
:::

::: esercizio More hydrogen [medio]
Repeat the calculation for the fluid F-2.
>>> soluzione
$Q=0.1/(0.1\cdot(3\times10^{-4})^4)=1.2\times10^{14}$, so $\Delta G=-131+2.66\cdot 32.5=-45$ kilojoules per mole.
:::

::: esercizio More methane [medio]
Repeat the calculation for the fluid F-3.
>>> soluzione
$Q=0.9/(0.1\cdot 10^{-16})=9\times10^{16}$, so $\Delta G=-131+2.66\cdot 39.0=-27$ kilojoules per mole.
:::

::: esercizio Less hydrogen [avanzato]
Repeat the calculation for the fluid F-4 and comment.
>>> soluzione
$Q=0.1/(0.1\cdot 10^{-20})=10^{20}$, so $\Delta G=-131+2.66\cdot 46.1=-8$ kilojoules per mole: the value falls below the threshold, so the metabolism does not sustain growth.
:::

::: esercizio The weight of the hydrogen [avanzato]
Why does a factor of three on the hydrogen shift the energy more than a factor of nine on the methane?
>>> soluzione
Because the hydrogen appears with a coefficient of four: a factor of three becomes a factor of 81 in the quotient, equal to 11.7 kilojoules per mole, while a factor of nine on the methane, with a unit coefficient, is worth 5.8 kilojoules per mole.
:::

::: esercizio Yield in ATP [medio]
How many ATP can be synthesised with 33 kilojoules per mole available?
>>> soluzione
Fewer than one: with a cost of 50 kilojoules per mole of ATP, the energy suffices to pump about two protons, so two reactions are needed for one ATP.
:::

::: esercizio Energy and biomass [medio]
Why does reactor C produce seven times less biomass than reactor A?
>>> soluzione
Because the sulphate offers about twenty kilojoules per electron against the hundred and five of the oxygen: with less energy per electron a greater fraction goes to the maintenance instead of to the growth, and the yield in biomass falls more than the ratio between the energies.
:::

::: esercizio The threshold [base]
Why does a metabolism that yields 12 kilojoules per mole not sustain growth?
>>> soluzione
Because it stays below the threshold of fifteen or twenty kilojoules per mole, equal to the minimum energy for transferring one proton across the membrane: with no such transfer nothing is conserved.
:::

::: esercizio The balance of the glucose [avanzato]
Check that ten NADH and two FADH₂ give 32 ATP.
>>> soluzione
Ten NADH pump ten protons each, that is, a hundred, and two FADH₂ pump six each, that is, twelve, for a total of 112. At 3.5 protons per ATP one obtains 32 ATP, to which are added the four produced directly in the glycolysis and in the cycle, with an overall balance that the tables round between 30 and 32 according to the cost of the transport of the pyruvate.
:::
