---
id: m11
titolo: The spectrophotometer
sottotitolo: Measuring a reaction rate from the absorption of light
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: Michaelis-Menten equation; turnover number; enzyme; competitive inhibitor
fonti: D. C. Harris, Quantitative Chemical Analysis, 10th ed., chs. 18-19; A. Bar-Even et al., Biochemistry 50, 4402 (2011); Book of the galaxy, chapter “Energy, enzymes and catalysis”, section “The kinetics of Michaelis and Menten”
c-gr: g/9.81
---

The analytical outpost of {{colonia}} houses the spectrophotometer, the instrument with which almost all the enzyme kinetics of the colony are measured.

The principle is simple and the pitfalls are many, so the module goes through them all.

## The principle {#principio}

A solution absorbs light of certain wavelengths, and the fraction absorbed grows with the concentration and with the optical path.

::: legge The Beer-Lambert law
$$A = \varepsilon \, l \, c$$
where $A$ is the absorbance, $\varepsilon$ the molar extinction coefficient in litres per mole per centimetre, $l$ the path in centimetres and $c$ the concentration in moles per litre.
:::

The absorbance is defined as the decimal logarithm of the ratio between incident and transmitted intensity, so an absorbance of 1 corresponds to ten per cent of transmitted light and one of 2 to one per cent.

| Absorbance | Light transmitted | Relative precision |
|---|---|---|
| 0.05 | 89% | poor, weak signal |
| 0.30 | 50% | excellent |
| 0.70 | 20% | excellent |
| 1.00 | 10% | good |
| 2.00 | 1% | poor, stray light |
| 3.00 | 0.1% | unusable |

The useful working range lies between 0.1 and 1, and this constraint decides the concentration of the samples.

## How a kinetic run is measured {#cinetica}

If a reactant or a product absorbs at a wavelength where the others do not absorb, its concentration can be followed over time.

The rate is obtained from the slope of the absorbance over time, divided by coefficient and path:

$$v = \frac{1}{\varepsilon l} \cdot \frac{dA}{dt} .$$

| Reaction | Species followed | λ (nm) | ε (L/(mol·cm)) |
|---|---|---|---|
| dehydrogenase with NADH | NADH | 340 | 6,220 |
| catalase | hydrogen peroxide | 240 | 43.6 |
| peroxidase with guaiacol | tetraguaiacol | 470 | 26,600 |
| urease with an indicator | change in pH | 560 | depends on the indicator |
| phosphatase with nitrophenol | nitrophenolate | 405 | 18,500 |

The first row is the most used in biochemistry, because NADH absorbs at 340 nanometres and oxidised NAD does not, so any reaction coupled to that pair becomes measurable.

The coefficient of catalase is very small, 43.6, and this is the reason why catalase is better measured with the volume of oxygen, as in the lesson of the greenhouses.

## An example with numbers {#esempio}

A dehydrogenase measured in the outpost, with a path of one centimetre, gave a slope of 0.042 absorbance units per minute.

$$v = \frac{0.042}{6220 \times 1.00} = 6.75\times10^{-6} \ \text{mol/(L}\cdot\text{min)} ,$$

that is, 6.75 micromoles per litre per minute.

With an enzyme concentration of 2.0 nanomoles per litre, the turnover number comes out at

$$k_{\text{cat}} = \frac{6.75\times10^{-6}}{2.0\times10^{-9} \times 60} = 56 \ \text{s}^{-1} .$$

The value falls in the typical range of dehydrogenases, between ten and a few hundred.

## The pitfalls {#insidie}

The outpost keeps a list, drawn from six seasons of measurements.

**Turbidity.** A suspension scatters light, and the detector reads the scattering as absorption. It is recognised by measuring at a wavelength where nothing absorbs: if the absorbance differs from zero, the sample has to be centrifuged.

**Stray light.** A fraction of the light reaches the detector without crossing the sample, and sets a ceiling to the measurable absorbance. It is the reason for the limit at 2.

**Deviation from linearity.** At high concentrations the molecules interact and the coefficient changes, so the calibration line bends.

**Absorption of the substrate.** If the substrate too absorbs at the chosen wavelength, the slope measures the difference instead of the product. It is corrected by using the difference coefficient.

**Temperature.** A variation of one degree changes the rate by six or seven per cent, so the cell has to be thermostatted.

**Bubbles.** A bubble in the optical path produces a jump in the absorbance that resembles a change in rate.

| Pitfall | How it is recognised | How it is corrected |
|---|---|---|
| turbidity | absorbance outside the band | centrifugation |
| stray light | non-linearity above 2 | dilution |
| deviation from linearity | curved calibration | dilution |
| absorption of the substrate | blank without enzyme | difference coefficient |
| temperature | slow drift | thermostat |
| bubbles | sudden jumps | degassing |

## The inhibition measurements {#inibizione}

The instrument also serves to tell the types of inhibitor apart, and the procedure is a series of kinetic runs at different concentrations of substrate, with and without inhibitor.

| [S] (mmol/L) | v without inhibitor | v with inhibitor A | v with inhibitor B |
|---|---|---|---|
| 0.5 | 3.3 | 1.4 | 1.7 |
| 1.0 | 5.0 | 2.4 | 2.5 |
| 2.0 | 6.7 | 3.8 | 3.3 |
| 5.0 | 8.3 | 5.9 | 4.2 |
| 10.0 | 9.1 | 7.4 | 4.5 |
| 20.0 | 9.5 | 8.5 | 4.8 |

Inhibitor A lets the rate approach the same maximum and requires more substrate, so it is competitive.

Inhibitor B lowers the plateau to about half, so it is non-competitive.

Recognition works better on the reciprocals, where the lines of the competitive inhibitor converge on the vertical axis and those of the non-competitive one on the horizontal axis, and this is the reason why linearisation remains in use in spite of its statistical flaws.

## The calibration and the blank {#taratura}

Every measurement begins with two operations that the outpost carries out at each session.

**The blank.** The absorbance of the cell filled with the buffer alone is measured, and the instrument subtracts it from all the subsequent readings.

**The calibration.** Five solutions of known concentration are measured and the linearity is verified.

| Concentration (µmol/L) | Measured absorbance | Expected |
|---|---|---|
| 10 | 0.062 | 0.062 |
| 25 | 0.154 | 0.156 |
| 50 | 0.311 | 0.311 |
| 100 | 0.618 | 0.622 |
| 200 | 1.197 | 1.244 |

The first four rows coincide within about one per cent; the fifth departs by four.

The departure of the fifth row is the deviation from linearity, and the laboratory sets the upper limit of the working range at a hundred micromoles per litre for this compound.

The extinction coefficient follows from the slope of the line through the first four points:

$$\varepsilon = \frac{0.618 - 0.062}{(100 - 10)\times10^{-6} \times 1.00} = 6180 \ \text{L/(mol}\cdot\text{cm)} ,$$

in agreement with the literature value, 6,220, within 0.7 per cent.

## Fast kinetics measurements {#rapida}

Some enzymatic reactions are too fast to be followed by mixing by hand, because the mixing takes a few seconds and the reaction ends before that.

| Characteristic time of the reaction | Suitable technique |
|---|---|
| minutes | mixing by hand |
| seconds | rapid mixing, stopped flow |
| milliseconds | stopped flow with fast detection |
| microseconds | temperature jump or flash photolysis |

The outpost has the second row at its disposal, with a stopped-flow apparatus built on the spot: two syringes drive the solutions into a mixing chamber, the flow stops abruptly and the reading begins after two milliseconds.

The instrument makes it possible to measure the constants of association and dissociation separately, instead of only the combination that steady-state kinetics supplies.

| Quantity | From steady-state kinetics | From stopped flow |
|---|---|---|
| kcat | yes | yes |
| Km | yes | yes |
| k1, association | no | yes |
| k₋₁, dissociation | no | yes |

The last two rows are the reason why the apparatus was built: knowing the two constants separately makes it possible to decide whether the Michaelis constant measures the affinity, as the module with the demonstration explains.

For the peroxidase of the greenhouses the measurements give an association of $1.6\times10^{6}$ litres per mole per second and a dissociation of $2.1\times10^{3}$ per second, so a ratio of 1.3 millimoles per litre.

Since the turnover number is 900 per second, comparable with the dissociation, the Michaelis constant of this enzyme does not coincide with the affinity, and the measured value, 1.9 millimoles per litre, confirms it.

## Questions {#esercizi}

::: esercizio The right concentration [base]
A compound has an extinction coefficient of 10,000 L/(mol·cm). What concentration gives an absorbance of 0.5 with a path of 1 cm?
>>> soluzione
$c = 0.5/(10{,}000 \times 1) = 5.0\times10^{-5}$ moles per litre, that is, 50 micromoles per litre.
:::

::: esercizio From the slope to the turnover [medio]
A kinetic run gives 0.021 absorbance units per minute at 340 nm, with enzyme at 1.0 nmol/L and a path of 1 cm. What is the turnover number?
>>> soluzione
$v = 0.021/6220 = 3.38\times10^{-6}$ moles per litre per minute, that is, $5.63\times10^{-8}$ per second. Divided by $1.0\times10^{-9}$ moles per litre it gives 56 per second.
:::

::: esercizio Telling the two inhibitors apart [avanzato]
From the data of the table, estimate the maximum rate and the Michaelis constant in the three cases and verify the classification.
>>> soluzione
Without inhibitor the data tend to about 10 units and half of that, 5, is reached at 1.0 millimoles per litre, so the constant is about 1.0. With inhibitor A the plateau stays close to 10 and half of it is reached around 3.4 millimoles per litre, so the apparent constant is more than tripled and the maximum unchanged: competitive inhibition.
:::
