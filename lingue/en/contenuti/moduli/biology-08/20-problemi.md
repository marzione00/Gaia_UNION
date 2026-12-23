---
id: m20
titolo: Fourteen problems on energy and catalysis
sottotitolo: From the thermodynamics of living things to enzyme kinetics, on three levels
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: Gibbs energy; reaction quotient; energy coupling; hydrolysis of ATP; activation energy; Arrhenius law; catalyst; Michaelis-Menten equation; turnover number; catalytic efficiency; competitive inhibitor; mineral catalysts
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th ed., chs. 3, 17; J. R. Morris et al., Biology: How Life Works, 2nd ed., §6.1-6.5; Book of the galaxy, chapter “Energy, enzymes and catalysis”, section “Exercises”
c-gr: g/9.81
c-co2p: 100*co2
---

The wreck of the descent module, south of {{colonia}}, serves as a classroom for the tests because its hold is pressurised and close to the plants.

The fourteen problems cover the whole path and are arranged by level.

## How to tackle them {#come}

At the basic level a single formula is enough, applied to the data as they stand.

At the medium level two steps are needed, or a calculation and then a reading of the result.

The advanced ones require choosing the model, and in two cases recognising that the model chosen is insufficient.

## The reference data {#dati}

| Quantity | Value |
|---|---|
| gas constant | 8.314 J/(mol·K) |
| Avogadro constant | 6.022×10²³ mol⁻¹ |
| hydrolysis of ATP, biochemical standard | −30.5 kJ/mol |
| hydrolysis of ATP in the cell | −50 kJ/mol |
| factor of ten in the rate at 25 °C | 5.7 kJ/mol |
| average temperature of the planet | {{Tc|1}} °C |
| gravity | {{g|2}} m/s² |
| carbon dioxide in the atmosphere | {{co2p|1}}% |
| barrier of the local chimneys | 60.6 kJ/mol |
| formate yield of awaruite | 410 µmol/g in 16 h |

## Problems {#esercizi}

::: esercizio The equilibrium constant [base]
A reaction has ΔG° of minus 15 kJ/mol at 25 degrees. What is the equilibrium constant?
>>> soluzione
$K = e^{15{,}000/(8.314 \times 298)} = 4.2\times10^{2}$.
:::

::: esercizio The acceleration factor [base]
A catalyst lowers the barrier by 28.5 kJ/mol at 25 degrees. By how much does it accelerate the reaction?
>>> soluzione
That is five times 5.7 kJ/mol, so the factor is $10^5$, that is, a hundred thousand.
:::

::: esercizio The rate at half saturation [base]
An enzyme has Vmax of 24 µmol/min and Km of 4 mmol/L. What is the rate at 4 mmol/L?
>>> soluzione
Half of the maximum, that is, 12 micromoles per minute.
:::

::: esercizio The turnover number [base]
An enzyme at 5 nmol/L gives Vmax of 30 µmol/(L·s). What is the turnover number?
>>> soluzione
$30\times10^{-6}/5\times10^{-9} = 6.0\times10^{3}$ per second.
:::

::: esercizio The catalytic efficiency [base]
With kcat of 2,000 s⁻¹ and Km of 0.4 mmol/L, what is the catalytic efficiency?
>>> soluzione
$2000/4.0\times10^{-4} = 5.0\times10^{6}$ litres per mole per second.
:::

::: esercizio The quotient that shifts [medio]
A reaction has ΔG° of plus 8 kJ/mol at 37 degrees. Which reaction quotient makes it spontaneous?
>>> soluzione
One needs $RT \ln Q < -8000$, that is, $\ln Q < -3.10$ and $Q < 4.5\times10^{-2}$. It is therefore enough for the products to be about twenty times less concentrated than the reactants.
:::

::: esercizio Two ATP are enough [medio]
An endergonic reaction requires 62 kJ/mol. How many molecules of ATP are needed under cellular conditions?
>>> soluzione
With 50 kJ/mol per molecule two are needed, which supply 100 kJ/mol and leave a margin of 38 kJ/mol.
:::

::: esercizio The temperature of the greenhouses [medio]
With a barrier of 50 kJ/mol, what fraction of the rate is lost in going down from 25 to 18 degrees?
>>> soluzione
$e^{-(50{,}000/8.314)(1/291 - 1/298)} = 0.62$, so a little less than forty per cent is lost.
:::

::: esercizio The deactivation of the catalyst [medio]
The yields over three cycles are 142, 61 and 24 µmol/g. Is the deactivation exponential?
>>> soluzione
The ratios between successive cycles are 0.43 and 0.39, close to each other, so the deactivation is compatible with an exponential decay by a factor of about 0.41 per cycle.
:::

::: esercizio The inhibitor to be recognised [medio]
A measurement gives a halved maximum rate and an unchanged Michaelis constant. Which inhibitor is it, and what happens at high concentrations of substrate?
>>> soluzione
Non-competitive. At high concentrations of substrate the inhibition remains, because the inhibitor binds elsewhere and the substrate is unable to displace it. The rate tends to the reduced maximum instead of to the original one.
:::

::: esercizio The barrier from the yield [avanzato]
A sample gives 28 µmol/g at 100 degrees and 190 µmol/g at 140 degrees, in 16 hours. What is the barrier, and why should the value be taken with caution?
>>> soluzione
$E_a = R \ln(190/28)/(1/373 - 1/413) = 8.314 \times 1.915/2.60\times10^{-4} = 61.3$ kilojoules per mole. The caution is due to three factors: the yield in sixteen hours is not an initial rate, because the catalyst is deactivated during the test and the deactivation in turn depends on the temperature; the solubility of the gases changes with temperature, so the actual concentrations of the reactants differ between the two tests; the reaction could change mechanism within the interval.
:::

::: esercizio The energy balance of a biosphere [avanzato]
An environment receives 4×10¹⁰ mol/year of hydrogen and uses it in methanogenesis with 133 kJ/mol of carbon dioxide. How many cells in maintenance does it sustain, at 10⁻¹⁶ W each?
>>> soluzione
With four moles of hydrogen per mole of carbon dioxide, the moles of carbon dioxide reduced are $1.0\times10^{10}$ per year, for an energy of $1.33\times10^{15}$ joules per year, that is, $4.2\times10^{7}$ watts. At 10⁻¹⁶ watts per cell they are enough for 4.2×10²³ cells.
:::

::: esercizio The enzyme-mineral comparison [avanzato]
An enzyme and a mineral have similar barriers, 60 kJ/mol, and accelerations that differ by 10⁶. Where does the difference lie, and how would it be measured?
>>> soluzione
The rate is the product of the pre-exponential factor and the Boltzmann factor, and equal barriers give equal Boltzmann factors, so the difference lies in the pre-exponential. This depends on how many sites have the reactants bound in the right orientation and on how often they attempt the passage: an enzyme keeps the substrate bound for the whole cycle, a surface requires two molecules to adsorb on adjacent sites.
:::

::: esercizio Designing the flow reactor [avanzato]
The report recommends a flow reactor for the tests on the minerals. Indicate which quantities must be measured and which outcome would confirm the hypothesis of deactivation by a deposit of sulfur.
>>> soluzione
One must measure the concentration of the products at the outlet as a function of time, at constant flow rate, and the flow rate needed to keep the conversion stable. The analysis of the surface before and after is also needed, with the quantification of the elemental sulfur deposited, and the composition of the outgoing fluid, to verify whether the sulfur is being removed.
:::
