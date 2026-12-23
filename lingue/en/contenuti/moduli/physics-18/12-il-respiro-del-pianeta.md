---
id: m12
titolo: The breath of the planet
sottotitolo: Data from the pressure recorder recovered in an abandoned lighthouse, which over three of the planet’s years shows a seasonal cycle, and an analysis that with Stevin’s law and the gas equation derives from it the mass of carbon dioxide that every winter turns to frost on the polar cap, with the comparison with the measurements of the Viking landers on Mars
tipo: dati
livello: applica
minuti: 35
luogo: sito:faro
concetti: barometric distribution; ideal gas equation; partial pressures; real gases
fonti: Book of the galaxy, chapter “Ideal gases”, paragraph “Kinetic theory of gases”; S. L. Hess, J. A. Ryan, J. E. Tillman, R. M. Henry and C. B. Leovy, “The annual cycle of pressure on Mars measured by Viking landers 1 and 2”, Geophysical Research Letters 7 (1980); the data of the recorder are invented
c-hpa: pPa/100
c-sol: year*24/dayH
c-q0: pPa/100*1.04
c-q1: pPa/100*1.07
c-q2: pPa/100*1.08
c-q3: pPa/100*1.05
c-q4: pPa/100*0.99
c-q5: pPa/100*0.94
c-q6: pPa/100*0.91
c-q7: pPa/100*0.94
c-q8: pPa/100*0.99
c-q9: pPa/100*1.02
c-q10: pPa/100*0.99
c-q11: pPa/100*1.01
c-dpp: pPa*0.17
c-Ar: 4*pi*(R*1000)^2/1e14
c-Ma: pPa*4*pi*(R*1000)^2/g/1e17
c-dm: pPa*0.17*4*pi*(R*1000)^2/g/1e16
c-sg: pPa*0.17/g
c-th: pPa*0.17/g/(0.10*1600)
c-nm: pPa*0.17*4*pi*(R*1000)^2/g/0.044/1e17
c-co2p: 100*co2
---
## The recorder of the lighthouse {#faro}

The Pharus Neel is a metal tower on the tip of a headland, built by the first expedition to guide the shuttles towards the coast and abandoned when the colony installed the radio beacons. At the base of the tower the expedition had left a small meteorological recorder, powered by a solar panel, which went on measuring the pressure of the air every hour for years. Mateo Iturriaga has recovered its memory and has extracted from it the daily averages of three of the planet’s years.

One year of the planet lasts {{year|0}} Earth days, about {{sol|0}} local days. Mateo has averaged the three years, day by day, and has obtained the typical curve of a year. The table gives one value every four Earth days.

| day of the year | average pressure (hPa) |
|---|---|
| 0 | {{q0|1}} |
| 4 | {{q1|1}} |
| 8 | {{q2|1}} |
| 12 | {{q3|1}} |
| 16 | {{q4|1}} |
| 20 | {{q5|1}} |
| 24 | {{q6|1}} |
| 28 | {{q7|1}} |
| 32 | {{q8|1}} |
| 36 | {{q9|1}} |
| 40 | {{q10|1}} |
| 44 | {{q11|1}} |

The average pressure of the year is about {{hpa|1}} hectopascals. The curve rises to a maximum around the eighth day, drops to a deep minimum around the twenty-fourth, rises again and shows a second, weaker minimum around the fortieth. The difference between the maximum and the minimum is about 17 per cent of the average. The three years are almost identical.

## What it cannot be {#esclusioni}

Oluwaseun Adeyemi at once suggests an explanation: in winter it is colder, and cold air presses less. Mateo asks him to think about it again.

The pressure at ground level, averaged over a day, is the weight of the column of air above divided by its base. This is what Stevin’s law says when applied to a fluid in equilibrium: at every point the pressure holds up the weight of everything that lies above. If the air cools down, the column contracts and becomes denser, but its weight stays the same, and with it the pressure at ground level. The cold changes the distribution of the air with altitude; the total weight stays what it was.

A variation of the average pressure at ground level that repeats itself every year, over the whole planet, therefore means a variation of the mass of the atmosphere. Part of the gas must disappear from the air for part of the year, and reappear later.

## Where the gas goes {#calotta}

The planet’s atmosphere is {{co2p|1}} per cent carbon dioxide. During the long polar night, at the high latitudes of the hemisphere where it is winter, the temperature of the ground drops far enough for carbon dioxide to turn to frost directly from the air, like the frost of water on nights on Earth. A seasonal cap of carbon dioxide ice forms, which in spring sublimates and gives the gas back to the atmosphere.

The deep minimum of the curve corresponds to the winter of the hemisphere with the larger cap; the second, weaker minimum, to the winter of the other hemisphere, where the cap is smaller. The two caps may differ because the two hemispheres have different altitudes and terrains, or because the orbit, if it is slightly elliptical, gives the winters different lengths.

## How much carbon dioxide {#massa}

Mateo and Oluwaseun estimate the mass of gas involved. The surface of the planet, with a radius of {{R|0}} km, is $4\pi R^2 \approx {{Ar|2}} \times 10^{14}$ m². The mass of the whole atmosphere is the weight of the column multiplied by the surface and divided by gravity:

$$M_\text{atm} = \frac{pA}{g} \approx {{Ma|2}} \times 10^{17}\ \text{kg}.$$

A variation in pressure of 17 per cent, about {{dpp|0}} pascals, corresponds to a mass of $\Delta p\,A/g \approx {{dm|1}} \times 10^{16}$ kg of carbon dioxide, about a sixth of the atmosphere, which every year passes from the air to the cap and back.

Distributed over the whole planet, that mass would be about {{sg|0}} kilograms per square metre. If it is concentrated on a cap that covers a tenth of the surface, with a density of carbon dioxide ice of about 1600 kg/m³, the cap has an average thickness of about {{th|2}} metres. It is the thickness of the slab that, in spring, the jets of the Aranei Fenter split.

## The comparison with Mars {#marte}

A cycle like this was measured for the first time on Mars, by the Viking landers, at the end of the 1970s. The barometer of Viking 1 recorded a pressure that varied, in the course of the Martian year, from less than 7 to almost 9 millibars, with two minima and two maxima; the measurements of several years repeated themselves with surprising regularity. The interpretation was the same: a large fraction of the Martian atmosphere, up to about 30 per cent according to estimates, turns to frost every winter on the polar caps.

On the colony’s planet the range is smaller, about 17 per cent against the 25 or 30 of Mars. The atmosphere is denser and the tilt of the axis is smaller, and probably the polar nights are less cold: a smaller part of the gas reaches the frost temperature.

## Summary {#riassunto}

The recorder of the lighthouse shows that the average pressure at ground level varies every year by about 17 per cent, with a deep minimum, a secondary minimum and an almost perfect regularity. The pressure at ground level measures the weight of the column of air, and the cold, by itself, leaves it unchanged: the variation indicates that the mass of the atmosphere changes, because carbon dioxide turns to frost on the polar caps in winter and sublimates in spring. With the surface of the planet and its gravity we estimate that about a sixth of the atmosphere takes part in the cycle, and that the cap reaches a thickness of the order of half a metre. The same phenomenon was discovered on Mars by the Viking landers.

## Check questions {#controllo}

::: esercizio The column that contracts [base]
One night the temperature of the air falls by 20 degrees in the whole column above the lighthouse. What happens to the pressure at ground level, if no gas turns to frost?
>>> soluzione
It stays the same: the column contracts and becomes denser, but its weight stays unchanged, and the pressure at ground level is that weight divided by the base.
:::

::: esercizio The mass of the atmosphere [medio]
Verify the order of magnitude of the mass of the atmosphere using $p = {{hpa|1}}$ hPa, $R = {{R|0}}$ km and $g = {{g|2}}$ m/s².
>>> soluzione
$A = 4\pi R^2 \approx {{Ar|2}} \times 10^{14}$ m²; $M = pA/g \approx {{Ma|2}} \times 10^{17}$ kg.
:::

::: esercizio The moles of the cap [medio]
How many moles of carbon dioxide turn to frost every year on the cap, with the mass estimated in the module?
>>> soluzione
Dividing the mass by 0.044 kg/mol: about ${{dm|1}} \times 10^{16}/0.044 \approx {{nm|1}} \times 10^{17}$ moles.
:::

::: esercizio A recorder in the mountains [avanzato]
Would a second recorder, on a plateau one scale height higher, show the same relative range of 17 per cent?
>>> soluzione
Yes, roughly. If the mass of the atmosphere is reduced in proportion over the whole planet, the pressure falls in the same proportion at all altitudes, because the barometric distribution depends on the temperature and on gravity, and its shape stays the same.
:::
