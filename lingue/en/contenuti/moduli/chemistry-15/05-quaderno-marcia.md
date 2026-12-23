---
id: m05
titolo: Six months of the operating log
sottotitolo: The monthly data of the oxygen plant of {{colonia}}, transcribed by the control probe: conversion, selectivity, yield and ore consumed, read as a series to understand which factor has changed and what each fault has left in the numbers
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: conversion and selectivity; theoretical, actual and percentage yield; mass balances; product losses; orders of magnitude
fonti: R. M. Felder, R. W. Rousseau, Elementary Principles of Chemical Processes, 3rd edition, Wiley, 2005, chapter 4; D. C. Montgomery, Introduction to Statistical Quality Control, 7th edition, Wiley, 2013, chapter 6; Book of the galaxy, chapter “Yield and mass balances”, sections “Conversion, selectivity and yield” and “Mass balances”
---
## The data {#dati}

The control probe set beside the ilmenite furnace records the flows and the compositions every hour, and once a month prints the summary in the operating log. Ingrid Solbakken hands Elif Karaca six months of rows, and the class shares them out.

| Month | Conversion (%) | Selectivity (%) | Furnace yield (%) | Ore (t) | Oxygen (kg) |
|---|---|---|---|---|---|
| 1 | 40 | 98 | 39.2 | 31.0 | 1000 |
| 2 | 41 | 98 | 40.2 | 30.2 | 1000 |
| 3 | 40 | 86 | 34.4 | 35.3 | 1000 |
| 4 | 40 | 97 | 38.8 | 31.3 | 1000 |
| 5 | 29 | 97 | 28.1 | 43.2 | 1000 |
| 6 | 39 | 97 | 37.8 | 32.1 | 1000 |

The production of oxygen has been kept constant at one tonne a month, because that is what the colony needs: when the plant yields less, it is made up for by grinding more ore.

## First observation: the yield is a product {#prodotto}

The first check is arithmetical: the furnace yield must be the product of conversion and selectivity. Joaquín’s group verifies it row by row. In the first month $0.40 \times 0.98 = 0.392$, and the table says 39.2; in the third $0.40 \times 0.86 = 0.344$, and the table says 34.4. All the rows agree. When a column is calculated from the others, verifying it is the quickest way to notice a transcription error.

## Second observation: two different faults {#guasti}

Months 3 and 5 have low yields, and at first sight look alike. The numbers say that the causes are opposite.

In month 3 the conversion stayed at 40, while the selectivity fell from 98 to 86. The furnace transformed the same quantity of ilmenite, but part of the hydrogen produced something else instead of water: the gas analysis for that month shows methane, formed by the hydrogen with the carbon of a vein of graphite that ended up in the ore. The hydrogen turned into methane is lost.

In month 5 the selectivity stayed at 97 and the conversion collapsed to 29. The furnace worked well on what it transformed, but it transformed less of it: the temperature of one of the three zones had fallen by eighty degrees because of a faulty heating element. The unreacted ilmenite came out intact with the residue, and in principle could be loaded again.

Ingrid sums up the rule: a falling selectivity indicates an unwanted reaction, and the raw material is lost; a falling conversion indicates a reaction too slow or too cold, and the raw material is still there.

## Third observation: the ore compensates {#minerale}

The column for the ore allows an independent check. If the production of oxygen stays at a thousand kilograms and the furnace yield changes, the ore must vary in inverse proportion. Aiyana’s group verifies it by multiplying yield and ore: $39.2 \times 31.0 = 1215$, $34.4 \times 35.3 = 1214$, $28.1 \times 43.2 = 1214$. The product is constant, as it must be.

Month 5 cost twelve more tonnes of ore: a week’s work for the digging team, plus the energy of the crusher and the wear on the belts. The fault in one heating element, seen from the operating log, is measured in tonnes of rock.

## Fourth observation: what is missing from the table {#manca}

Elif asks the class what the table does not say. The students make a list. There is no overall yield of the plant, which also includes the condensation and the electrolysis, and which is lower than the furnace yield. The energy consumed is missing, which in month 5 might have risen instead of falling, because the furnace was colder while the flow stayed the same. There is no purity of the oxygen produced. There is no time during which the plant stood still.

Ingrid confirms that the log has other pages for these items, and explains why those four columns stand together on the first page: they are the only ones that check one another. Conversion times selectivity gives the yield, and yield times ore gives the oxygen. A page in which every number can be obtained from the others is a page in which a mistake is seen at once.

## Fifth observation: what to do in month 7 {#sette}

The class tries to give some advice for the following month. Month 6 is back close to normal values, and the conversion of 39 per cent seems to be the natural level of the furnace. Anyone who wanted to improve it would have to raise the temperature or slow the flow, at a cost in energy; anyone who wanted to improve the selectivity would have to select the ore better at the entrance, separating the veins of graphite. Aiyana proposes instead to look elsewhere: with a furnace yield close to 39 per cent and an overall yield of around 30, the next two steps together lose almost a quarter of what the furnace produces, and no column of the first page shows it.

## Sixth observation: normal variability {#variabilita}

Before concluding, Elif points out that months 1, 2, 4 and 6 have conversions of 40, 41, 40 and 39 per cent: they swing by one point around forty. Those differences are the plant’s normal variability, due to the composition of the ore, to the outside temperature and to the calibration of the instruments, and reading them as signals would lead one to chase faults that do not exist.

For this reason, in production departments on Earth a control chart is used: one calculates the mean and the spread of the data under normal conditions, draws two limits at three standard deviations from the mean, and steps in only when a point goes beyond them or when several consecutive points lie on the same side of the mean. With the data of these six months the mean of the normal months is 40 per cent and the deviation less than one point: months 3 and 5, with 40 and 29, would have been flagged, the first by the selectivity column and the second by the conversion column.

Aiyana observes that a control chart would have shown month 5 after a few days, instead of at the end of the month, and twelve tonnes of ore would have stayed in the deposit. Ingrid writes the proposal in the log, and promises to take it to the next plant meeting.

## Questions {#esercizi}

::: esercizio The missing month [medio]
In a seventh month the conversion is 38 per cent and the selectivity 95. What yield does the furnace have, and how much ore is needed for a thousand kilograms of oxygen?
>>> soluzione
The yield is $0.38 \times 0.95 = 0.361$, 36.1 per cent. From the constant product, $1214/36.1 \approx 33.6$ tonnes of ore.
:::

::: esercizio The fault to recognise [medio]
One month shows a yield of 30 per cent and 40.5 tonnes of ore, with a selectivity of 97. What has happened, and what does it suggest checking?
>>> soluzione
The conversion is $30/97 \approx 31$ per cent: it has fallen, while the selectivity is normal. It is best to check the temperature of the furnace and the flow, as in month 5.
:::
