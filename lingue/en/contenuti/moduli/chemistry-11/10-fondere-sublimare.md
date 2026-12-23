---
id: m10
titolo: Melt or sublimate?
sottotitolo: The case of the plant that supplies {{colonia}} with water: digging up the frozen ground and melting it, or heating it in place under a dome and collecting the vapour that sublimes, with the balance of the latent heats and Yerlan Abenov’s decision
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: latent heat; sublimation and deposition; heating and cooling curves; evaporation and vapour pressure; orders of magnitude
fonti: R. Feistel, W. Wagner, A new equation of state for H2O ice Ih, Journal of Physical and Chemical Reference Data 35 (2006) 1021-1047; NASA, Mars Water In-Situ Resource Utilization (ISRU) Planning Study, working group report, 2016; U.S. Army Cold Regions Research and Engineering Laboratory, technical reports on the Rodriguez well of the Amundsen-Scott station; Book of the galaxy, chapter “States of matter and transitions”, sections “Latent heat and heating curves” and “Sublimation”
---
## The problem {#problema}

The ice mine of {{colonia}} is on a plain where the ground, beneath half a metre of dry dust, contains about thirty per cent of ice by mass. The present plant extracts about 500 kilograms of water a day, enough to replace the losses of the recycling. The colony is growing, and Yerlan Abenov has to decide how to double the production. The engineers propose two methods, and the council wants a comparison based on numbers.

## The first method: digging and melting {#scavare}

The present method digs up the frozen ground with a small excavator, carries it to the plant and heats it in a closed furnace, at the colony’s pressure. The ice melts, the water drains through a filter and the dry earth is taken back outside. For 500 kilograms of water about 1670 kilograms of ground have to be dug, of which 1170 are rock and dust.

The heat balance, starting from {{Tc|0}} degrees, breaks down into four items:

| Item | Calculation | Energy (MJ) |
|---|---|---|
| warming the ice to zero degrees | $500 \times 2.05 \times 48$ kJ | 49 |
| warming the rock to five degrees | $1170 \times 0.80 \times 53$ kJ | 50 |
| melting the ice | $500 \times 334$ kJ | 167 |
| warming the water to five degrees | $500 \times 4.18 \times 5$ kJ | 10 |
| total | | 276 |

The latent heat of fusion is the largest item, but warming the rock, which serves no purpose, costs almost a fifth of the total. To this must be added the digging and transport, which consume about twenty megajoules of electrical energy a day.

## The second method: subliming in place {#sublimare}

The second method avoids digging. A sealed dome is set on the ground, the soil beneath the dome is heated with infrared lamps, and the ice, at temperatures still below zero, sublimes. The vapour fills the dome and is drawn towards a cold plate, where it is deposited as frost; the frost is then scraped off and melted. The method works because the vapour pressure of ice grows rapidly with temperature: at $-10$ degrees it is about 260 pascals, at $-40$ about 13. A plate at $-40$ degrees, in a dome where the vapour comes from ice at $-10$, collects the vapour with a twentyfold drive.

The heat balance, however, is very different. Every kilogram of ice sublimed takes about 2840 kilojoules, the enthalpy of sublimation, against the 334 of melting. For 500 kilograms of water it takes about 1420 megajoules, besides the heat to warm the soil: five times the first method. In average power, 16 kilowatts against a little over 3.

## The heat that comes back {#recupero}

The engineers of the second method point out that part of the latent heat can be recovered. When the vapour is deposited on the cold plate, it gives back exactly the enthalpy of sublimation. If that heat could be transferred back to the soil beneath the dome, the balance would change. The problem is the temperature: the heat given back is on the plate at $-40$ degrees, and to return it to the soil, at $-10$, it has to be pumped from a lower temperature to a higher one, with a heat pump that consumes work. Yerlan estimates that a well-designed heat pump would recover about half the heat of deposition, reducing the consumption of the second method to about two and a half times that of the first. It remains more expensive all the same.

## What experience on Earth says {#terra}

At the Amundsen-Scott station, at the South Pole, water is produced in yet another way. Since the 1990s a Rodriguez well has been used: the ice is melted at depth with hot water, and the meltwater is pumped to the surface, leaving beneath the ice cap a cavity full of water that widens over the years. The method avoids digging, and melts the ice instead of subliming it, so it pays only the heat of fusion. It works because the Antarctic ice cap is made of compact snow and almost pure ice, which at depth hold the meltwater. On {{pianeta}}, where the ice is mixed with dust and stones and the air is rarefied, the meltwater would seep into the ground or evaporate in the cracks, and the well would lose much of its water.

## The decision {#decisione}

Yerlan presents the council with a mixed proposal. To double the production a second furnace will be built, with the same method as the first, and the heat of the hot earth discharged will be recovered by passing it around the freshly dug ground: in this way the cost of warming the rock is halved. The sublimation dome will be tried on a small scale only in the areas where the ice is too deep to be dug. The case shows that between two changes of state leading to the same result, the water collected, there can be a factor of five in the cost, and that choosing the change means choosing which latent heat to pay.

## Dirty water {#purezza}

A third element enters the comparison: purity. The ice of the ground contains dust and dissolved salts, which in the first method end up in the meltwater. The water therefore has to be filtered and, if it contains too many salts, distilled or treated with membranes, at a further cost in energy. In the second method, on the other hand, sublimation leaves salts and dust behind, because only the water molecules pass to vapour: the ice deposited on the cold plate is practically distilled water. It is the same principle as freeze-drying, by which foods and medicines are preserved: the frozen product is placed under vacuum, the ice sublimes, and the other substances remain. Yerlan takes this advantage into account too, but the calculation shows that distilling the meltwater still costs less than subliming all the ice.

## Questions {#esercizi}

::: esercizio The enthalpy of sublimation [medio]
The enthalpy of sublimation of a kilogram of ice is about 2840 kilojoules, that of fusion 334. What is the enthalpy of vaporisation of a kilogram of water at the same temperature? Compare it with the tabulated one at zero degrees, 2501.
>>> soluzione
By Hess’s law $\Delta H_{\mathrm{vap}} = 2840 - 334 = 2506$ kilojoules per kilogram, in agreement with the tabulated value to within 0.2 per cent.
:::

::: esercizio Doubling the production [medio]
With the first method, how much energy a day is needed for 1000 kilograms of water, if the recovery halves the cost of warming the rock? Consider only the heat balance of the table.
>>> soluzione
Every item doubles: 98 megajoules for the ice, 334 for the melting, 21 for the water, and 50 instead of 100 for the rock. In all about 500 megajoules a day, about 5.8 kilowatts on average.
:::
