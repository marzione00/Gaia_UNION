---
id: m05
titolo: The disturbed reactor
sottotitolo: Six disturbances recorded by the probe of a working reactor
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: disturbance of an equilibrium; reaction quotient; change of total pressure; inert gas at constant volume; addition of a reactant; removal of a product
fonti: O. Levenspiel, Chemical Reaction Engineering, 3rd edition, Wiley, 1999, chapters 1 and 5; M. Appl, Ammonia, Wiley-VCH, 1999, chapter 3; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 15-6; Book of the galaxy, chapter “Disturbing the equilibrium”, section “Le Chatelier’s principle”
---

## Where the data come from {#provenienza}

The station’s experimental reactor is a twenty-litre vessel with a piston, a heater, six sensors and a sampling probe that draws a hundred microlitres every ten seconds and sends them to a gas chromatograph.

The reaction charged is the dimerisation of nitrogen dioxide, chosen because it is fast, reversible and has a large enthalpy. The table gathers six disturbances imposed in sequence during a day of trials, with the composition before and thirty seconds after.

| Trial | Disturbance | NO₂ before | NO₂ after | p before (bar) | p after (bar) |
|---|---|---|---|---|---|
| 1 | volume from 20 to 10 L | 29.8 | 50.7 | 1.02 | 1.91 |
| 2 | volume from 10 to 20 L | 50.7 | 29.9 | 1.91 | 1.02 |
| 3 | argon until the pressure doubles, fixed volume | 29.8 | 29.8 | 1.02 | 2.04 |
| 4 | argon at constant pressure, volume up by a quarter | 29.8 | 24.9 | 1.02 | 1.02 |
| 5 | da 80 a 110 °C | 29.8 | 36.2 | 1.02 | 1.21 |
| 6 | removal of 20 % of the dimer | 29.8 | 28.6 | 1.02 | 0.97 |

The concentrations of dioxide are in millimoles per litre.

## First observation: compression and its inverse {#compressione}

Trials 1 and 2 are the inverse of each other, and the comparison serves as a check of consistency.

When the volume is halved, the concentration of dioxide goes from 29.8 to 50.7 millimoles per litre. The immediate doubling would have taken it to 59.6, so the shift towards the dimer has consumed 8.9 of them, that is, fifteen per cent.

When the volume is doubled it comes back to 29.9, within the error of the initial value. The system is reversible, and this confirms that the trials measure a shift of equilibrium instead of a degradation or a loss.

The pressure follows the same pattern. When the volume is halved the pressure goes from 1.02 to 1.91 bars instead of to 2.04, because the shift has made molecules disappear.

## Second observation: the two argons {#argon}

Trials 3 and 4 are the ones that the notebook gives over a full page, because they refute the hasty application of the principle.

In trial 3, the argon was added at fixed volume until the total pressure doubled. The concentration of dioxide stayed at 29.8, identical to the third figure. The system did not move, because the concentrations of the participants did not change.

In trial 4, the argon was added leaving the piston free, so that the total pressure stayed at 1.02 bars. The volume grew by a quarter and the concentration of dioxide fell to 24.9 millimoles per litre. Dilution alone would have taken it to 23.8: the smaller fall is the sign that the system has shifted towards the dioxide, as in an expansion.

The comparison between the two trials is the most useful experimental result of the whole day, and Ingrid has every new technician comment on it.

## Third observation: heating {#riscaldamento}

Trial 5 shows the effect of temperature.

Going from 80 to 110 degrees, that is, from 353 to 383 kelvins, the dioxide goes from 29.8 to 36.2 millimoles per litre: an increase of twenty-one per cent for thirty degrees. The reaction is exothermic with an enthalpy of minus 57.2 kilojoules per mole, so heating shifts it towards the reactants.

The whole increase comes from the shift, because at constant volume heating by itself leaves the concentrations where they are. The pressure rises from 1.02 to 1.21 bars, and there the contributions are two: the ratio between the temperatures would take it to 1.11, and the rest comes from the extra molecules.

## Fourth observation: the removal {#prelievo}

Trial 6 simulates one step of a removal of product, taking away at a stroke a fifth of the dimer present.

The dioxide falls from 29.8 to 28.6 millimoles per litre, that is, by four per cent. The shift goes towards the product, as predicted, because taking away a product reduces the quotient and the system rebuilds it.

The size is modest, and the reason deserves attention. The removal was made once only, and the system compensated by rebuilding six tenths of the dimer taken away. The notebook gives the comparison with the acetate plant: there too, removing twenty per cent of the water formed once only shifts the conversion by little more than two points, while the continuous distillation takes it from sixty-seven to ninety-two per cent.

## Fifth observation: what the table does not say {#manca}

Ingrid closes the trials with the list of what the data do not contain.

The readjustment times. All the readings are at thirty seconds, and the reactor may have arrived at equilibrium in two seconds or still be on its way. A trial with readings every second has been scheduled.

Combined disturbances. All the trials change one quantity at a time, while a real plant changes pressure and temperature together, and the sum of the separate effects does not necessarily coincide with the effect of the simultaneous change.

The calculated constants. The table gives compositions, and the constant at each temperature has to be worked out, which requires the extinction coefficient and the balance on the total nitrogen.

## Questions {#esercizi}

::: esercizio The check of reversibility [base]
Why are trials 1 and 2 together worth more than trial 1 alone?
>>> soluzione
Because the return to the initial value proves that the change observed is a shift of equilibrium instead of a loss, a degradation or an error of the instrument.
:::

::: esercizio The two argons [medio]
From the data of trials 3 and 4, explain why argon at fixed volume shifts nothing.
>>> soluzione
Because neither the number of moles of the participants nor the volume changes, so their concentrations stay identical and the quotient stays equal to the constant. The increase in total pressure is due to the argon alone.
:::

::: esercizio The modest removal [avanzato]
Why does removing twenty per cent of the dimer once only shift the dioxide by just four per cent, while distilling off the water takes the conversion of the acetate from sixty-seven to ninety-two per cent?
>>> soluzione
Because the first is a single removal, which the system makes up for by rebuilding about six tenths of what was taken away; the second is continuous, so the quotient always stays below the constant and the shifts add up.
:::

::: esercizio The two contributions to the pressure [avanzato]
In trial 5, how are the two contributions to the increase in pressure separated?
>>> soluzione
By multiplying the initial pressure by the ratio between the absolute temperatures, which gives the pressure there would be without a shift; the rest of the increase is due to the extra molecules produced by the dissociation of the dimer.
:::
