---
id: m05
titolo: The register of the reference solutions
sottotitolo: Density and concentration of the brines with which the greenhouse hydrometers are calibrated, read in a table and in a graph
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre
concetti: density of mixtures; homogeneous and heterogeneous mixtures; measuring the density of solids and liquids; uncertainty and significant figures; density and temperature
fonti: W. M. Haynes (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016, table “Concentrative properties of aqueous solutions”, sodium chloride entry; ISO 649-1:1981, Laboratory glassware. Density hydrometers for general purposes; Book of the galaxy, chapter “Matter, properties and density”, paragraph “Pure substances and mixtures”
c-k: (1.0707-0.9982)/10
c-w1: (1.047-0.9982)/k
c-uw: 0.001/k
c-v10: 100/1.0707
c-vw: 90/0.9982
c-vs: 10/2.165
c-vsum: vw+vs
c-dvol: vsum-v10
c-pc: dvol/vsum*100
c-lin20: 0.9982+20*k
c-dl: (1.1478-lin20)*1000
---
## Why a table of brines {#perche}

In the greenhouses of {{colonia}} Wanjiru Kamau checks every day the concentration of the nutrient solutions with a hydrometer, a glass float that sinks further in less dense liquids. A hydrometer, however, has to be calibrated: one must know which density corresponds to each mark and, above all, which concentration corresponds to each density. This is why every season the laboratory prepares a series of reference solutions of sodium chloride, whose density is known precisely from the tables, and measures them with a pycnometer, a small glass flask with a pierced stopper that contains a volume known with great accuracy. The measurements are made at 20 degrees in a thermostatic bath, the temperature to which the tables refer.

The register of the most recent campaign gives these values, together with those of the reference handbook.

| Sodium chloride, % by mass | Measured density (g/mL) | Handbook density (g/mL) |
|---:|---:|---:|
| 0 | 0.9983 | 0.9982 |
| 2 | 1.0124 | 1.0125 |
| 4 | 1.0269 | 1.0268 |
| 6 | 1.0412 | 1.0413 |
| 8 | 1.0560 | 1.0559 |
| 10 | 1.0706 | 1.0707 |
| 14 | 1.1010 | 1.1009 |
| 20 | 1.1477 | 1.1478 |
| 26 | 1.1971 | 1.1972 |

The concentration is expressed as a percentage by mass: a 10% solution contains 10 grams of salt in every 100 grams of solution, that is 10 grams of salt and 90 of water.

## What the table says {#lettura}

The first observation concerns the agreement between the two columns. The differences do not exceed one ten-thousandth of a gram per millilitre, that is one part in ten thousand. This is the order of magnitude of the uncertainty of a good pycnometer, and it shows that the solutions were prepared with care: a wrong weighing of the salt by a single gram in a hundred would produce a discrepancy of about seven thousandths, seventy times larger.

The second observation concerns the trend. The density grows with the concentration, because the dissolved salt adds more mass than it adds volume. Up to 10% the increase is almost proportional: every percentage point of salt increases the density by about {{k|5}} grams per millilitre. A straight line through the point for pure water and the one at 10% is written

$$\rho \approx 0.9982 + {{k|5}}\, w ,$$

with $w$ the percentage by mass. Beyond 10% the points slowly move away from the line, upwards: at 20% the line predicts {{lin20|4}}, while the true density is 1.1478, higher by about {{dl|1}} thousandths. The relation between density and concentration is therefore slightly curved, and an accurate calibration uses the complete table or a second-degree polynomial.

## From density to concentration {#inversa}

Wanjiru uses the table the other way round. If the hydrometer shows 1.047 grams per millilitre in a brine at 20 degrees, the line gives a concentration

$$w \approx \frac{1.047 - 0.9982}{{{k|5}}} \approx {{w1|2}}\% .$$

A good-quality hydrometer is read with an uncertainty of about one thousandth of a gram per millilitre, that is about one mark. Divided by the slope, this uncertainty becomes about {{uw|2}} percentage points on the concentration: the measurement with the hydrometer tells a brine at 6.7% from one at 7%, while one at 6.8% looks the same to it as the first. For a daily check it is enough; to prepare a reference solution the balance and the pycnometer are needed.

## A mixture that shrinks {#contrazione}

The table also allows a less obvious comparison. One hundred grams of 10% solution occupy, at 20 degrees, {{v10|2}} millilitres. Their ingredients, taken separately, occupied more: 90 grams of water occupy {{vw|2}} millilitres and 10 grams of crystalline salt, with a density of 2.165 grams per cubic centimetre, occupy {{vs|2}}. The sum makes {{vsum|2}} millilitres. On dissolving the salt the total volume has decreased by about {{dvol|2}} millilitres, {{pc|1}}% of the total.

The contraction comes from the interactions between the ions and the water. The sodium and chloride ions attract the nearby water molecules, which arrange themselves around them more compactly than in pure water. This is why the sum of the volumes of the components gives the density of a solution only as a first approximation; real solutions depart from the rule of additive volumes, some a little, others a great deal. The proof module on the density of mixtures shows what the rule predicts and when it can be used.

## The temperature of the register {#temperatura}

The measurements of the register were made at 20 degrees, while in the greenhouses the solution is usually at around {{Tc|0}} degrees. At a higher temperature the solution expands and its density decreases by a few ten-thousandths for every degree; for a 10% brine between 20 and 25 degrees the density drops by about one and a half thousandths. If the hydrometer is calibrated at 20 degrees and the reading is made at 25 without correction, the concentration comes out underestimated by about two tenths of a percentage point. This is why hydrometer tables give the temperature corrections, and the standards on laboratory glassware, such as ISO 649, fix the reference temperature for which the hydrometer is calibrated.

## Precautions {#cautele}

Three cautions go with the reading of a register of this type. The first is that the data hold for sodium chloride: a nutrient solution contains nitrates, phosphates and sulphates of potassium, calcium and magnesium, and for the same percentage by mass it has a different density. The hydrometer says only how dense the solution is; to translate the density into a concentration one needs a table built for that mixture. The second is that density confuses one salt with another, because two solutions with very different compositions can have the same density. The third is that the register gives single measurements, without repetitions: the agreement with the handbook suggests that the uncertainty is small, but to estimate it properly at least some of the measurements would have to be repeated.

## Check questions {#controllo}

::: esercizio A hydrometer at 18% [base]
Using the table, estimate the density of a brine at 18% by mass and explain why it is better to interpolate between 14 and 20% instead of using the straight line.
>>> soluzione
Between 14 and 20% the density grows by 0.0469 over six percentage points; for 18% two thirds of this increase are added to 1.1009 and one obtains about 1.132, close to the handbook value, 1.1319. The line drawn up to 10% would give about 1.129, too low, because the curve moves away from the line at high concentrations.
:::

::: esercizio Density and composition [medio]
A nutrient solution has a density of 1.0413 at 20 degrees, like the 6% brine. Can one conclude that it contains 6% by mass of dissolved salts?
>>> soluzione
No, because different salts increase the density to a different extent for every gram dissolved, depending on the mass and the volume that their ions occupy in solution. The concentration can be derived from the density only with a table built for the same mixture.
:::
