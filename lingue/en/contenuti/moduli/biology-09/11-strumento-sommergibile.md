---
id: m11
titolo: The submersible and the sampler
sottotitolo: How to bring a fluid at sixty bars to the surface without losing its gases
tipo: strumento
livello: applica
minuti: 45
luogo: sito:sonda
concetti: alkaline chimneys; Henry's law; serpentinisation; chemosynthesis
fonti: J. B. Corliss et al., Science 203, 1073 (1979); D. C. Harris, Quantitative Chemical Analysis, 10th ed., ch. 24; Book of the galaxy, chapter “Hydrothermal vents and early metabolism”, section “The discovery of the vents”
c-gr: g/9.81
---

The probe station houses the colony’s submersible, a vehicle for two people with an endurance of eight hours and an operating depth of two thousand metres.

The module describes the vehicle and, above all, the instrument that justifies its existence: the compensated piston sampler.

## The vehicle {#mezzo}

| Characteristic | Value |
|---|---|
| crew | 2 |
| endurance | 8 h |
| operating depth | 2,000 m |
| cruising speed | 1.2 knots |
| payload for instruments | 180 kg |
| manipulator arms | 2, with seven degrees of freedom |
| lighting | 4 floodlights, 12,000 lumens in total |

The operating depth covers all three known fields, and the payload determines how many samplers can be carried on a dive: six at simple pressure or two compensated ones.

The choice between the two configurations is the compromise that every dive requires, and the register of the chimneys reports that out of forty-one dives the compensated configuration was chosen nineteen times.

## Why a fluid loses its gases {#perde}

A fluid at a pressure of sixty bars in equilibrium with hydrogen at a partial pressure of eight bars contains, by Henry’s law, about six millimoles per kilogram.

When it is brought to the surface, where the total pressure falls to three and a half bars, the hydrogen in excess of the equilibrium forms bubbles and escapes.

| Step | Pressure | Hydrogen retained |
|---|---|---|
| at the mouth, 610 m | 58 bar | 9.4 mmol/kg |
| at 300 m | 30 bar | 9.4 mmol/kg, no bubbles |
| at 100 m | 12 bar | 8.8 mmol/kg, first bubbles |
| at 20 m | 5.4 bar | 6.1 mmol/kg |
| at the surface | 3.6 bar | 4.2 mmol/kg |

The third row marks the beginning of the loss: as long as the total pressure exceeds the sum of the partial pressures of the dissolved gases, no bubble forms.

The condition is written

$$p_{\text{total}} > \sum_i p_i ,$$

and for the fluid of the northern field the sum is about sixteen bars, so the bubbles begin above a depth of a hundred and forty metres.

## The compensated piston sampler {#campionatore}

The principle is simple: to keep the sample at the sampling pressure throughout the ascent.

| Component | Function |
|---|---|
| titanium cylinder | contains the sample |
| moving piston | separates the sample from the compensation fluid |
| precharged gas reservoir | maintains the pressure on the back of the piston |
| inlet valve | opens at the sampling and closes afterwards |
| pressure gauge | records the pressure during the ascent |
| temperature probe | records the thermal history |

The reservoir is precharged to a pressure equal to that of the sampling, so during the ascent the piston stays still and the sample does not expand.

The gauge records the pressure for the whole ascent, and the register of the chimneys considers that trace the quality check: a sample whose pressure has fallen by more than five per cent is discarded.

Out of a hundred and fourteen samples, nine were discarded for this reason.

## The other measurements in place {#inposto}

Some quantities are better measured on the sea floor than at the surface, because they change during the ascent.

| Quantity | Where it is measured | Why |
|---|---|---|
| temperature | in place | it changes at once |
| pH | in place | the loss of carbon dioxide alters it |
| redox potential | in place | the oxygen of the ascent alters it |
| conductivity | in place or afterwards | stable |
| hydrogen | in place or with a compensated sampler | it escapes |
| dissolved metals | afterwards, in the laboratory | stable if acidified |
| cells | afterwards, fixed in place | they burst |

The second row deserves a note: an alkaline fluid brought to the surface absorbs carbon dioxide from the air and its pH falls, so a measurement made in the laboratory underestimates the alkalinity.

The gap measured on ten samples is 0.7 units of pH on average, enough to change by four kilojoules per mole the energy calculated for a gradient.

## The limit that remains {#limite}

The submersible samples the mouth of a chimney, and the organisms live inside the walls.

Taking a fragment of wall is possible with the manipulators, and the fragment arrives at the surface with its gradient dissipated: the two faces reach equilibrium as soon as the flow is interrupted.

| What can be measured | On a fragment taken |
|---|---|
| mineralogical composition | yes |
| porosity and structure | yes |
| cells present | yes, if fixed at once |
| metabolic activity | partly, with incubations |
| gradient across the wall | no, it dissipates |
| reaction rates in place | no |

The last two rows are the reason why the Pagus Urtalha field counts so much: there the walls are reached without taking them away, and the microelectrodes measure the gradient while the flow goes on.

The register of the chimneys notes that an accessible field is worth more than a deep one, for the questions that require measurements in place.

## The instruments left on the sea floor {#fondo}

The report recommends permanent instruments, and the station has built two of them on trial.

| Instrument | Quantity measured | Endurance | Main problem |
|---|---|---|---|
| temperature probe chain | thermal profile over 20 m | 3 years | scaling of the sensors |
| permanent pH electrode | pH at one depth | 4 months | drift of the glass membrane |
| optical oxygen sensor | dissolved oxygen | 1 year | growth of biofilm on the window |
| automatic sampler | 24 programmed samples | 1 year | samples only, no measurement |
| conductivity probe | salinity and dilution | 2 years | scaling, as in the first row |

The column of the endurances shows the real problem of permanent instruments in a hydrothermal field: scaling.

An alkaline chimney precipitates calcium carbonate all the time, and any immersed surface is covered by a white veil.

| Duration of the immersion | Thickness of the scale | Effect on the measurements |
|---|---|---|
| 1 month | 0.1 mm | none |
| 3 months | 0.4 mm | delay in the thermal response |
| 6 months | 1.1 mm | errors on the pH over 0.3 units |
| 12 months | 2.6 mm | optical sensors unusable |

The third row fixes the maintenance interval: six months for the electrodes, a year for the thermal probes.

The ratio between cost and information remains favourable: a thermal probe chain produces in a year more data on the profile than a hundred dives would supply, and costs as much as three.

The register of the chimneys notes the general lesson on equipment: in an environment that precipitates minerals, the frequency of maintenance decides which measurements are possible more than the sensitivity of the instruments does.

## Questions {#esercizi}

::: esercizio When the bubbles form [base]
With a sum of the partial pressures of 16 bars, at what depth do the bubbles begin, on this planet?
>>> soluzione
The total pressure equals 16 bars when the hydrostatic one is about 12.4 bars, that is, at $1.24\times10^{6}/(1025 \times 8.69) = 139$ metres of depth.
:::

::: esercizio The pH that falls [medio]
Why does an alkaline fluid brought to the surface show a pH lower than the real one?
>>> soluzione
Because it absorbs carbon dioxide from the air, which reacts with the hydroxide ions forming bicarbonate and lowers the pH. The gap measured is 0.7 units on average, equal to about four kilojoules per mole on the energy of a gradient.
:::

::: esercizio The gradient that dissipates [avanzato]
Why does a fragment of wall lose its gradient once taken, and which measurements remain possible?
>>> soluzione
Because the gradient is maintained by the continuous flow of alkaline fluid on one side and of sea water on the other: as soon as the fragment is detached, the two sides communicate through the pores and the concentrations even out in seconds or minutes, depending on the thickness.
:::
