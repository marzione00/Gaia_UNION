---
id: m11
titolo: Measuring water activity
sottotitolo: The instrument that distinguishes the water present from the water available
tipo: strumento
livello: applica
minuti: 40
luogo: sito:stazione
concetti: water activity; water as a solvent; habitable environment; energy sources for life; vapour pressure
fonti: J. E. Hallsworth et al., Limits of Life in MgCl₂-Containing Environments: Chaotropicity Defines the Window, Environmental Microbiology 9 (2007) 801-813; W. D. Grant, Life at Low Water Activity, Philosophical Transactions of the Royal Society B 359 (2004) 1249-1267; W. J. Scott, Water Relations of Food Spoilage Microorganisms, Advances in Food Research 7 (1957) 83-127; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 5; Book of the galaxy, chapter “What life is”, section “What makes an environment habitable”
---

## Why the water present is not enough {#perche}

A saturated brine is three quarters water, almost as much as a potato, and very few known organisms grow in the first while many grow in the second.

The quantity that explains the difference is called water activity, is indicated by $a_w$, and measures the water available instead of the water present.

The definition is the ratio of the vapour pressure of the solution to that of pure water at the same temperature:

$$a_w = \frac{p}{p_0} .$$

It is one for pure water and falls towards zero as the solutes bind the water molecules, taking them away from what is available.

## What the instrument measures {#misura}

The chilled-mirror dew point hygrometer, which the station uses, measures the relative humidity of the air in equilibrium with the sample in a closed chamber.

At equilibrium, the relative humidity of the air equals the water activity of the sample, because both express the same ratio of vapour pressures.

The way it works is direct. A metal mirror is cooled until condensation appears on it, detected by a reflected beam of light; the temperature of the mirror at that moment is the dew point, from which one obtains the vapour pressure of the air, and therefore the ratio sought.

The resolution of the station’s instrument is 0.003 units of activity, and a measurement requires between three and ten minutes, that is, the time the sample takes to come into equilibrium with the air of the chamber.

## The limits for life {#limiti}

Decades of measurements on terrestrial organisms have established precise thresholds, and the table gathers them.

| Water activity | Organisms that grow |
|---|---|
| 1.00 - 0.98 | almost all |
| 0.97 - 0.95 | most bacteria |
| 0.94 - 0.90 | many yeasts, some bacteria |
| 0.89 - 0.80 | moulds, halophilic bacteria |
| 0.79 - 0.70 | xerophilic moulds, osmophilic yeasts |
| 0.69 - 0.61 | very few specialised fungi |
| below 0.61 | no stable growth documented |

The lower limit, around 0.61, is one of the few numbers that astrobiology uses as a quantitative criterion of habitability, and corresponds to the fungus *Xeromyces bisporus*, grown in the laboratory at 0.605. For the spores of another fungus a cell division has been observed at 0.585, the lowest value reported so far.

The value has a physical reason. Below that threshold the shell of water molecules around the proteins gets thin enough to compromise their folding, and a badly folded enzyme loses its function.

## The station’s measurements {#stazione}

The station measures the water activity of every sample that arrives, and the table gives the typical values for the area.

| Sample | Water activity | Growth possible |
|---|---|---|
| ice of the seracs, melted | 0.999 | yes, at a suitable temperature |
| surface regolith | 0.08 | no |
| regolith at a depth of 2 m | 0.31 | no |
| salt crust of the crater | 0.54 | no |
| brine of the fractures | 0.67 | at the limit |
| soil of the greenhouses | 0.96 | yes |
| damp wall of the tunnel | 0.88 | yes, for moulds and halophiles |

Two rows deserve attention. The brine of the fractures, at 0.67, lies just above the threshold of the specialised fungi and below that of any known bacterium: it is the most interesting sample on the planet and at the same time the least promising.

The damp wall of the tunnel, at 0.88, would be habitable for several terrestrial organisms, and its temperature, minus twelve degrees, would block almost all of them anyway. Habitability requires all the requirements to be satisfied together.

## How the activity is lowered {#abbassa}

Three causes lower water activity, and the station distinguishes them because they have different consequences.

**Dissolved solutes.** Every dissolved particle binds water molecules. For an ideal solution Raoult’s law holds, $a_w = x_{\text{water}}$, that is, the activity equals the mole fraction of the water. A saturated solution of sodium chloride gives 0.75, one of calcium chloride 0.30.

**Adsorption on surfaces.** In a soil or in a porous rock, the first water molecules bond strongly to the surface of the minerals and remain unavailable.

**Capillarity.** In very narrow pores the curvature of the meniscus lowers the vapour pressure, according to the Kelvin relation.

The distinction counts because solutes can be diluted, adsorption is overcome with heat, and capillarity depends on the structure of the material.

## What the instrument does not say {#tace}

Three limits, which the notebook of definitions gives beside the procedure.

**It does not say how much water there is**, it says how much is available. A sample with little water all of it free and one with much water all of it bound can give the same value.

**It does not say whether the availability lasts.** An instantaneous measurement on a sample that is drying out gives a value that will change.

**It says nothing about the composition.** Two brines with the same activity can have different solutes, one of which is toxic.

Priya Raghavan adds a fourth limit, which concerns the greenhouses: the water activity of the soil changes with temperature by about 0.002 units per degree, so a measurement should always be accompanied by the temperature at which it was made.

## Questions {#esercizi}

::: esercizio Present and available [base]
Why does a saturated brine contain almost as much water as a potato and make much less of it available?
>>> soluzione
Because the dissolved salts bind the water molecules, lowering the vapour pressure of the solution and therefore the activity. The water is present in quantity and unavailable to organisms.
:::

::: esercizio The dew point [medio]
How does a chilled-mirror hygrometer manage to measure the water activity of a sample?
>>> soluzione
It measures the relative humidity of the air in equilibrium with the sample in a closed chamber, cooling a mirror until condensation appears. At equilibrium the relative humidity equals the water activity of the sample.
:::

::: esercizio Raoult’s law [avanzato]
A solution contains 1.0 mole of sodium chloride in 10.0 moles of water. Estimate the water activity, taking the dissociation as complete.
>>> soluzione
The salt gives 2.0 moles of ions. The mole fraction of the water is $10.0/(10.0+2.0) = 0.833$, so $a_w \approx 0.83$ according to Raoult. The real value is a little lower, because the solution is not ideal.
:::

::: esercizio All the requirements together [medio]
Why does the wall of the tunnel, with an activity of 0.88, remain inhospitable?
>>> soluzione
Because its temperature, minus twelve degrees, blocks almost all the organisms that that water activity would allow. Habitability requires the requirements to be satisfied all together, and the most stringent one decides.
:::
