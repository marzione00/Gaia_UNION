---
id: m05
titolo: Where water could be liquid
sottotitolo: The probe’s data and the map of the liquid window
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: phase diagram; vapour pressure; triple point; liquid water at depth; habitable environment
fonti: D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016, section 6, tables of the vapour pressure of water; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 4 and 5; Book of the galaxy, chapter “What life is”, sections “When water is liquid: the phase diagram” and “Liquid water at depth”
c-pTorr: pBar*750.062
c-Teb: 1730.63/(8.07131-log10(pBar*750.062))-233.426
---

## The series {#serie}

The weather probe planted eleven kilometres from the colony records pressure and temperature every ten minutes, and has been doing so for four years.

The table gives the monthly means of a local year, which lasts {{year|0}} terrestrial days, together with the maximum temperature recorded in the month.

| Local month | Pressure (bar) | Mean temperature (°C) | Maximum (°C) |
|---|---|---|---|
| 1 | 0.271 | −44.2 | −18.1 |
| 2 | 0.274 | −41.6 | −14.7 |
| 3 | 0.273 | −37.8 | −9.2 |
| 4 | 0.270 | −33.1 | −3.8 |
| 5 | 0.266 | −31.4 | −1.2 |
| 6 | 0.264 | −32.9 | −4.6 |
| 7 | 0.266 | −38.0 | −11.3 |
| 8 | 0.270 | −43.7 | −17.9 |

The pressure varies little, between 0.264 and 0.274 bars, that is, by four per cent. The temperature varies a great deal, by thirteen degrees between the coldest month and the warmest, and the maxima reach little more than one degree below zero.

## The first reading {#prima}

The datum that leaps to the eye is the maximum of the fifth month, −1.2 degrees.

A temperature so close to zero suggests that at some point and at some hour of the year the surface may exceed the melting point, and the question becomes whether in those conditions water stays liquid.

The answer requires two checks.

**The first is the pressure.** At 0.266 bars the triple point is exceeded by a wide margin, so the ice that reaches zero degrees melts instead of subliming. The condition is satisfied.

**The second is evaporation.** Liquid water exposed to an air almost without vapour evaporates, and the question is how fast.

## The sum of the evaporation {#evaporazione}

At zero degrees the vapour pressure of water is 611 pascals. The partial pressure of vapour in the air of the planet, measured by the probe, is on average 0.38 pascals.

The imbalance is of three orders of magnitude, so evaporation proceeds at the greatest rate that transport allows.

The estimate is made with Langmuir’s formula for evaporation in a vacuum, which gives the maximum flux:

$$J = p_v \sqrt{\frac{M}{2\pi R T}} ,$$

with $p_v$ the vapour pressure, $M$ the molar mass, $R$ the gas constant and $T$ the temperature.

With $p_v = 611$ pascals, $M = 0.018$ kilograms per mole and $T = 273$ kelvins one obtains $J = 0.69$ kilograms per square metre per second, that is, a layer of 0.69 millimetres per second.

The value is the upper limit, because the air above the puddle slows diffusion. With the transport due to the wind measured by the probe the flux falls by about fifty thousand times, and a film of water one millimetre thick would take almost a terrestrial day to evaporate. It is frost that closes it earlier: the surface exceeds zero for some tens of minutes around midday, then the film freezes again.

## The conclusion on the surface {#superficie}

The result says that at the surface liquid water is possible as a transient phenomenon, for a few minutes, in rare conditions.

An environment of that kind is not habitable in the sense of the chapter, because the first requirement asks for a liquid solvent present continuously for long times.

Hanna Virtanen sums up the point with a distinction that the notebook reports: a puddle that lasts ten minutes is a weather event, and a habitable environment is a condition that lasts.

## The window at depth {#profondita}

The second part of the data comes from the wells, and changes the picture.

The pressure grows with depth according to the weight of the column of rock:

$$p(z) = p_0 + \rho g z ,$$

with $\rho$ the density of the rock, about 2,700 kilograms per cubic metre, and $g = ${{g|2}} metres per second squared.

The temperature grows according to the geothermal gradient, measured in the wells of the mine at 14 degrees per kilometre.

| Depth (m) | Pressure (bar) | Temperature (°C) |
|---|---|---|
| 0 | 0.27 | −39.8 |
| 500 | 103 | −32.8 |
| 1 000 | 207 | −25.8 |
| 2 000 | 413 | −11.8 |
| 2 850 | 588 | 0.0 |
| 4 000 | 825 | +16.2 |

The row that counts is that of 2,850 metres, where the temperature reaches zero. Below that depth water, if there is any, is liquid, and the pressure keeps it liquid with an enormous margin.

## What the map says {#mappa}

The overall picture drawn by the probe and the wells is that of a planet with two different environments.

At the surface, a closed window: ice sublimes, liquid water appears for minutes in rare conditions, and no known organism would maintain a metabolism there.

Below three kilometres, an open window: liquid water possible, rising temperatures, abundant pressure. The question that remains is whether there is water down there, and the module on the estimate tries to answer.

## Questions {#esercizi}

::: esercizio The maximum close to zero [base]
Why does the maximum of −1.2 degrees in the fifth month deserve attention?
>>> soluzione
Because it brings the surface close to the melting point of ice, so it opens the possibility that at some point and at some hour liquid water may form.
:::

::: esercizio The Langmuir flux [avanzato]
Calculate the maximum flux of evaporation at zero degrees, with a vapour pressure of 611 Pa and a molar mass of 0.018 kg/mol.
>>> soluzione
$J = 611 \sqrt{0.018/(2\pi \times 8.314 \times 273)} = 611 \times \sqrt{1.262\times10^{-6}} = 611 \times 1.123\times10^{-3} = 0.69$ kilograms per square metre per second.
:::

::: esercizio The critical depth [medio]
At what depth does the temperature reach zero, with a gradient of 14 degrees per kilometre and a surface at −39.8 degrees?
>>> soluzione
$z = 39.8/14 = 2.84$ kilometres, that is, just under 2,850 metres.
:::

::: esercizio Event or environment [medio]
Why does a puddle that lasts ten minutes not make the surface habitable?
>>> soluzione
Because the requirement asks for a liquid solvent present continuously for long times, while a phenomenon of minutes does not allow a metabolism to work or a population to maintain itself.
:::
