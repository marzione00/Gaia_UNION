---
id: m12
titolo: How much life a planet can sustain
sottotitolo: Estimate of the available chemical energy and of the biomass that follows from it
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: phototrophs and chemotrophs; autotrophs and heterotrophs; Gibbs energy; metabolism
fonti: T. M. Hoehler, B. B. Jørgensen, Nature Reviews Microbiology 11, 83 (2013); A. M. Shaw, Astrochemistry, §8.3; Book of the galaxy, chapter “Energy, enzymes and catalysis”, section “Metabolism and energy”
c-gr: g/9.81
c-fluxp: 100*flux
---

The fragment of iron meteorite along the eastern track of {{colonia}} serves Ilse Brandt as the starting point for the estimate that closes the first half of the course.

The question is how much life an environment can sustain, and the answer passes through energy.

## The chain of the calculation {#catena}

The estimate proceeds in four steps.

**First step.** One identifies the reaction that supplies energy, with its reactants.

**Second step.** One calculates the energy released per mole of limiting reactant.

**Third step.** One estimates the rate at which that reactant arrives in the environment.

**Fourth step.** One divides the power obtained in this way by the requirement of an organism.

The most uncertain step is the third, because it depends on geology instead of on chemistry.

## The reaction on this planet {#reazione}

{{pianeta}} has an atmosphere of {{pBar|4}} bar made mainly of carbon dioxide, no liquid water at the surface and hydrogen produced by the alteration of the rocks at depth.

The candidate reaction is methanogenesis:

$$\mathrm{CO_2} + 4\,\mathrm{H_2} \longrightarrow \mathrm{CH_4} + 2\,\mathrm{H_2O}$$

with a standard Gibbs energy of minus 193 kilojoules per mole of carbon dioxide at twenty-five degrees, referred to the dissolved species at one mole per litre.

Under the conditions of the deep aquifer, with hydrogen at 0.8 millimoles per litre, carbon dioxide at 12 millimoles per litre and methane at 0.05 millimoles per litre, at forty degrees, the reaction quotient is

$$Q = \frac{5\times10^{-5}}{1.2\times10^{-2} \times (8\times10^{-4})^4} = 1.0\times10^{10} ,$$

and the actual change

$$\Delta G = -193 + 8.314\times10^{-3} \times 313 \times \ln(1.0\times10^{10}) = -193 + 60 = -133 \ \text{kJ/mol} .$$

The value stays amply negative, so the reaction is available as a source of energy.

## How much hydrogen arrives {#idrogeno}

The limiting reactant is hydrogen, produced by serpentinisation, that is, by the oxidation of the iron of silicates by water.

The rate of production is estimated from the speed at which the water penetrates the crust and from the amount of iron available.

| Quantity | Value estimated for this planet |
|---|---|
| area of the crust involved | 2.0×10¹² m² |
| depth of the reaction zone | 3 km |
| content of oxidisable iron | 4% by mass |
| speed of advance of the reaction | 0.2 mm/year |
| hydrogen produced per cubic metre of rock | 90 mol |

The annual production comes out at

$$n = 2.0\times10^{12} \times 2.0\times10^{-4} \times 90 = 3.6\times10^{10} \ \text{mol/year} ,$$

where the second factor is the thickness of rock altered in a year.

## The available power {#potenza}

With four moles of hydrogen per mole of carbon dioxide and 133 kilojoules released per mole of carbon dioxide:

$$P = \frac{3.6\times10^{10}}{4} \times 133{,}000 = 1.2\times10^{15} \ \text{J/year} ,$$

that is,

$$\frac{1.2\times10^{15}}{3.16\times10^{7}} = 3.8\times10^{7} \ \text{W} ,$$

thirty-eight megawatts for the whole planet.

The comparison with the light received is instructive: {{pianeta}} intercepts {{fluxp|1}} per cent of the terrestrial flux, that is, about 854 watts per square metre, for a total power of $8.4\times10^{16}$ watts on the cross-section of the planet.

The chemical energy available is therefore one part in two billion of the light energy, and this disproportion is general: chemosynthesis works with tiny budgets compared with photosynthesis.

## How much biomass {#biomassa}

The last step requires the requirement of an organism.

A bacterium in active growth consumes between $10^{-13}$ and $10^{-12}$ watts; one in maintenance, without growing, consumes between $10^{-17}$ and $10^{-15}$ watts, values measured in the deep sediments of the Earth.

| Regime | Power per cell (W) | Cells sustainable with 3.8×10⁷ W |
|---|---|---|
| fast growth | 1×10⁻¹² | 3.8×10¹⁹ |
| slow growth | 1×10⁻¹⁵ | 3.8×10²² |
| maintenance | 1×10⁻¹⁷ | 3.8×10²⁴ |

The corresponding mass, with $10^{-15}$ kilograms per cell, goes from about forty tonnes in the first case to about four million tonnes in the last.

The interval covers five orders of magnitude, and this is the main limit of the estimate: the result depends on the metabolic regime assumed much more than on the geology.

The deep biosphere of the Earth, as measured, is in the maintenance regime, with generation times estimated in centuries or millennia.

## What the estimate teaches {#insegna}

Brandt closes with three observations.

**First observation.** The question “is it habitable?” translates into “how much chemical energy arrives, and at what rate?”, and the answer is built with geology.

**Second observation.** The powers involved are tiny compared with light, so a chemosynthetic planet hosts a poor biosphere even when it is habitable.

**Third observation.** The greatest uncertainty lies in the requirement per cell instead of in the planetary quantities, so improving the estimate calls for microbiology instead of geophysics.

The third observation is the one that the notebook of barriers records as the lesson of method: in a chain estimate it is best to look for the most uncertain factor before refining the others.

## The same estimate for four environments {#quattro}

The method applies to any environment, and Brandt has it carried out on three cases besides this planet.

| Environment | Reaction | Estimated power (W) | Cells in maintenance |
|---|---|---|---|
| {{pianeta}}, deep aquifer | methanogenesis | 3.8×10⁷ | 3.8×10²⁴ |
| ocean under ice, typical case | oxidation of sulfides | 1×10⁹ | 1×10²⁶ |
| deep crust of the Earth | various, radiolytic hydrogen | 3×10⁸ | 3×10²⁵ |
| surface of the Earth, photosynthesis | oxygenic photosynthesis | 1×10¹⁴ | off the scale |

The last row is off the scale, and the comparison is the point of the table. Photosynthesis supplies five or six orders of magnitude more energy than any chemical source.

The consequence for astrobiology is that a chemosynthetic planet hosts a poor biosphere, difficult to detect at a distance, because atmospheric biosignatures require large fluxes.

| Quantity | Photosynthetic biosphere | Chemosynthetic biosphere |
|---|---|---|
| primary production | 10¹⁷ g of carbon per year | 10⁹-10¹¹ |
| biomass | 10¹⁷-10¹⁸ g | 10¹³-10¹⁶ |
| generation time | days or years | centuries or millennia |
| atmospheric signature | abundant oxygen | difficult to distinguish from the background |

The third row explains the first: for equal biomass, a renewal a thousand times slower produces fluxes a thousand times smaller.

The notebook of barriers notes that a chemosynthetic biosphere can be large in mass and invisible in flux, and that this combination is the most difficult to detect.

## Questions {#esercizi}

::: esercizio The limiting reactant [base]
Why is hydrogen the limiting reactant of methanogenesis on this planet?
>>> soluzione
Because carbon dioxide is abundant in the atmosphere and in the waters, while hydrogen is produced slowly by the alteration of the rocks at depth. The rate of the reaction therefore depends on the supply of hydrogen.
:::

::: esercizio The power per cell [medio]
With an available power of 5 MW and a requirement of 10⁻¹⁶ W per cell, how many cells are sustained?
>>> soluzione
$5\times10^{6}/10^{-16} = 5\times10^{22}$ cells, which with $10^{-15}$ kilograms each correspond to fifty thousand tonnes.
:::

::: esercizio The most uncertain factor [avanzato]
List the uncertainties of the estimate in order of weight and indicate which measurement would reduce them.
>>> soluzione
The heaviest is the requirement per cell, which covers four or five orders of magnitude depending on the metabolic regime, and it can be reduced only by measuring the consumption of microorganisms under maintenance conditions, which is difficult because the generation times are centuries long.
:::
