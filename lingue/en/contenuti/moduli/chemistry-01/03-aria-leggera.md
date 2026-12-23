---
id: m03
titolo: Light air and the gas that sinks
sottotitolo: The density of gases, the effect of temperature on liquids and the anomaly of water, with the numbers of the atmosphere of {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:faro, sito:stazione
concetti: density of gases; density and temperature; anomaly of water; floating and relative density; density of mixtures
fonti: P. Atkins, J. de Paula, J. Keeler, Atkins’ Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter “The properties of gases”; M. Tanaka, G. Girard, R. Davis, A. Peuto, N. Bignell, Recommended table for the density of water between 0 °C and 40 °C based on recent experimental reports, Metrologia 38 (2001) 301-309; W. M. Haynes (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016, coefficients of expansion of liquids; Book of the galaxy, chapter “Matter, properties and density”
c-co2p: 100*co2
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-rco2: pPa*0.04401/(8.314*T)
c-rn2: pPa*0.02801/(8.314*T)
c-rearth: 101325*0.02897/(8.314*298.15)
c-ratio: 44.01/mair
c-rnight: pPa*mair/1000/(8.314*(T-15))
c-dn: (rnight/rair-1)*100
c-rhe: pPa*0.004003/(8.314*T)
c-lift: rair-rhe
c-lifte: rearth-101325*0.004003/(8.314*298.15)
c-vhe: 300/lift
c-rhot: pPa*mair/1000/(8.314*(T+80))
c-liftm: rair-rhot
c-vhot: 300/liftm
c-dv: 200*1.1e-3*10
---
## The sounding balloon {#pallone}

Every morning the register of the measuring station of {{colonia}} reports the launch of a sounding balloon, which rises carrying a small package of sensors. The balloon is filled with helium and rises because the air pushes it upwards more than the planet attracts it: it is Archimedes’ principle applied to a gas. To know how much helium is needed one has to know the density of the air, and on {{pianeta}} this density differs from the Earth’s for three reasons: the pressure is {{pBar|2}} bar, the average temperature is {{Tc|0}} degrees and the air contains {{co2p|0}}% of carbon dioxide.

This chapter derives the density of a gas from the equation of state, applies it to the colony’s atmosphere and draws some consequences from it, from the sounding balloon to the hollows where carbon dioxide builds up. It then moves on to liquids, whose density changes little with temperature, and to water, which between 0 and 4 degrees behaves the opposite way to other liquids.

## The density of a gas {#gas}

A gas at low pressure follows to a good approximation the equation of state of ideal gases,

$$pV = nRT ,$$

where $p$ is the pressure in pascals, $V$ the volume in cubic metres, $n$ the amount of substance in moles, $T$ the absolute temperature in kelvins and $R = 8.314\un{J/(mol\,K)}$ the gas constant. The mass of the gas is $m = nM$, with $M$ the molar mass in kilograms per mole. Substituting $n = m/M$ and dividing by the volume one obtains

$$\rho = \frac{m}{V} = \frac{pM}{RT} .$$

The equation says three things. At equal temperature and pressure the density of a gas is proportional to its molar mass: all ideal gases contain the same number of molecules per cubic metre, and those with heavier molecules are denser. At fixed temperature the density grows in proportion to the pressure. At fixed pressure it decreases in inverse proportion to the absolute temperature.

For a mixture of gases the molar mass to use is the average of the molar masses weighted by the mole fractions. The air of {{pianeta}} contains about {{co2p|0}}% of carbon dioxide, with a molar mass of 44.01 grams per mole; if the rest is nitrogen, with 28.01, the average molar mass is {{mair|2}} grams per mole, against the 28.97 of the Earth’s air. At the pressure of {{pPa|0}} pascals and at the temperature of {{T|1}} kelvins the colony’s air therefore has a density of

$$\rho_{\mathrm{air}} = \frac{{{pPa|0}} \times {{mair|2}}\cdot 10^{-3}}{8.314 \times {{T|1}}} \approx {{rair|3}}\un{kg/m^3} .$$

The Earth’s air at sea level, at 25 degrees, has {{rearth|3}}. The lower pressure reduces the density; the higher molar mass partly increases it. The result is air lighter than the Earth’s, but less so than the pressure alone would suggest.

## The gas that sinks {#scende}

At the same temperature and pressure, pure carbon dioxide would have on {{pianeta}} a density of {{rco2|3}} kilograms per cubic metre and pure nitrogen of {{rn2|3}}. The ratio between the density of carbon dioxide and that of the colony’s air is {{ratio|2}}. The open atmosphere, however, stays mixed. Wind and diffusion continually stir the gases, and the composition stays uniform up to great heights, without a layer of carbon dioxide at the bottom and one of nitrogen at the top.

Separation takes place instead where a dense gas is released into an environment without wind. A fissure that emits carbon dioxide of volcanic origin in a cave, or a fermentation tank in a closed greenhouse, produces a gas denser than the surrounding air, which flows downwards like an invisible liquid and collects in depressions. On Earth phenomena of this type have caused fatal accidents in caves, cellars and volcanic valleys. In {{colonia}} the settlers breathe from cylinders outdoors in any case, because air with {{co2p|0}}% of carbon dioxide would be lethal; the problem concerns the installations. An air intake drawing from a hollow filled with almost pure carbon dioxide brings that gas into the technical rooms, where it alters the composition of the indoor atmosphere, and a sensor calibrated on the average composition of the outside air gives wrong readings. Windless nights, which cool the ground and stabilise the lower layers, make these build-ups more frequent.

Temperature affects density too. During the night the temperature of the air near the ground can drop by fifteen degrees; at constant pressure, the density of the cold air exceeds that of air at {{Tc|0}} degrees by about {{dn|1}}%. The cold air slides down the slopes and collects in the hollows, carrying with it the carbon dioxide it finds there. In the morning the sun warms the ground, the air near the surface becomes less dense and the mixing starts again.

## Helium and hot-air balloons {#palloni}

A balloon rises if the buoyant force of the air exceeds the weight of the gas inside, of the envelope and of the load. For every cubic metre of envelope, the mass that the balloon can lift is the difference between the density of the outside air and that of the gas inside. Helium, with a molar mass of 4.003 grams per mole, has on {{pianeta}} a density of about {{rhe|3}} kilograms per cubic metre; every cubic metre of helium therefore lifts about {{lift|3}} kilograms, against the {{lifte|2}} kilograms at sea level on Earth. To lift 300 kilograms of envelope, basket and instruments takes about {{vhe|0}} cubic metres of helium.

A hot-air balloon exploits the same idea with a gas inside of the same composition as the outside air, but hotter. If the burner brings the air of the envelope to eighty degrees above the outside temperature, its density drops to about {{rhot|3}} kilograms per cubic metre, and every cubic metre lifts {{liftm|3}} kilograms. For 300 kilograms about {{vhot|0}} cubic metres are needed, many more than with helium. On {{pianeta}} a hot-air balloon would have another problem as well: the burner needs oxygen, and if the air contains little of it, as has been assumed here by treating the rest of the atmosphere as nitrogen, the oxidiser has to be carried on board.

## The expansion of liquids {#dilatazione}

Liquids expand with temperature much less than gases, but enough to count in measurements. The coefficient of volume expansion $\beta$ is the relative change in volume per kelvin, at constant pressure:

$$\beta = \frac{1}{V}\frac{\Delta V}{\Delta T} .$$

For ethanol near room temperature $\beta$ is about $1.1\cdot10^{-3}\un{K^{-1}}$, for water at 25 degrees about $2.6\cdot10^{-4}$, for mercury $1.8\cdot10^{-4}$. A drum with 200 litres of ethanol that warms by ten degrees in the afternoon sun increases its volume by about {{dv|1}} litres: this is why drums are never filled to the brim. The density decreases in the same proportion as the volume increases, and tables of the densities of liquids always give the reference temperature.

For solids the coefficients are smaller still, of the order of $10^{-5}\un{K^{-1}}$ for metals. In a density measurement with three significant figures the expansion of the solid sample is almost always neglected; that of the reference liquid, on the other hand, has to be considered when the temperature is many degrees away from that of the tables.

## Water, the liquid that behaves the opposite way {#anomalia}

As it cools from {{Tc|0}} degrees water contracts, like other liquids, and its density grows from 0.9972 to 0.99997 grams per millilitre. The maximum falls at 3.98 degrees. Below this temperature water expands again, and at zero degrees its density has dropped to 0.99984. On freezing the volume grows abruptly by about 9%: ice has a density of 0.917 grams per cubic centimetre and floats on water.

The explanation lies in the hydrogen bonds between water molecules. In ice every molecule is bound to four neighbours arranged at the vertices of a tetrahedron, in an open network with many empty spaces. On melting, the network partly breaks and the molecules fill some of those spaces: the liquid is denser than the solid. In cold liquid water fragments of the open structure survive, and come apart on heating; two opposite effects, the destruction of these fragments and normal thermal expansion, balance at almost four degrees.

The consequences are known to the settlers too. A lake that cools is stirred until all the water reaches about four degrees; then the colder water stays at the surface and freezes, and the layer of ice insulates the bottom. A pipe full of water that freezes breaks, because the ice requires more volume than the water from which it forms. In the tanks of the greenhouses of {{colonia}}, where the temperature never drops below zero, the problem does not arise; in the pipelines that cross the high ground, during the coldest nights, it does.

## Check questions {#controllo}

::: esercizio A calm night [medio]
In a hollow near {{colonia}} a fissure emits pure carbon dioxide. Explain why the gas collects in the hollow during the night and disperses during the day, using density and temperature.
>>> soluzione
Carbon dioxide has a greater molar mass than the average of the air, so at equal temperature and pressure it is denser and flows downwards. At night the air near the ground cools, becomes denser and stays still, without mixing the gas. By day the warm ground heats the air in contact with it, which rises and sets off currents that dilute the carbon dioxide. An answer that invokes the weight of the gas alone forgets the role of mixing, which on Earth and on {{pianeta}} prevents the open atmosphere from separating into layers.
:::

::: esercizio The dearer helium [avanzato]
For the same load, does a hydrogen balloon require more or less volume than a helium balloon on {{pianeta}}? By how much, as a percentage, using 2.016 grams per mole for hydrogen?
>>> soluzione
The density of a gas is proportional to its molar mass. Hydrogen has a density equal to about half that of helium, that is about $0.053$ kilograms per cubic metre, and lifts $\rho_{\mathrm{air}} - 0.053 \approx 0.85$ kilograms for every cubic metre instead of {{lift|3}}. The volume needed is reduced by about 6%. The gain is small because the lift depends above all on the density of the outside air, much greater than that of either gas.
:::
