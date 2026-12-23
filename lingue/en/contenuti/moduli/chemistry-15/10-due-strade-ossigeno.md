---
id: m10
titolo: Two roads to oxygen
sottotitolo: The case that the mine of {{pianeta}} has been discussing for two years: obtaining oxygen by reducing ilmenite with hydrogen, as is done today, or melting the ore and electrolysing it directly, with the mass balances, the minimum energies calculated from enthalpies and the by-products that weigh on the decision
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: mass balances; overall yield of multi-step syntheses; atom economy and E factor; conversion and selectivity; orders of magnitude
fonti: D. R. Sadoway, New opportunities for metals extraction and waste treatment by electrochemical processing in molten salts, Journal of Materials Research 10 (1995) 487-492; A. H. Sirk, D. R. Sadoway, L. Sibille, Direct electrolysis of molten lunar regolith for the production of oxygen and metals on the Moon, ECS Transactions 28 (2010) 367-373; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998, entries “Fe2O3” and “H2O”; Book of the galaxy, chapter “Yield and mass balances”, sections “Mass balances” and “Atom economy”
c-oss: 2*286/0.032/3600
---
## The question {#questione}

The mine of {{pianeta}} has been digging ilmenite for as long as the colony has existed, and the hydrogen furnace that obtains water from it has given good results. For two years, however, a different proposal has kept coming back in the meetings: to melt the ore at sixteen hundred degrees and extract the oxygen directly by electrolysis, as is done on Earth for some metals. Ingrid Solbakken has prepared the comparison, and discusses it with Elif Karaca’s class in front of the mine face.

## The first road: reduction with hydrogen {#riduzione}

The present road has three steps. The furnace reduces the ilmenite,

$$\mathrm{FeTiO_3 + H_2 \longrightarrow Fe + TiO_2 + H_2O} ,$$

the condenser collects the water, the electrolyser splits it,

$$\mathrm{2\,H_2O \longrightarrow 2\,H_2 + O_2} ,$$

and the hydrogen goes back to the furnace. The overall balance is simple: the hydrogen goes round in circles and does not appear, and what is left is ilmenite becoming iron, titanium dioxide and oxygen. For every mole of oxygen two moles of ilmenite are needed, that is, 303.4 grams of pure ore, and 111.7 grams of iron and 159.8 of titanium dioxide are obtained.

The minimum energy is set by the electrolysis: splitting a mole of water takes at least 286 kilojoules, and a mole of oxygen needs two, that is, 572. For a kilogram of oxygen, 31.25 moles, 62.5 moles of water are needed, and the minimum is {{oss|2}} kilowatt-hours. The furnace, moreover, has to be kept at nine hundred degrees, and the real plant uses from two to three times the minimum.

## The second road: electrolysis of the melt {#fuso}

The alternative road skips the intermediate steps. The ore is melted in a bath at sixteen hundred degrees, and a direct current decomposes the oxides directly: at the anode gaseous oxygen is released, at the cathode a molten alloy of iron and silicon is collected. On Earth the method has been developed for steel and tried in the laboratory with the lunar soil in mind; the hardest problem is the anode, which at that temperature and immersed in nascent oxygen is quickly consumed, unless special alloys are used that form a protective layer.

The minimum energy is calculated from the enthalpies of formation of the oxides. For iron oxide, $\mathrm{Fe_2O_3}$, the decomposition takes 824 kilojoules per mole, which release a mole and a half of oxygen: 549 kilojoules per mole of oxygen, that is, 4.77 kilowatt-hours per kilogram. For silica, which is more stable, the minimum is more than one and a half times as large. The molten bath, moreover, has to be brought to and kept at sixteen hundred degrees, and this is the item that decides.

## The comparison {#confronto}

| Item | Hydrogen reduction | Electrolysis of the melt |
|---|---|---|
| steps | three | one |
| temperature | 900 degrees | 1600 degrees |
| minimum energy per kg of oxygen | 4.97 kWh | from 4.8 to 8 kWh |
| present overall yield | 30 per cent | unknown, estimated high |
| ore per kg of oxygen | 31 kg | from 4 to 10 kg |
| by-products | clean iron and titanium dioxide | iron and silicon alloy |
| critical parts | furnace bed, separator | anode |

The figure that strikes the class is the ore: the present road uses from three to eight times as much, because it works only on ilmenite, uses only the oxygen that hydrogen manages to tear away and has a low overall yield. The electrolysis of the melt attacks all the oxides in the ore, including silica, and in principle can extract a good part of the oxygen contained in the rock, which is about 40 per cent of its mass.

## What really weighs {#pesa}

Ingrid invites the class to distrust the table. The minimum energies are thermodynamic limits, and say little about the real consumption, which depends on the heat losses, on the efficiency of the electrodes and on the time during which the plant stands still. The column for the overall yield, for the second road, is empty: nobody has ever run a molten bath on this planet for a year, and the first anode consumed in three weeks wipes out every advantage.

Then there is the question of the by-products, which the accounting of the oxygen conceals. The present road delivers clean metallic iron to the foundry and titanium dioxide to the laboratory, two materials the colony uses. The electrolysis of the melt would give an alloy of iron and silicon, useful for structures, unsuitable for many other things and hard to refine. If the value of the by-products enters the sum, the extra ore of the first road turns out to be only partly wasted, because part of it becomes material for the colony.

## The decision {#decisione}

The mine has decided, for now, to keep the hydrogen furnace and to build beside it a small experimental cell, of ten kilograms of oxygen a month, to test the anodes. The meeting has fixed the criterion: the cell will become a plant when it has worked for a hundred and eighty days without a change of anode, because that is the number that is missing.

From the discussion Elif draws the lesson for the class. Comparing two processes takes more than comparing two equations. The equations give the mass balances and the energy limits, both necessary and insufficient. The real yields, the life of the critical parts, the fate of the by-products and the down time decide which of the two roads pays, and they are numbers obtained only by running the plant.

## Questions {#esercizi}

::: esercizio The oxygen in the rock [medio]
If the ore contains 40 per cent oxygen by mass and a process extracts half of it, how many kilograms of rock are needed for a kilogram of oxygen?
>>> soluzione
Every kilogram of rock gives 0.20 kilograms of oxygen: five are needed.
:::

::: esercizio The minimum for silica [medio]
The decomposition of silica, $\mathrm{SiO_2 \rightarrow Si + O_2}$, takes 911 kilojoules per mole. What is the minimum per kilogram of oxygen?
>>> soluzione
One mole of silica gives one mole of oxygen: $911/0.032 = 28{,}470$ kilojoules per kilogram, that is, 7.9 kilowatt-hours.
:::
