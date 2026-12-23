---
id: m02
titolo: The greenhouse effect and the one-layer model
sottotitolo: From the emissivity to the surface temperature
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: greenhouse effect; emissivity; one-layer model; equilibrium temperature; Stefan–Boltzmann law; radiative balance; albedo
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; notebook of the zone of {{colonia}}; Book of the galaxy, chapter “The habitable zone”, section “The greenhouse effect”
c-gr: g/9.81
c-co2p: 100*co2
---

The radiometric base on the northern edge of the plateau measures the infrared emission of the ground and of the sky, and this module obtains from those measurements the emissivity of the atmosphere.

## The one-layer model {#modello}

| Hypothesis | Content |
|---|---|
| the atmosphere is a thin layer at a single temperature | simplification |
| it is transparent to the radiation of the star | good approximation in the visible |
| it absorbs a fraction of the infrared radiation of the ground | emissivity $\varepsilon$ |
| it re-emits upwards and downwards in equal parts | consequence of the equilibrium |

The fourth row produces the greenhouse effect, because half of the radiation absorbed returns to the ground and is added there to the flux of the star.

| Quantity | Expression |
|---|---|
| surface temperature | $T_s=T_{eq}[2/(2-\varepsilon)]^{1/4}$ |
| null emissivity | $T_s=T_{eq}$ |
| unitary emissivity | $T_s=T_{eq}\cdot2^{1/4}=1.189\,T_{eq}$ |
| limit of the model | no emissivity allows more than nineteen per cent of increase |

The last row is the limit that makes the model inadequate for Venus, where the surface temperature exceeds the equilibrium one by a factor of 3.25, and the notebook of the zone signals it before applying it.

## The emissivity of {{pianeta}} {#emissivita}

| Quantity | Value |
|---|---|
| equilibrium temperature | 318.19 kelvins |
| mean surface temperature | 321.03 kelvins |
| ratio | 1.00893 |
| emissivity obtained from the model | 0.070 |

The last row follows from the inversion of the formula, and the value is small because the local atmosphere is worth {{pBar|3}} bar, with {{co2p|1}} per cent of carbon dioxide.

| Comparison | {{pianeta}} | Earth | Mars |
|---|---|---|---|
| surface pressure | {{pBar|3}} bar | 1.013 | 0.006 |
| emissivity in the one-layer model | 0.070 | 0.77 | 0.06 |
| greenhouse effect | 2.84 degrees | 32.7 | 5 |

The three columns show that {{pianeta}} is placed beside Mars instead of beside the Earth, and the pressure is the quantity that explains the placing.

## From the pressure to the emissivity {#pressione}

| Mechanism | Content |
|---|---|
| absorption of a line | discrete lines of the greenhouse gases |
| broadening by pressure | the lines broaden with the density |
| absorption of a continuum | it appears at high pressure, by collisions |
| consequence | the emissivity grows more than linearly with the pressure |

The third row is the mechanism that makes the atmosphere of Venus opaque in the infrared, and it is missing entirely at pressures of a few millibar.

| Pressure of carbon dioxide | Emissivity estimated |
|---|---|
| 0.003 bar | 0.07 |
| 0.03 | 0.21 |
| 0.3 | 0.48 |
| 3 | 0.76 |
| 30 | beyond the limit of the model |

The last row leaves the field of validity, because beyond that pressure the one-layer model is to be replaced with a calculation with several layers.

## The direct measurement {#diretta}

| Quantity measured by the base | Value |
|---|---|
| infrared emission of the ground at midday | 1,080 watts per square metre |
| infrared radiation descending from the sky | 38 watts per square metre |
| ratio | 0.035 |
| emissivity deduced | 0.070 |

The last row follows from the ratio multiplied by two, because the layer radiates half downwards and half upwards, and it coincides with the value obtained from the temperatures.

| Check | Method | Result |
|---|---|---|
| from the temperatures | inversion of the model | 0.070 |
| from the infrared fluxes | ratio between descending and ascending | 0.070 |
| agreement | within the uncertainty of the measurements | yes |

The third row is the result that the notebook of the zone considers the confirmation of the model on this planet, and Baldracchi records that the agreement holds because the atmosphere is truly thin and almost isothermal.

## What the model does not describe {#nondescrive}

| Phenomenon | In the model |
|---|---|
| clouds, which reflect and absorb | no |
| convection, which transports heat with no radiation | no |
| variation of the temperature with the altitude | no |
| partial absorption of the stellar radiation | no |
| feedback of the water vapour | no |

The five negative rows are all present on a planet with a dense atmosphere, and their absence explains why the model works on {{pianeta}} and fails on Venus.

| Planet | One-layer model | Error |
|---|---|---|
| {{pianeta}} | adequate | below one degree |
| Mars | adequate | about two degrees |
| Earth | approximate | about ten degrees |
| Venus | inadequate | over four hundred degrees |

The last row shows the complete failure, because the surface temperature of Venus exceeds the equilibrium one by 3.25 times while the model allows 1.19 at most.

## The measurements of the base {#base}

| Quantity | Midday | Midnight |
|---|---|---|
| stellar flux at the ground | 3,010 watts per square metre | null |
| infrared emission of the ground | 1,080 | 406 |
| infrared radiation descending | 38 | 15 |
| temperature of the ground | 84 degrees | 13 |

The third row falls at night in proportion to the second, and this confirms that the atmospheric layer follows the temperature of the ground instead of conserving heat of its own.

| Ratio between descending and ascending | Midday | Midnight | Mean of the series |
|---|---|---|---|
| value | 0.035 | 0.037 | 0.035 |
| emissivity deduced | 0.070 | 0.074 | 0.070 |

The second row stays constant within six per cent between day and night, and the notebook of the zone reports it as evidence that the emissivity is a property of the atmosphere instead of a consequence of the daytime heating.

## Why on this planet the greenhouse is irrelevant {#irrilevante}

| Quantity | Value |
|---|---|
| surface pressure | {{pBar|3}} bar |
| column of carbon dioxide | about 3 millibar |
| equivalent terrestrial column | about 0.4 millibar |
| ratio | 7.5 |

The fourth row shows that {{pianeta}} has more carbon dioxide than the Earth in column, and nevertheless a greenhouse effect twelve times smaller: the difference lies in the broadening by pressure, absent at nine millibar of total pressure.

| Factor | Earth | {{pianeta}} |
|---|---|---|
| carbon dioxide in column | 0.4 millibar | 3 |
| water vapour in column | about 25 millimetres of precipitable water | negligible |
| total pressure | 1.013 bar | {{pBar|3}} |
| greenhouse effect | 32.7 degrees | 2.84 |

The second row contains the contribution that is missing entirely: on the Earth the water vapour produces about two thirds of the greenhouse effect, and here the water does not stay in the atmosphere.

## The model with several layers {#piustrati}

| Number of layers | Ratio between surface and equilibrium temperature |
|---|---|
| 0 | 1.000 |
| 1, with unitary emissivity | 1.189 |
| 2 | 1.316 |
| 3 | 1.414 |
| n | $(n+1)^{1/4}$ |

The last row generalises the model, and it shows that in order to reach the ratio of 3.25 of Venus a hundred and eleven opaque layers would be needed, that is, an atmosphere of tens of bar.

| Planet | Ratio measured | Equivalent layers |
|---|---|---|
| {{pianeta}} | 1.009 | less than one, partly opaque |
| Earth | 1.13 | less than one, partly opaque |
| Venus | 3.25 | about 111 |

The third row is the reason why the one-layer model does not describe Venus, and the notebook of the zone cites it as a reminder of the limit of validity.

## The path of the radiation {#percorso}

| Passage | Quantity on {{pianeta}} |
|---|---|
| flux incident at midday | 3,010 watts per square metre |
| reflected by the surface and by the atmosphere | 721 |
| absorbed by the ground | 2,289 |
| emitted by the ground in the infrared | 1,080 on average by day |
| absorbed by the atmosphere | 76 |
| returned to the ground at midday | 38 |

The last row is the flux that produces the greenhouse effect of {{pianeta}}, and the notebook of the zone records that it is worth one point two per cent of the incident flux; averaged over the day and the night it descends to 21 watts per square metre, and those are the ones that are worth the 2.84 degrees.

| Comparison | {{pianeta}} | Earth |
|---|---|---|
| flux returned to the ground | 38 watts per square metre | about 340 |
| fraction of the incident flux | 1.2 per cent | 25 |

The second row shows a difference of twenty times, which corresponds to the difference in the greenhouse effect once account is taken of the dependence on the fourth root.

## The atmosphere of {{pianeta}} {#atmosfera}

| Component | Fraction | Partial pressure |
|---|---|---|
| carbon dioxide | {{co2p|1}} per cent | 3.06 millibar |
| nitrogen | 51.2 | 4.61 |
| argon | 11.9 | 1.07 |
| other gases | 2.9 | 0.26 |

The first row is the only component that absorbs in the infrared appreciably, and its partial pressure of three millibar determines the emissivity of 0.070.

| Quantity | Value |
|---|---|
| mass of the atmosphere per unit of surface | 111 kilograms per square metre |
| overall mass | 3.9×10¹⁶ kilograms |
| comparison with the terrestrial atmosphere | 7.5×10⁻³ |
| time of escape estimated for the hydrogen | below the million years |

The last row explains the absence of water vapour: the exposed water evaporates, the ultraviolet radiation of {{stella}} dissociates it and the hydrogen escapes, so the planet loses water instead of accumulating it in the atmosphere.

## What would be needed in order to heat the planet {#scaldare}

| Intervention | Effect on the surface temperature |
|---|---|
| to take the carbon dioxide to 0.3 bar | emissivity to 0.48, surface to 68 degrees |
| to take the albedo from 0.24 to 0.10 | equilibrium at 59 degrees |
| to move the orbit away by thirteen per cent | equilibrium at 26 degrees |

The first two rows would worsen the condition of the planet, because {{pianeta}} is already too hot for liquid water: the local problem is the excess of flux instead of the shortfall.

| Quantity | Value required for liquid water at the surface |
|---|---|
| mean surface temperature | between 0 and 100 degrees, already satisfied |
| atmospheric pressure | at least 0.2 bar, that is, twenty-two times the present one |
| flux | below the limit of recent Venus, that is, 79 per cent of the present one |

The last row is the condition that no local intervention can satisfy, because it depends on the distance from the star.

## The sounding of the atmosphere {#sondaggio}

| Altitude | Pressure | Temperature measured |
|---|---|---|
| ground | 9.0 millibar | 321.0 kelvins |
| 2 kilometres | 7.1 | 302 |
| 5 | 4.8 | 281 |
| 10 | 2.4 | 262 |
| 20 | 0.6 | 248 |

The five rows give a mean gradient of 5.9 kelvins per kilometre in the first ten, much lower than the terrestrial value of 6.5, because the atmosphere is too rarefied to sustain a vigorous convection.

| Quantity | Value |
|---|---|
| mean temperature weighted on the atmospheric mass | 271 kelvins |
| temperature of the layer in the model | 269.9 |
| difference | 1.1 |
| uncertainty of the sounding | 2.0 |

The third row falls within the fourth, and this coincidence is the reason why the one-layer model works on {{pianeta}}: the atmosphere, weighted on the mass, behaves truly like a single layer.

## Questions {#esercizi}

::: esercizio The factor of two [base]
Why does the factor of two appear in the formula of the surface temperature in the model?
>>> soluzione
Because the atmospheric layer re-emits half of the radiation absorbed downwards and half upwards: the flux that returns to the ground is added to that of the star.
:::

::: esercizio The limit of the model [medio]
What is the maximum heating that the one-layer model can produce?
>>> soluzione
A factor of $2^{1/4}=1.189$, that is, nineteen per cent of the equilibrium temperature, reached with unitary emissivity: beyond that value a calculation with several layers is required.
:::

::: esercizio Two roads to the same emissivity [avanzato]
Why does the agreement between the two determinations of the emissivity confirm the model?
>>> soluzione
Because the two roads use independent data. The first inverts the formula starting from the equilibrium and surface temperatures, measured with a radiometer and probes of the ground. The second takes the ratio between the infrared radiation descending and that emitted by the ground, measured by the same base with different instruments. The model ties the two quantities, so if it were inadequate the two values would diverge. On {{pianeta}} they coincide at 0.070 both, and the reason is that the atmosphere is thin and almost isothermal, that is, precisely as much as the model presupposes.
:::
