---
id: m06
titolo: The void under the crater
sottotitolo: Estimate made on the floor of the Osler crater, where a geophysicist and a student calculate by how much the light, shattered rock under the crater reduces gravity, using Gauss’s law for a flat layer, and discover that adding up the small anomaly over the whole area of the crater gives the missing mass, whatever the shape of the void
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: Gauss's law for gravity; field of a wire, a plane and a sphere; mass and structure of planets
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraphs “Symmetries: wire, plane and sphere”, “Gauss’s law for gravity” and “The mass of planets and their interior”
c-rg: 2.1e-4/g*1e5
---
## The Osler crater {#cratere}

The Osler crater is a basin some twenty kilometres wide, opened by a great impact a very long time ago and today covered with grass and with woods of umbrella-shaped trees, half a day by rover from {{colonia}}. From above its rim can barely be made out. Ruggero Bellandi takes Viola Sartirana there with a gravimeter, because the Isver seismometers have shown that under the floor of the crater the rock is shattered down to a depth of about two kilometres, mixed into a breccia lighter than the intact rock around it by about 250 kilograms per cubic metre. Ruggero asks Viola to estimate how much gravity changes on the floor of the crater.

## A layer of rock {#strato}

Viola starts from Gauss’s law for gravity. The crater is ten times as wide as the layer of breccia is deep, and for a point near the centre the layer can be treated as an infinite plane of thickness $h$. Compared with the intact rock, the layer carries a deficit of mass per unit area, $\Sigma = \Delta\rho\,h$, a kind of negative surface mass density.

For an infinite plane symmetry requires the field to be perpendicular to the plane and equal in magnitude at the same distances above and below. A Gaussian surface in the shape of a flat box, which crosses the plane with two bases of area $A$, has flux $2gA$ and encloses the mass $\Sigma A$; Gauss’s law, $\oint\vec g\cdot d\vec A = -4\pi GM$, gives

$$g = 2\pi G\Sigma.$$

It is the gravitational analogue of the field of a charged plane, $\sigma/(2\varepsilon_0)$, and like that it does not depend on the distance from the plane.

## The anomaly {#anomalia}

With a density difference of 250 kilograms per cubic metre and a thickness of two kilometres, the missing mass per square metre is 500,000 kilograms, and the gravity anomaly

$$\Delta g = 2\pi G\,\Delta\rho\,h = 2\pi \times 6.674 \times 10^{-11} \times 250 \times 2000 \approx 2.1 \times 10^{-4}\ \text{m/s}^2.$$

It is an extremely small variation, about {{rg|1}} parts in a hundred thousand of the planet’s gravity. Geophysicists measure it in milligals, thousandths of a centimetre per second squared: that is about 21 milligals. Ruggero’s gravimeter distinguishes variations of a few microgals, thousands of times smaller, and for it the crater’s anomaly is a strong signal.

## What the gravimeter shows {#misura}

Ruggero and Viola cross the crater from one rim to the other, stopping every kilometre. After correcting the readings for altitude, because gravity falls with height, and for the hills around, they find that gravity at the centre is about 19 milligals lower than outside the crater, and that the anomaly fades towards the rim, where the layer of breccia thins. The estimate with the infinite plane was right to within ten per cent. On Earth the great buried crater of Chicxulub, on the Yucatán peninsula, linked to the extinction of the dinosaurs, was recognised partly thanks to its gravity anomaly, a ring of some tens of milligals visible on gravity maps.

## Why the breccia is light {#breccia}

Viola asks why the rock under the crater is lighter than the rock around it, given that it is made of the same minerals. Ruggero explains to her that the difference is in the voids. The impact that opened the crater shattered the rock down to a depth of kilometres, and part of it fell back into the basin as a heap of fragments of all sizes, cemented later by minerals deposited by water. Between the fragments there remain pores and fractures, which take up a fraction of the volume: with ten per cent of voids, a rock of 2700 kilograms per cubic metre goes down to about 2430, and the difference is close to the 250 kilograms per cubic metre measured by the seismometers, which see waves slow down as they cross the breccia. Over time, the pressure of the overlying layers closes the deepest pores, and this is why the anomaly of very old craters fades.

## The missing mass {#massa}

Viola notices another consequence of Gauss’s law. Imagine a closed surface formed by the ground around the crater and by an enormous hemisphere that goes down into the subsoil. The flux of the anomaly through that surface depends only on the missing mass that it encloses; and since a buried body produces an anomaly that is distributed in equal parts upwards and downwards, half of the flux passes through the ground. Adding up the anomaly measured over the whole area of the crater we therefore obtain

$$\int \Delta g\,dA = 2\pi G\,\Delta M,$$

where $\Delta M$ is the total missing mass. The result holds whatever the shape of the void and its depth, provided one measures over an area large enough to gather the whole anomaly.

For the Osler crater, with a radius of ten kilometres, the missing mass expected is about $\Delta\rho\,\pi r^2 h = 250 \times \pi \times 10^{8} \times 2000 \approx 1.6 \times 10^{14}$ kilograms, a hundred and fifty billion tonnes. The sum of Ruggero and Viola’s measurements, extended to a few kilometres beyond the rim, gives a value close to this.

## Summary {#riassunto}

A horizontal layer of thickness $h$ with a density difference $\Delta\rho$ behaves, for gravity, like a plane with surface mass density $\Delta\rho\,h$. Gauss’s law with a flat box gives a field $2\pi G\Sigma$, independent of the distance, analogous to the field $\sigma/(2\varepsilon_0)$ of a charged plane. For the breccia of the Osler crater, 250 kg/m³ lighter over two kilometres, the anomaly is about 21 milligals, a few parts in a hundred thousand of gravity; the gravimeter measures 19 of them at the centre. Integrated over the whole area, the anomaly gives the missing mass, $2\pi G\Delta M$, whatever the shape of the void: about $1.6 \times 10^{14}$ kg for the crater.

## Check questions {#controllo}

::: esercizio A salt basin [base]
What anomaly does a layer of salt 1.0 km thick produce, 500 kg/m³ lighter than the rocks around it?
>>> soluzione
$\Delta g = 2\pi \times 6.674 \times 10^{-11} \times 500 \times 1000 \approx 2.1 \times 10^{-4}$ m/s², about 21 milligals, like the breccia of the crater.
:::

::: esercizio A body of iron [medio]
A deposit of iron ore, 200 m thick and 2000 kg/m³ denser than the rock, extends beneath a plain. What positive anomaly does it produce?
>>> soluzione
$\Delta g = 2\pi \times 6.674 \times 10^{-11} \times 2000 \times 200 \approx 1.7 \times 10^{-4}$ m/s², about 17 milligals.
:::

::: esercizio The mass from the map [avanzato]
A gravity map shows a mean anomaly of $-1.5 \times 10^{-4}$ m/s² over a circular area of 15 km radius, and nothing outside. What missing mass does it indicate?
>>> soluzione
$\int\Delta g\,dA \approx -1.5 \times 10^{-4} \times \pi \times (1.5 \times 10^{4})^2 \approx -1.06 \times 10^{5}$ m⁴/s², and $\Delta M = -1.06 \times 10^{5}/(2\pi \times 6.674 \times 10^{-11}) \approx -2.5 \times 10^{14}$ kg.
:::

::: esercizio The altitude correction [avanzato]
In climbing one metre above the surface of the planet, by how much does gravity fall, if $g$ goes as $1/r^2$? Use $g$ and the radius of the planet.
>>> soluzione
The variation is $\Delta g \approx 2g\,\Delta r/R = 2 \times 8.82 \times 1/5.728 \times 10^{6} \approx 3.1 \times 10^{-6}$ m/s², about 0.3 milligals per metre: this is why the readings have to be corrected for altitude to the centimetre.
:::
