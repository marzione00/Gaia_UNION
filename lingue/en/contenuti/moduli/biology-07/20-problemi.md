---
id: m20
titolo: Fourteen problems on prebiotic synthesis
sottotitolo: From atmospheric yields to the balance of accumulation, on three levels
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: Miller experiment; neutral atmosphere; Strecker synthesis; hydrogen cyanide; adenine from hydrogen cyanide; formose reaction; ribose; steady value; first-order decomposition; half-life; Arrhenius law; environments that concentrate
fonti: A. M. Shaw, Astrochemistry, §8.2, 8.4; P. Atkins, J. de Paula, Physical Chemistry, 11th ed., ch. 17; Book of the galaxy, chapter “Miller-Urey and prebiotic synthesis”, section “Exercises”
c-gr: g/9.81
c-co2p: 100*co2
---

The wreck of the landing module, south of {{colonia}}, serves as a classroom because its hold is the only pressurised space near the sulfide plain.

The fourteen problems that follow cover the whole path and are arranged by increasing level.

## How to tackle them {#come}

The basic problems require one formula applied directly.

The medium ones require two steps, or a calculation followed by an interpretation.

The advanced ones require choosing the model, and in two cases noticing that the model chosen is incomplete.

## The reference data {#dati}

| Quantity | Value |
|---|---|
| gravity of the planet | {{g|2}} m/s² |
| mean temperature | {{Tc|1}} °C |
| carbon dioxide in the atmosphere | {{co2p|1}}% |
| length of the year | {{year|0}} terrestrial days |
| t₁⸝₂ of ribose at 0 °C | 44 years |
| t₁⸝₂ of ribose at 100 °C | 73 minutes |
| t₁⸝₂ of hydrogen cyanide at 10 °C | 2 years |
| activation energy of ribose | 107 kJ/mol |
| gas constant | 8.314 J/(mol·K) |
| Avogadro constant | 6.022×10²³ mol⁻¹ |

## Problems {#esercizi}

::: esercizio The decomposition constant [base]
What first-order constant corresponds to a half-life of 44 years?
>>> soluzione
$k = \ln 2/44 = 0.0158$ years⁻¹.
:::

::: esercizio The steady-state value [base]
Production 3 µmol/(L·year), half-life 30 years. What steady-state concentration?
>>> soluzione
$c_\infty = 1.443 \times 3 \times 30 = 130$ micromoles per litre.
:::

::: esercizio The balance of adenine [base]
How many molecules of hydrogen cyanide are needed for one molecule of adenine, and why?
>>> soluzione
Five, because adenine has the formula $\mathrm{C_5H_5N_5}$, that is, exactly the composition of five molecules of HCN.
:::

::: esercizio The right aldehyde [base]
Which aldehyde gives valine by the Strecker synthesis?
>>> soluzione
2-methylpropanal, because its chain corresponds to the isopropyl group of valine.
:::

::: esercizio The concentration factor [base]
A pool goes from 240 to 15 cubic metres. What is the concentration factor, in the absence of losses?
>>> soluzione
$240/15 = 16$.
:::

::: esercizio The time for ninety per cent [medio]
How long does it take for a molecule with a half-life of 12 years to reach ninety per cent of the steady-state value?
>>> soluzione
It takes 3.32 half-lives, that is, $3.32 \times 12 = 40$ years.
:::

::: esercizio Arrhenius the other way round [medio]
With an activation energy of 107 kJ/mol, by how many times does the rate change in going from 0 to 20 degrees?
>>> soluzione
$\ln(k_2/k_1) = -(107{,}000/8.314)(1/293 - 1/273) = 3.22$, so $k_2/k_1 = 25$ times.
:::

::: esercizio Production and volume [medio]
A planet produces 10¹² mol/year of a molecule with a half-life of 5 years, and has 10¹⁸ litres of water. What steady-state concentration?
>>> soluzione
$k = \ln 2/5 = 0.139$ years⁻¹, and $P = 10^{12}/10^{18} = 10^{-6}$ mol/(L·year), so $c_\infty = 10^{-6}/0.139 = 7.2\times10^{-6}$ mol/L.
:::

::: esercizio The renewal that dominates [medio]
A pool has a volume of 300 m³ and an outgoing flow of 3 m³/day. For which half-lives does the renewal dominate over the decomposition?
>>> soluzione
$q = 3/300 = 0.01$ days⁻¹. The renewal dominates when $k < q$, that is, when $t_{1/2} > \ln 2/0.01 = 69$ days.
:::

::: esercizio First against second order [medio]
A second-order molecule has $c_\infty = 1$ mmol/L. How much does it become if the production per unit of volume grows 25 times?
>>> soluzione
$c_\infty = \sqrt{P/k_2}$, so it grows as the square root: $\sqrt{25} = 5$, that is, 5 millimoles per litre.
:::

::: esercizio The balance of the drying [avanzato]
In a pool with $e = 0.005$ days⁻¹, $k_1 = 0.0012$ days⁻¹ and $k_2 = 9.0$ L/(mol·day), what maximum concentration does the molecule reach, and what happens if the evaporation slows to 0.0010 days⁻¹?
>>> soluzione
$c_{\max} = (0.005 - 0.0012)/9.0 = 4.2\times10^{-4}$ mol/L, that is, 420 micromoles per litre. With $e = 0.0010$ the evaporation is slower than the hydrolysis alone, so the numerator becomes negative: there is no maximum and the concentration falls monotonically towards zero.
:::

::: esercizio Ribose in two environments [avanzato]
Compare the steady-state concentration of ribose at 25 degrees without borate (t₁⸝₂ ten months) and at 5 degrees with borate that makes it ten times longer, with a production of 4 µmol/(L·year) in both cases.
>>> soluzione
At 25 degrees $t_{1/2} = 0.83$ years, so $c_\infty = 1.443 \times 4 \times 0.83 = 4.8$ micromoles per litre. At 5 degrees the half-life, extrapolated with the activation energy, is about 19 years, and borate takes it to 190, so $c_\infty = 1.443 \times 4 \times 190 = 1100$ micromoles per litre.
:::

::: esercizio The cyanide budget [avanzato]
On a planet with a radius of 6,000 km, 3 lightning discharges per km² per year, 1 GJ per discharge and a yield of 10¹⁴ molecules per joule, how much hydrogen cyanide is produced in a year? Compare it with the content of 10¹⁶ litres of water at 1 mmol/L.
>>> soluzione
The area is $4\pi(6.0\times10^{6})^2 = 4.52\times10^{14}$ m², that is, $4.52\times10^{8}$ km², so the annual energy is $3 \times 10^{9} \times 4.52\times10^{8} = 1.36\times10^{18}$ J. The molecules produced are $1.36\times10^{32}$, that is, $2.3\times10^{8}$ moles. The content of the water at one millimole per litre is $10^{13}$ moles, so the annual production covers only $2.3\times10^{-5}$ of that amount: forty-four thousand years of production would be needed, and during that time hydrolysis would destroy almost everything.
:::

::: esercizio Designing the test of the third way [avanzato]
The report proposes to test whether the syntheses work at concentrations a hundred times lower and times a hundred times longer. Design the experiment and indicate which outcome would falsify the hypothesis.
>>> soluzione
The experiment requires two parallel series: one at the concentrations of the literature for the time of the literature, as a control, and one at a hundredth of the concentration for a hundred times the time. Both must be run at the same temperature and pH, with the same light, and analysed with the same method.
:::
