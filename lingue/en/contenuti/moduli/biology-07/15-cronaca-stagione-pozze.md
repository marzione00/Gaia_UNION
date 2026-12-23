---
id: m15
titolo: A season on the sulfide plain
sottotitolo: Chronicle of the campaign that follows the pools from filling to drying out
tipo: cronaca
livello: base
minuti: 40
luogo: sito:spedizione
concetti: wet-dry cycles; environments that concentrate; hydrogen cyanide; steady value
fonti: Campaign diary of the colony, season 4; B. H. Patel et al., Nature Chemistry 7, 301 (2015); Book of the galaxy, chapter “Miller-Urey and prebiotic synthesis”, section “Environments that concentrate”
c-gr: g/9.81
---

The expedition camp stands on the eastern edge of the sulfide plain, eighty kilometres south of {{colonia}}, and stays manned for the whole local year.

The diary of the fourth season is the one that the register of the pools reports in full, because it covers a complete cycle.

## The filling {#riempimento}

The wet season begins when the temperature of the plain exceeds the melting point of water for more than six hours a day, and the meltwater comes down from the glaciers.

The filling of the pools takes ninety days, during which the team measures the flow of the inlets and the composition of the arriving water.

| Day of the season | Volume of the reference pool (m³) | Cyanide (µmol/L) |
|---|---|---|
| 0 | 2 | 310 |
| 30 | 41 | 84 |
| 60 | 180 | 31 |
| 90 | 240 | 26 |

The concentration of cyanide falls while the volume grows, as dilution predicts.

The high initial value, three hundred and ten micromoles per litre, is the concentrated residue of the previous season, and the team samples it first because it is the most interesting state of the cycle.

## The wet phase {#bagnata}

For one hundred and ninety days the pool stays full, fed by the inlet, and the diary records an almost steady state.

The measurements of this phase serve to estimate the constants of the model.

| Quantity | Measured value |
|---|---|
| flow of the inlet | 0.8 m³/day |
| volume | 240 m³ |
| renewal time | 300 days |
| steady-state cyanide | 26 µmol/L |
| cyanide in the inlet | 35 µmol/L |

From the comparison between the last two rows one derives the loss: if the renewal were the only way out, the concentration in the pool would equal that of the inlet.

The ratio of 26 to 35 indicates that about a quarter of the arriving cyanide decomposes before leaving, and this supplies an independent estimate of the hydrolysis constant.

## Drying {#asciugatura}

The most interesting phase begins when the average temperature falls and the inlet stops.

From that moment the pool loses water by sublimation and evaporation, without receiving any.

| Day from the start of the drying | Volume (m³) | Cyanide (µmol/L) | Concentration factor |
|---|---|---|---|
| 0 | 240 | 26 | 1.0 |
| 120 | 96 | 58 | 2.2 |
| 240 | 31 | 141 | 5.4 |
| 360 | 11 | 266 | 10.2 |
| 480 | 3.8 | 410 | 15.8 |
| 560 | 2.1 | 310 | 11.9 |

The first five rows show the concentration growing, and growing less than the reduction of the volume: at day 480 the volume has shrunk sixty-three times and the concentration has risen sixteen times.

The gap between the two factors grows down the column, from 2.5 against 2.2 to 63 against 16, and it measures the fraction lost by decomposition.

The last row finally shows a fall in absolute value.

The final fall is the result that the campaign was looking for, and its explanation takes up the next section.

## The final fall {#calo}

At the concentration of four hundred micromoles per litre the decomposition becomes faster than the concentration process.

The reason is that hydrogen cyanide is also consumed by reaction with itself, that is, by oligomerisation, and that reaction is of the second order.

The balance of the two contributions is written

$$\frac{dc}{dt} = ec - k_1 c - k_2 c^2 ,$$

where the first term is the effect of evaporation.

As long as the concentration is low the quadratic term is negligible and the concentration grows; when it becomes comparable with the others, the growth stops.

The maximum concentration is obtained by setting the derivative to zero:

$$c_{\max} = \frac{e - k_1}{k_2} .$$

With the values estimated by the campaign, $e = 0.0085$ days⁻¹, $k_1 = 0.00095$ days⁻¹ and $k_2 = 18$ litres per mole per day, one obtains

$$c_{\max} = \frac{0.0085 - 0.00095}{18} = 4.2\times10^{-4} \ \text{mol/L} ,$$

that is, four hundred and twenty micromoles per litre, within a few percentage points of the maximum observed.

The agreement between the three-term model and the measurement is the main result of the fourth season.

## The residue {#residuo}

At the end of the drying the pool contains two cubic metres of brine and a solid deposit on the bottom.

| Component of the residue | Mass (kg) |
|---|---|
| calcium and magnesium sulfates | 1,840 |
| carbonates | 610 |
| borates | 94 |
| ammonium salts | 22 |
| insoluble organic material | 2 |

The insoluble organic material, a mere two kilograms, is the accumulated product of an entire cycle, and its analysis is the task of the following season.

The diary notes that this material forms at the surface as a film, and that the film settles on the bottom when the pool shrinks.

## What the campaign established {#stabilito}

The diary closes with three statements.

**First statement.** The seasonal cycle concentrates hydrogen cyanide by a factor of sixteen, against a reduction of volume of sixty-three, and the difference measures the loss by decomposition during the drying.

**Second statement.** The maximum concentration of hydrogen cyanide is fixed by its reaction with itself instead of by evaporation, and the three-term model predicts it correctly.

**Third statement.** The end-of-season residue, with four hundred micromoles per litre of cyanide, two millimoles per litre of phosphate and sixty millimoles per litre of borate, is the environment closest to the conditions that laboratory syntheses require.

The third statement is the reason why the fifth season has moved all the measurements to the end of the drying instead of the moment of the filling.

## The surface film {#film}

The diary devotes three pages to a phenomenon that the team did not expect.

From day two hundred of the drying, a continuous amber-coloured film, a few tens of micrometres thick, appears on the surface of the pool.

| Day | Thickness of the film (µm) | Coverage of the surface |
|---|---|---|
| 200 | 3 | 20% |
| 280 | 8 | 60% |
| 360 | 14 | 95% |
| 440 | 19 | continuous |
| 520 | 24 | continuous, with fractures |

The film has three measured effects, and the team separated them with a control pool kept clean by daily scraping.

**First effect: it reduces evaporation.** The pool with the film lost water eighteen per cent more slowly than the clean one.

**Second effect: it screens the light.** Under the film the ultraviolet radiation measured is seven per cent of the incident radiation.

**Third effect: it concentrates the solutes.** The film adsorbs the organic compounds, and its analysis gives local concentrations up to a hundred times those of the solution beneath.

| Quantity | Pool with film | Scraped pool |
|---|---|---|
| loss of water in 300 days | 71% | 87% |
| ultraviolet at the bottom | 7% | 94% |
| maximum hydrogen cyanide | 410 µmol/L | 290 µmol/L |
| maximum adenine | 24 nmol/L | 9 nmol/L |

The last two rows are the result that the diary considers most important: the pool with the film accumulates more products than the clean one, in spite of the lower evaporation.

The explanation is that the screening reduces the photolysis of the products more than it reduces their production, because the production takes place mostly in the atmosphere and on the surface of the film, while the destruction takes place in solution.

The diary notes that this result was predictable and that nobody had predicted it, and that the control pool had been prepared for quite another purpose, that is, to measure the effect of the film on evaporation.

## Questions {#esercizi}

::: esercizio The renewal time [base]
With a volume of 240 cubic metres and a flow of 0.8 cubic metres per day, what is the renewal time?
>>> soluzione
$240/0.8 = 300$ days.
:::

::: esercizio The loss in the wet phase [medio]
Why does the ratio between the concentration in the pool and that in the inlet measure the decomposition?
>>> soluzione
Because in the steady state, if the renewal of the water were the only way out, the concentration in the pool would equal the incoming one. Any deviation downwards measures the fraction that decomposes during the residence time.
:::

::: esercizio The predicted maximum [avanzato]
Derive the formula of the maximum concentration and discuss what it depends on.
>>> soluzione
Setting the derivative to zero in the three-term equation gives $ec = k_1 c + k_2 c^2$, and dividing by $c$ one obtains $c_{\max} = (e - k_1)/k_2$. The maximum exists only if the relative rate of evaporation exceeds the hydrolysis constant, otherwise the concentration falls from the very start.
:::
