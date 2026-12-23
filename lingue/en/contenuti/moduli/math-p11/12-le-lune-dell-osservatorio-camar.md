---
id: m12
titolo: The moons of the Camar observatory
sottotitolo: The orbits of the two moons and of a satellite of the colony, collected in a table and analysed with Kepler’s third law; the gravitational constant of the planet from each body, the line of the logarithms with slope three halves, the mass and the density of the planet, the check with the gravity at the ground and with the escape velocity, and the orbit that stays still in the colony’s sky
tipo: dati
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: orbital energy, vis-viva and the law of periods; conic orbits and eccentricity; calibration line and uncertainty; dimensions and homogeneity of laws
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “Una legge di forza disegna una conica” and “Energia ed eccentricità”; the distances and the periods of the moons and of the satellite are invented, consistent with the mass of the planet
---
## A register of moons {#registro}

The Camar observatory is one of the two that the first expedition built before the foundation of the colony {{colonia}}. It was abandoned when the colony had its own, and today the dome has collapsed; the telescope has been taken to the outpost. Among the papers left there is a register devoted to the two moons of the planet, with their distances, measured with the method of parallax, and their periods, obtained from the eclipses that the moons produce by passing in front of the star. Gregorio Cavazzuti has compared it with the data of the communications satellite that the colony put into orbit a few years ago, and proposes an analysis to Tecla Pedrazzini’s class: three bodies that revolve around the same planet must obey the same law of periods.

## The data {#dati}

| body | semi-major axis, km | period, hours |
|---|---|---|
| the colony’s satellite | 9,000 | 3.08 |
| first moon | 18,500 | 9.09 |
| second moon | 47,000 | 36.8 |

The orbits are almost circular, and the semi-major axis coincides to a good approximation with the radius. The periods are given with three significant digits, the distances with two or three: the relative uncertainty is a few thousandths for the periods and from a few per thousand to a few per cent for the distances of the moons, measured less precisely than that of the satellite.

## The same constant from three bodies {#costante}

For a body of negligible mass that orbits the planet, Kepler’s third law is written
$$\gamma=GM=\frac{4\pi^2a^3}{T_p^2},$$
where $M$ is the mass of the planet. If the law holds, the three bodies must give the same value of $\gamma$. Arcangelo Iacobelli does the calculation converting the distances into metres and the periods into seconds. For the satellite, $a=9.0\cdot10^6$ metres and $T_p=11{,}088$ seconds, so $\gamma\approx2.341\cdot10^{14}$ cubic metres per second squared. For the first moon $\gamma\approx2.334\cdot10^{14}$, for the second $\gamma\approx2.335\cdot10^{14}$. The three values differ by about three parts in a thousand, compatibly with the rounding of the data, and the mean is $\gamma\approx2.337\cdot10^{14}$ cubic metres per second squared.

## The line of the logarithms {#logaritmi}

Tecla proposes a check that does not presuppose the exponent of the law. If the period is proportional to a power of the semi-axis, $T_p=Ca^n$, the logarithms are linked by a straight line: $\log T_p=\log C+n\log a$. With the base-ten logarithms of the distances in kilometres and of the periods in hours, the three points are $(3.954;\,0.489)$, $(4.267;\,0.959)$ and $(4.672;\,1.566)$, and the least-squares line has slope 1.501. The value is within a thousandth of the exponent three halves predicted by the law. With three points the check is limited, but the three bodies cover an interval of distances of a factor five, and a different exponent, for example 1.4 or 1.6, would have produced a disagreement of some hours on the period of the second moon.

## The mass and the density of the planet {#massa}

With the universal gravitational constant, $G\approx6.674\cdot10^{-11}$ in the units of the International System, the mass of the planet is
$$M=\frac\gamma G\approx3.50\cdot10^{24}\ \mathrm{kg},$$
about 0.586 times the mass of the Earth. The radius of the planet, measured by the expedition with the images from orbit, is about 5333 kilometres, and the volume of a sphere of that radius is about $6.35\cdot10^{20}$ cubic metres. The mean density turns out to be about 5510 kilograms per cubic metre, practically that of the Earth. Ambrogina Tomasello, who is listening to the discussion, observes that the ice of the surface has a density six times smaller: under the crust of ice there must be a great deal of rock and probably a metallic core.

## Two independent checks {#controlli}

Gregorio proposes two checks with quantities measured in entirely different ways. The first is the gravity at the ground, measured by the colony with a pendulum and with accelerometers: it should be $\gamma/R^2\approx2.337\cdot10^{14}/(5.333\cdot10^6)^2\approx8.22$ metres per second squared. The value measured is 8.21, and the difference of one in a thousand is within the uncertainty of the radius. The second is the escape velocity, $\sqrt{2\gamma/R}\approx9.36$ kilometres per second, which coincides with the value used by the colony to design launches into orbit. Three measurements of different nature, the periods of the moons, the gravity at the ground and the radius of the planet, are consistent with one another through the same constant.

## How the satellite arrived in orbit {#trasferimento}

Bonifacio Brugnoli took part in the launch of the satellite and tells how it was brought to its orbit. The rocket first left it on a low circular orbit, at an altitude of 500 kilometres, that is at 5833 kilometres from the centre, where the circular speed is $\sqrt{\gamma/r}\approx6.33$ kilometres per second. From there a firing of the engine pushed it onto an ellipse with its nearest point at 5833 kilometres and its furthest at 9000, with a semi-major axis of about 7417 kilometres. The vis viva gives the speed needed at the nearest point, about 6.97 kilometres per second, and the one with which the satellite arrived at the furthest point, about 4.52. There a second firing brought it to the circular speed at 9000 kilometres, about 5.10 kilometres per second. The two pushes were therefore of about 0.64 and 0.58 kilometres per second, and the journey along half an ellipse lasted half the period of the ellipse, about 69 minutes. Arcangelo checks the conservation of angular momentum: the product of the distance and the speed is about $4.07\cdot10^{10}$ square metres per second at both ends of the ellipse. The numbers of the launch, taken from the colony’s register, are therefore consistent with the same constant $\gamma$ obtained from the moons.

## An orbit that stays still in the colony’s sky {#stazionaria}

Bonifacio Brugnoli asks at what distance a satellite should revolve to appear always still at the same point of the colony’s sky, like the telecommunications satellites on Earth. Its orbit would have to lie in the plane of the equator, its period would have to coincide with the rotation of the planet, 15.96 hours, and the law of periods gives
$$a=\left(\frac{\gamma T_p^2}{4\pi^2}\right)^{1/3}\approx2.69\cdot10^7\ \mathrm m,$$
that is about 26,900 kilometres from the centre. The orbit would fall between the first and the second moon, and Gregorio warns that the perturbations of the two moons, absent in the Earth’s case, would have to be studied with care before putting a satellite there: Kepler’s third law holds for a body that feels only the planet.

## What the data say {#bilancio}

Tecla sums up. The table confirms the third law with an exponent measured to within about a thousandth of three halves; the constant of the planet, obtained from three different bodies, is the same within the rounding; the mass that follows from it is consistent with the gravity at the ground and with the escape velocity. The only quantity that does not come from the data is the universal gravitational constant, measured on Earth in the laboratory: without it the table would give the product $GM$, and the mass by itself would stay unknown.

## Questions on the data {#esercizi}

::: esercizio The constant from the first moon [base]
Check the value of $\gamma$ obtained from the first moon, with $a=1.85\cdot10^7$ metres and $T_p=9.09$ hours.
>>> soluzione
$T_p=9.09\cdot3600=32{,}724$ seconds. Then $\gamma=4\pi^2(1.85\cdot10^7)^3/32{,}724^2\approx39.48\cdot6.332\cdot10^{21}/1.071\cdot10^9\approx2.334\cdot10^{14}$ cubic metres per second squared.
:::

::: esercizio A hypothetical third moon [medio]
If the planet had a third moon at 30,000 kilometres from the centre, what would its period be?
>>> soluzione
With $T_p=2\pi\sqrt{a^3/\gamma}$ we obtain $2\pi\sqrt{(3\cdot10^7)^3/2.337\cdot10^{14}}\approx67{,}500$ seconds, that is about 18.8 hours.
:::

::: esercizio The mass with an error on the distance [medio]
If the distance of the second moon were overestimated by 2 per cent, how wrong would the mass of the planet obtained from that moon be?
>>> soluzione
The mass is proportional to $a^3$, so a relative error of 2 per cent on the distance produces about 6 per cent on the mass, because $1.02^3\approx1.061$. The distances have to be measured with a precision three times better than the one wanted for the mass.
:::
