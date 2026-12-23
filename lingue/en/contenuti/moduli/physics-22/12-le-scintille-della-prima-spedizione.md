---
id: m12
titolo: The sparks of the first expedition
sottotitolo: Data from the test notebook left at the camp of the first expedition, which measured the discharge voltage between two electrodes at different distances in the air of the planet and in the breathable air of the laboratory, and an analysis of the dielectric strength obtained from them, of its dependence on the density of the gas and of the consequences for the colony’s installations
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: dielectric strength and discharge in gases; parallel-plate capacitor; field as the gradient of the potential; potential and potential difference; conductors in equilibrium and the power of points
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraph “Potential, conductors, capacitance and dielectrics”; for the behaviour of compressed gases, A. G. James, H. McL. Ryan and C. W. Powell, “Electric strength of compressed air in a uniform field”, Nature 210 (1966); the data of the notebook are invented
c-dr: pBar*293/T
---
## The test notebook {#quaderno}

At the camp of the first expedition, among the sheet-metal huts now empty, the colony keeps a small museum of the instruments of the first arrivals. One of the most consulted objects is a test notebook with a scorched cover. The technicians of the expedition had to decide how far apart to keep the conductors of the lines and instruments exposed to the air of the planet, and to find out they measured the voltage that makes a spark jump between two electrodes.

The electrodes were two discs of polished brass with a rounded edge, a shape designed so that the field between them would be almost uniform, as in a parallel-plate capacitor. A micrometer screw set the distance. A generator raised the voltage slowly until the spark jumped, and an electrostatic voltmeter recorded the value. Each voltage in the notebook is the median of ten discharges, with a spread of a few per cent. The measurements were repeated in two environments: outside, in the air of the planet, at {{pBar|1}} bar and {{Tc|0}} degrees, and inside the laboratory, in breathable air at one bar and 20 degrees.

## The data {#dati}

| Distance (mm) | Voltage in the laboratory (kV) | Voltage in the air of the planet (kV) |
|---|---|---|
| 2 | 7.7 | 50 |
| 5 | 16.6 | 112 |
| 10 | 30.7 | 212 |
| 15 | 44.3 | 305 |
| 20 | 57.7 | 395 |

## The discharge field {#campo}

In a uniform field the voltage and the field are linked by $V = Ed$, and the ratio $V/d$ gives the field at which the air gives way. In the laboratory the discharge field is 3.9 MV/m at two millimetres and falls slowly with distance, to 2.9 MV/m at twenty millimetres. The value usually quoted for the air of Earth, about 3 MV/m, holds for distances of a centimetre or a little more.

The discharge field falls with distance because the discharge is an avalanche. A free electron, accelerated by the field, strikes a molecule and tears a second electron from it, and the two tear out two more, and so on. Over a greater distance the avalanche has more room to grow, and a slightly weaker field is enough for it to become large enough to start the spark. A convenient way of describing the data is a straight line: by the method of least squares, in the laboratory

$$V \approx 2.6\ \text{kV} + (2.8\ \text{kV/mm})\,d.$$

The slope, 2.8 kV per millimetre, that is 2.8 MV/m, is the discharge field for large distances; the intercept takes account of the extra voltage needed at small distances.

## The air of the planet {#pianeta}

In the air of the planet every spark requires about seven times the voltage of the laboratory. The least-squares line becomes

$$V \approx 16\ \text{kV} + (19\ \text{kV/mm})\,d,$$

with a discharge field of about 19 MV/m for the largest distances and 25 MV/m at two millimetres.

The result can be understood by thinking of the avalanche. The path of an electron between one collision and the next is inversely proportional to the density of the gas: in a denser gas the electron is stopped sooner and gathers less energy from the field between collisions. To tear electrons from the molecules a stronger field is then needed, in proportion to the density. This is the content of the law found by Friedrich Paschen in 1889: in a uniform field the discharge voltage depends only on the product of pressure and distance, at a fixed temperature, or more generally on the product of density and distance.

The air of the planet, at {{pBar|1}} bar but at {{Tc|0}} degrees, has the density that the air of the laboratory would have if compressed to about {{dr|1}} bar at 20 degrees. By Paschen’s law the discharge field should grow more or less in the same proportion, by a factor of about nine. The data show an increase of about seven.

## The difference {#differenza}

The difference has two reasons. The first is that the air of the planet, made almost entirely of nitrogen with a little carbon dioxide, has a composition different from that of the laboratory, and every gas has its own Paschen curve. The second concerns the electrodes. Measurements on compressed air on Earth have shown that Paschen’s law holds well up to about ten atmospheres, beyond which the dielectric strength grows less than expected. At high pressures the field needed is so strong that microscopic defects of the surface of the electrodes become important: a protrusion of a few micrometres, a grain of dust, a spot of oxide concentrate the field and start the avalanche ahead of time. The larger the surface of the electrodes, the more likely it is to contain a defect. The data of the notebook, at an equivalent density of nine bar, are close to that threshold, and their deviation grows with distance.

## What the colony did with it {#colonia}

The notebook guided the design of the outdoor installations. An insulator that on Earth would have to keep two conductors ten centimetres apart to withstand 200 kV needs in principle less than two in the air of the planet, and the colony’s lines are more compact than their sisters on Earth. The technicians added two precautions, however. The polished electrodes of the notebook represent the best case: a real conductor has edges, screws and scratches, and the power of points reduces the voltage it withstands. And the dust raised by the storms, settling on the insulators, offers paths along the surface that the gas alone would not have. This is why the distances adopted are twice those the data would suggest.

## Summary {#riassunto}

The discharge voltage between two electrodes in a uniform field grows almost linearly with distance; the discharge field, the ratio between voltage and distance, falls slowly with distance because the avalanche of electrons has more room to grow. In the air of the planet, as dense as the air of Earth compressed to about nine bar, the discharge field is about seven times that on Earth. Paschen’s law predicts an increase proportional to the density; the difference is explained by the composition of the gas and by the defects of the electrodes, which count more and more at high pressure.

## Check questions {#controllo}

::: esercizio The field at one centimetre [base]
What is the discharge field at ten millimetres in the two environments, and what is their ratio?
>>> soluzione
In the laboratory $30.7/10 \approx 3.1$ kV/mm, that is 3.1 MV/m; in the air of the planet $212/10 \approx 21$ MV/m. The ratio is about 6.9.
:::

::: esercizio The line [medio]
What voltage does the planet’s line predict for a distance of 30 mm, and why should the prediction be taken with caution?
>>> soluzione
$V \approx 16 + 19 \cdot 30 \approx 590$ kV. It is an extrapolation beyond the measured range, where the deviation from Paschen’s law might grow further.
:::

::: esercizio The energy density [medio]
What energy density does the discharge field of the planet’s air have at 20 mm, and how many times that of the laboratory is it?
>>> soluzione
$u = \frac12\varepsilon_0E^2 \approx \frac12 \cdot 8.85 \times 10^{-12} \cdot (2.0 \times 10^7)^2 \approx 1.7$ kJ/m³; in the laboratory, with 2.9 MV/m, about 37 J/m³. The ratio is about 47, the square of the ratio between the fields.
:::
