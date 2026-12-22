---
id: m12
titolo: The markers of the mountain
sottotitolo: The gravity measurements taken at the marker stones along the path from the jetty to the summit of the island, read so as to separate the decrease due to height from that due to the rock, to find the density of the mountain and to discover a mass hidden near the mine
tipo: dati
livello: applica
minuti: 40
luogo: minore:cippo
concetti: variation of the field with altitude; gravitational field; superposition of fields; shell theorem; surface gravity; law of universal gravitation
fonti: Book of the galaxy, chapter “Gravitation”, paragraph “Spherical bodies and gravity near the surface”; W. Lowrie, Fundamentals of Geophysics (Cambridge University Press, 2007), on the height and Bouguer corrections; the measurements are invented, built for the exercise
c-fa: 2*g/(R*1000)*1e5
c-fh: 2*g/(R*1000)*1e5*1200
---
## The path of the marker stones {#sentiero}

The path that climbs from the jetty of {{colonia}} to the summit of the main island is marked by marker stones, one every two hundred metres of height, set by the first settlers as reference points for the maps. On each of them are carved a number and the height, measured with a precision of a few centimetres. Lucía Ferreyra uses them as stations for her gravimeter: in one day she climbs from the jetty to the summit stopping at every marker, and comes back down repeating the measurements to correct the drift of the instrument. Mateus Ribeiro carries the log and, in the evening, analyses the data.

## The table {#tabella}

The differences in field are referred to the jetty, in milligals, already corrected for the drift of the instrument and for the tide.

| marker | height (m) | difference in field from the jetty (mGal) |
|---:|---:|---:|
| 0 | 0 | 0.0 |
| 1 | 200 | −38.8 |
| 2 | 400 | −78.1 |
| 3 | 600 | −113.9 |
| 4 | 800 | −155.9 |
| 5 | 1000 | −194.5 |
| 6 | 1200 | −233.8 |

## The first reading {#prima}

The field decreases on climbing, as expected. Mateus calculates the slope between the jetty and the summit: −233.8 milligals in 1200 m, about −0.195 milligals per metre. Then he compares it with the decrease due only to moving away from the centre of the planet, the free-air gradient $2g/R$, which for the planet is about {{fa|3}} milligals per metre: on climbing 1200 m in empty space, the field would fall by about {{fh|0}} milligals. The measured decrease is smaller by about a third.

## The rock under our feet {#roccia}

The difference has a simple cause. As she climbs the mountain, Lucía moves away from the centre of the planet and at the same time stands on top of a layer of rock, the mountain itself, which lies below her and attracts her downwards. By the principle of superposition, the attraction of the mountain is added to that of the planet and partly compensates the decrease due to height. As a first approximation, the rock below the station can be treated as a very extensive horizontal slab, with a thickness equal to the height and density $\rho$; such a slab attracts with a field $2\pi G \rho h$, which depends on the thickness and on the density but not on the distance. For every metre of height the slab adds $2\pi G \rho$.

If the whole difference between the measured gradient and the free-air one is due to the slab, the density of the rock can be obtained:

$$ 2\pi G \rho = 0.308 - 0.195 \approx 0.113\ \text{mGal/m} \quad\Longrightarrow\quad \rho \approx 2.7\ \text{g/cm}^3 , $$

the typical value of the basalts of the island, which Lucía confirms by weighing a sample. It is a method with which geophysicists estimate the density of mountains without drilling them.

## The marker out of line {#anomalia}

Mateus then checks the data row by row, calculating for each marker the difference expected with the average slope, −0.195 milligals per metre, and comparing it with the measured one. Five markers out of six fall on the line to within half a milligal. Marker 3, at 600 m, is out of line: the prediction is −116.9 milligals, the measurement −113.9. The field is higher by about three milligals.

The uncertainty of Lucía’s measurements is a few hundredths of a milligal, and the error on the height, a few centimetres, counts for even less: three milligals are a true signal. Marker 3 is a few hundred metres from the highest gallery of the mine, dug in a vein of iron ore denser than basalt. An excess of mass hidden beneath the slope adds to the field a contribution that the other stations, farther away, barely feel. Lucía notes the marker as the starting point for a denser map of the area, with stations every fifty metres around the gallery.

## A comparison with the Earth {#terra}

Mateus wonders whether the same path, on Earth, would give different numbers. The free-air gradient on Earth is about 0.309 milligals per metre, almost equal to that of the planet: the Earth has a higher gravity, but also a larger radius, and the ratio $2g/R$ turns out almost the same. The attraction of the slab of rock, instead, depends only on the gravitational constant and on the density, and is identical on any planet. The same path, on the same rock, would therefore give on Earth almost the same table. Lucía shows him that the similarity has a precise reason. For a spherical planet, $g = \tfrac43 \pi G \bar\rho R$, and the free-air gradient is $2g/R = \tfrac83 \pi G \bar\rho$: it depends only on the mean density of the planet, which for the colony’s planet is almost equal to that of the Earth. On a less dense planet, rich in ice, the gradient would be smaller, while the contribution of the rock of the mountain would stay the same.

## What the colony does with it {#uso}

The table of the marker stones becomes the first row of a larger project. Lucía wants to build the gravity map of the archipelago, with a station every kilometre on the islands and measurements by boat over the straits, where water replaces rock and the field falls. Every station will be corrected for height, for the rock underfoot, for the tide and for latitude, and the difference that remains, the anomaly, will be shown on the map with a colour. The maxima will indicate where to look for dense minerals, the minima where the crust is lighter or thinner. The map will also serve another purpose, which Mateus had not foreseen: understanding how the interior of the islands, which are extinct volcanoes, is made, and whether beneath them there remains a magma chamber, less dense than solid rock.

## The cautions {#cautele}

Beside the results Mateus writes three cautions. The mountain is quite different from an infinite slab: its flanks go down, and a station on the summit has less rock around it than the model supposes; geophysicists also correct for the shape of the relief, with topographic maps. The density of the rock may change with depth and from one slope to another. Finally, the corrections for the drift and for the tide, already applied, have an uncertainty of their own, a few hundredths of a milligal: small compared with the anomaly of marker 3, but not negligible in finer surveys.

## Check questions {#controllo}

::: esercizio The prediction for marker 2 [base]
With the average slope, what difference in field is to be expected at marker 2? Is the deviation from the measurement significant?
>>> soluzione
$-0.195 \times 400 = -78.0$ mGal, against −78.1 measured: the deviation, a tenth of a milligal, falls within the fluctuations.
:::

::: esercizio A denser mountain [medio]
If the rock had a density of 3.0 g/cm³, what slope would be measured on climbing?
>>> soluzione
The slab would add $2\pi G \rho \approx 0.126$ mGal/m, and the net slope would be about $-0.308 + 0.126 = -0.182$ mGal/m.
:::

::: esercizio The hidden mass [avanzato]
If the anomaly of 3 milligals at marker 3 were produced by a spherical body with an excess density of 1 g/cm³ and its centre 200 m below the station, what radius would it have to have?
>>> soluzione
The anomaly is $G\,\Delta M/z^2$, with $\Delta M = \tfrac43\pi r^3 \Delta\rho$. It follows that $r^3 = 3\,\Delta g\, z^2/(4\pi G \Delta\rho)$, that is $r$ of about 160 m, a large body, consistent with an extended vein.
:::
