---
id: m11
titolo: The gas analysers of the outpost
sottotitolo: How a concentration of oxygen is measured and what falsifies it
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: oxygen reservoir; source and sink; steady state; biosignature; aerobic respiration
fonti: manual of the analysers of {{colonia}}; J. R. Morris et al., Biology: How Life Works, 2nd ed., §23.2; Book of the galaxy, chapter “Oxygen, endosymbiosis and complex cells”, section “The oxygen reservoir”
c-gr: g/9.81
---

The outpost on the ridge houses the second series of analysers, used as a reference independent of the one in the inhabited modules.

## The three principles of measurement {#principi}

| Type of sensor | Principle | Use |
|---|---|---|
| paramagnetic | oxygen is attracted by the magnetic field | reference of precision |
| electrochemical | current produced by a cell that consumes oxygen | widespread measurement, cheap |
| optical by fluorescence quenching | oxygen quenches the fluorescence of a dye | sensors in the reactors |

The first row exploits a rare property: among the common gases only oxygen and nitric oxide are strongly paramagnetic, so the measurement is specific with no need of separation.

| Quantity | Paramagnetic | Electrochemical | Optical |
|---|---|---|---|
| precision | 0.02 per cent | 0.2 per cent | 0.1 per cent |
| time of response | 10 seconds | 20 seconds | 2 seconds |
| working life | years | 18 months | years |
| consumption of oxygen | nil | yes, small | nil |

The last row is the reason why the electrochemical sensors are excluded from the reactors: they consume the quantity that they measure, and in a closed volume the effect adds up over months.

## Calibration {#taratura}

| Operation | Frequency |
|---|---|
| zeroing with pure nitrogen | weekly |
| high point with a reference mixture | weekly |
| cross-check between the two series | monthly |
| replacement of the electrochemical cells | at 18 months |

The third row is the control that the register of the cycle considers most informative, because two independent series installed in different modules have uncorrelated drifts.

| Drift measured over four years | Value |
|---|---|
| paramagnetic of the modules | 0.03 per cent per year |
| paramagnetic of the outpost | 0.04 per cent per year |
| departure between the two series | below 0.1 per cent |

The third row stays within the uncertainty of measurement, and the register reports it as evidence that the daily balances rest on a stable base.

## What falsifies the measurement {#falsa}

| Problem | Effect | Remedy |
|---|---|---|
| water vapour in the sample | it dilutes the other gases | drying before the cell |
| variations of pressure | it changes the density of the gas | compensation or measurement of the pressure |
| high carbon dioxide | it interferes with some sensors | separate measurement and correction |
| ageing of the electrochemical cell | drift downwards | calibration and replacement |

The first row is the most treacherous in the inhabited modules, where the humidity varies with the activity of the crew: a measurement that is not dried follows the humidity instead of the oxygen.

| Quantity | Value in the modules |
|---|---|
| relative humidity | from 35 to 60 per cent |
| effect on the reading that is not dried | up to 0.8 per cent |
| effect after drying | below 0.05 per cent |

The second row far exceeds the precision of the sensors, so the drying is part of the measurement instead of an accessory precaution.

## The balance as a control {#bilancio}

| Check | Procedure |
|---|---|
| closure of the balance | the variation of the reservoir has to equal source minus sinks |
| acceptable departure | 2 per cent on a weekly basis |
| action if the departure exceeds it | search for leaks or for errors of calibration |

The first row is the control that the programme considers most powerful, because it involves the sensors, the flowmeters and the knowledge of the sinks together.

| Cases of excessive departure in four years | Cause identified |
|---|---|
| 7 | leak in a joint |
| 3 | sensor out of calibration |
| 2 | error of registration of the consumptions |
| 1 | cause never identified |

The last row is reported in the register with no explanation, and Ljungberg records that one unresolved case out of thirteen is an acceptable result provided that it stays recorded instead of being removed from the series.

## The measurement of the flows {#flussi}

The balance also requires the flows, measured with instruments other than the sensors of concentration.

| Flow | Instrument | Precision |
|---|---|---|
| production of the reactors | thermal flowmeter on the outlet line | 1.5 per cent |
| consumption of the crew | difference on the recirculation | 4 per cent |
| losses towards the outside | test of tightness under pressure | 8 per cent |
| oxidation of the materials | estimated by difference | 30 per cent |

The last row is the least precise item of the balance and at the same time the smallest, so its uncertainty weighs little on the total: thirty per cent of three hundred grams is ninety grams out of eighteen kilograms.

| Contribution to the uncertainty of the balance | Value |
|---|---|
| production | 0.27 kilograms per local day |
| consumption of the crew | 0.38 |
| losses | 0.15 |
| oxidation | 0.09 |
| sum in quadrature | 0.50 |

The last row is to be compared with the margin of 1.2 kilograms per local day: the margin exceeds the uncertainty by a factor of two and a half, so its positive sign is established with confidence.

## What the analysers do not measure {#nonmisurano}

| Quantity | Measured |
|---|---|
| fraction of oxygen in the air | yes |
| total quantity of oxygen | by calculation, from volume and pressure |
| oxygen dissolved in the cultures | with dedicated optical sensors |
| oxygen in the cylinders | from the pressure |
| oxygen chemically bound in the materials | no |

The last row is the item that the balance estimates by difference, and it is the reason why the closure of the balance works as a control: the only item not measured is also the smallest, so a large departure indicates a problem elsewhere.

## The isotopic marker {#marcatore}

| Element of the trial | Content |
|---|---|
| marker | oxygen enriched in the isotope 18 |
| quantity introduced | 40 grams |
| point of introduction | outlet of reactor three |
| quantity followed | isotopic ratio in the modules |

The fourth row supplies a measurement of the residence time independent both of the balance and of the switching off, because it follows the fate of identifiable molecules instead of the overall content.

| Local day from the introduction | Residual enrichment |
|---|---|
| 1 | 95 per cent |
| 5 | 76 per cent |
| 10 | 58 per cent |
| 20 | 34 per cent |

The values follow an exponential decay with a constant of time of 18.4 local days, in agreement with the other two measurements within one per cent, and the register considers the trial the most direct control of the three.

## Questions {#esercizi}

::: esercizio The paramagnetic sensor [base]
Why is the paramagnetic measurement specific for oxygen?
>>> soluzione
Because among the common gases only oxygen is strongly attracted by a magnetic field, so the signal depends on its concentration with no preliminary separation required.
:::

::: esercizio Sensors in the reactors [medio]
Why are the electrochemical sensors excluded from the reactors?
>>> soluzione
Because they consume oxygen in order to produce their own signal: in a closed volume measured with precision, that consumption adds up over time and alters the quantity that the sensor is supposed to measure.
:::

::: esercizio The humidity [avanzato]
Why does a measurement that is not dried follow the humidity instead of the oxygen?
>>> soluzione
Because the water vapour occupies a fraction of the volume of the sample and dilutes all the other gases: with growing humidity the fraction of oxygen measured falls even though the absolute quantity stays unchanged. With excursions from thirty-five to sixty per cent the effect reaches 0.8 per cent, sixteen times the precision of the sensor, so it dominates the reading.
:::
