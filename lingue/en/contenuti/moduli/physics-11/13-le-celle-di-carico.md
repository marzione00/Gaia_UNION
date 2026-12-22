---
id: m13
titolo: The load cells of the bridge
sottotitolo: The readings of two load cells beneath the supports of the old conveyor bridge, in an abandoned mine, while a test trolley crosses it, read in order to obtain the weight of the bridge and that of the trolley and to discover a drift caused by the sun
tipo: dati
livello: applica
minuti: 40
luogo: sito:miniera-abbandonata
concetti: constraint reactions; beams and brackets; equilibrium conditions of the rigid body; choice of the pivot; centroid; torque of a force
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraph “The conditions for the equilibrium of the rigid body”; the measurements are invented, built for the exercise
c-mc: 3790/g
c-mb: 4600/g
c-ws: 8.40*1000/g
---
## The conveyor bridge {#ponte}

The abandoned mine to the north of {{colonia}} was closed when the vein ran out, but its conveyor bridge, a steel beam eight metres long that spans a ditch, could be useful to the new basalt quarry. Before reusing it, Marta Kovač wants to check its condition. Beneath the two supports, A and B, she has two load cells installed, sensors that measure the vertical force that each support receives, and she has a test trolley pushed along the bridge, loaded with sacks of sand, with a declared mass of about 500 kg. The readings are recorded every time the trolley stops at one of the marks placed at every metre. Kofi Asante receives the table to be analysed.

## The table {#tabella}

| position of the trolley from A (m) | cell A (kN) | cell B (kN) | sum (kN) |
|---:|---:|---:|---:|
| 0 | 6.10 | 2.30 | 8.40 |
| 1 | 5.64 | 2.77 | 8.41 |
| 2 | 5.17 | 3.24 | 8.41 |
| 3 | 4.68 | 3.72 | 8.40 |
| 4 | 4.21 | 4.20 | 8.41 |
| 5 | 3.73 | 4.67 | 8.40 |
| 6 | 3.35 | 5.41 | 8.76 |
| 7 | 2.87 | 5.88 | 8.75 |
| 8 | 2.39 | 6.36 | 8.75 |

## How a load cell works {#cella}

A load cell is a block of steel or aluminium shaped so as to deform a little, in an elastic and predictable way, under the force to be measured. Glued to its surface are strain gauges, thin grids of metal wire whose electrical resistance changes when they are lengthened or shortened together with the metal. Four strain gauges connected in a bridge circuit transform the deformation, a few thousandths of a millimetre, into a small voltage proportional to the force. The cell therefore measures a force, and its calibration has to be done with standard masses on the spot, because the same masses weigh differently on different planets. The metal of the cell and the resistance of the strain gauges change a little with temperature; the manufacturers compensate the effect, but the compensation holds within a range of temperatures, and the ditch in the sun goes beyond it.

## Checking the sum {#somma}

The first thing that Kofi checks is the sum of the two readings. For vertical equilibrium, the two reactions together must support the weight of the bridge and that of the trolley, whatever the position of the trolley. The sum should therefore be constant. In the first six rows it is, to within a hundredth of a kilonewton, at 8.40 kN. In the last three it is higher by about 0.35 kN, four per cent, and it too stays constant. Something changed between the sixth and the seventh measurement.

Kofi checks the times of the recordings: the first six readings were taken in the morning, the last three after a break of an hour, with the sun by then high above the ditch. Load cells measure the deformation of a metal element, and their reading depends a little on temperature. In the sun, with the air already above eighty degrees, the cells warmed up and their reading drifted. Cell B, on the side exposed to the east, shows a greater drift than cell A.

## The first six rows {#rette}

Kofi uses the morning readings. With the pole at support A, the torque equation gives the reaction of support B as a function of the position $x$ of the trolley:

$$ R_B = \frac{P_\text{bridge}}{2} + \frac{P_\text{trolley}}{L}\, x , $$

where $L$ is the length of the bridge. The reaction of B is a linear function of the position, with an intercept equal to half the weight of the bridge and a slope equal to the weight of the trolley divided by the length. The data confirm it: from $x = 0$ to $x = 5$ cell B grows by 2.37 kN, about 0.47 kN per metre, with steps that are equal to within hundredths.

From the slope, multiplied by 8 m, the weight of the trolley is about 3.79 kN; divided by the gravity of the planet, it corresponds to a mass of about {{mc|0}} kg, in agreement with the declared mass. From the intercept, 2.30 kN, the weight of the bridge is about 4.60 kN, that is a mass of about {{mb|0}} kg. Kofi checks the result with cell A, which must fall with the same slope and start from half the weight of the bridge plus the weight of the trolley: at $x = 0$ it should read 2.30 + 3.79 kN, that is 6.09 kN, against the 6.10 measured.

## What it says about the condition of the bridge {#stato}

The symmetry of the readings with the trolley at the centre, 4.21 and 4.20 kN, says that the centre of gravity of the bridge is at the centre, as for an intact beam without hidden loads. If a part of the bridge were corroded and lightened, or if debris had piled up on one side, the centre of gravity would be shifted and the two cells would read different values even with the trolley at the centre. The total weight of the bridge, about {{mb|0}} kg, is close to the one given in the original drawings found in the offices of the mine, 610 kg: corrosion, if there is any, has taken away a few kilograms.

Checking the equilibrium, however, says little about the strength: a bridge may have the right weight and a cracked web. For the next step Marta schedules a measurement of the deflection, the sagging of the bridge at the centre beneath the trolley, which depends on the stiffness of the steel and reveals cracks better than any balance.

## Correcting the last rows {#correzione}

To use the last three rows too, Kofi corrects them. If the drift were due only to temperature, it could be estimated for each cell by comparing the readings predicted by the morning line with those measured. At $x = 6$ the line predicts 5.15 kN for cell B and 3.25 kN for cell A: the readings measured are higher by 0.26 and 0.10 kN. The same differences, to within a couple of hundredths, are found again at $x = 7$ and $x = 8$, and the drift turns out to be constant. When it is subtracted, the three rows return to the line. Kofi notes in the notebook the rule that he draws from it: every measurement with load cells should be accompanied by a reading without load, with no trolley, at the beginning and at the end, in order to discover drifts.

## Check questions {#controllo}

::: esercizio The prediction [base]
With the weights obtained, how much should cell A read with the trolley 2.5 m from A?
>>> soluzione
$R_A = 2.30 + 3.79 \times (1 - 2.5/8) \approx 2.30 + 2.61 = 4.91$ kN.
:::

::: esercizio The total mass [base]
What total mass corresponds to the sum of the morning readings, 8.40 kN?
>>> soluzione
$8400/g$, about {{ws|0}} kg: the bridge plus the trolley.
:::

::: esercizio A shifted centre of gravity [medio]
If, with the trolley at the centre, cell A read 4.41 kN and cell B 4.00 kN, where would the centre of gravity of the bridge be?
>>> soluzione
The trolley at the centre gives 1.895 kN to each cell, so the bridge alone would give 2.515 kN to A and 2.105 kN to B. With the pole at A: $4.62\,x_G = 2.105 \times 8$, so $x_G \approx 3.64$ m, about 36 cm towards A with respect to the centre.
:::
