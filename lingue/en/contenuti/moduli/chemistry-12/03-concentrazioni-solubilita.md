---
id: m03
titolo: The other measures of concentration and solubility
sottotitolo: Percentages, parts per million, mole fraction and molality with the conversions that pass through density, then solubility curves, supersaturated solutions and Henry’s law for gases, in the cooling circuit of the observatory of {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:osservatorio
concetti: percentages by mass and by volume; parts per million and per billion; mole fraction and molality; solubility curves and temperature; supersaturated solutions and crystallisation; solubility of gases and Henry's law; molarity
fonti: R. Sander, Compilation of Henry’s law constants (version 5.0.0) for water as solvent, Atmospheric Chemistry and Physics 23 (2023) 10901-12440; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 8; World Health Organization, Guidelines for Drinking-water Quality, 4th edition with addenda, 2022; Book of the galaxy, chapter “Solutions and concentration”, sections “Percentages”, “Parts per million and parts per billion”, “Mole fraction and molality”, “Solubility and saturated solutions” and “Gases in liquids: Henry’s law”
---
## The observatory and its water {#osservatorio}

The observatory of {{pianeta}}, on a height a few hours from {{colonia}}, has its telescope detectors cooled by a circuit of water with an antifreeze, which passes through thin pipes and gives up its heat to radiators exposed to the black sky. Every month the technician in charge of the circuit checks its composition: how much antifreeze it contains, how many salts have dissolved from the pipes, how much gas is dissolved. Each check uses a different measure of concentration, and the module presents them one by one.

## Percentages {#percentuali}

The percentage by mass is the mass of solute in a hundred grams of solution. The observatory circuit contains ethylene glycol at 55 per cent by mass: in a hundred grams of liquid, fifty-five are glycol and forty-five water. With this composition the liquid stays fluid down to about forty degrees below zero, a temperature the radiators reach in the planet’s long night. The percentage by volume is used when solute and solvent are liquids, as for the alcohol in drinks: a wine at 12 per cent by volume contains 12 millilitres of pure ethanol in a hundred millilitres of wine. A word of caution, though: the volumes of liquids do not add up exactly, and mixing 50 millilitres of ethanol and 50 of water gives about 96 millilitres. In pharmacy a third percentage is often used, mass over volume: grams of solute in a hundred millilitres of solution, like the 0.9 per cent of saline solution. To avoid misunderstandings, a percentage must always be accompanied by its type.

## Parts per million and per billion {#ppm}

For traces smaller units are used. One part per million, abbreviated ppm, is one gram of solute in a million grams of solution, that is, one milligram per kilogram. For dilute aqueous solutions, in which a litre weighs almost a kilogram, one part per million is equivalent to one milligram per litre. One part per billion is one microgram per litre. The World Health Organization’s guidelines for drinking water indicate, for example, 50 milligrams per litre of nitrate and 10 micrograms per litre of lead: fifty parts per million and ten parts per billion. To give an idea, ten parts per billion correspond to one gram of lead dissolved in a hundred tonnes of water.

::: figura libro-concentrazioni
{"w":660,"h":282,"items":[{"t":"text","p":[420,22],"s":"concentration (mol/L, logarithmic scale)","c":"ax","size":12},{"t":"line","p":[250,36,250,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[250,268],"s":"10⁻⁸","c":"muted","size":11},{"t":"line","p":[318,36,318,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[318,268],"s":"10⁻⁶","c":"muted","size":11},{"t":"line","p":[386,36,386,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[386,268],"s":"10⁻⁴","c":"muted","size":11},{"t":"line","p":[454,36,454,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[454,268],"s":"10⁻²","c":"muted","size":11},{"t":"line","p":[522,36,522,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[522,268],"s":"10⁰","c":"muted","size":11},{"t":"line","p":[590,36,590,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[590,268],"s":"10²","c":"muted","size":11},{"t":"text","p":[240,62],"s":"concentrated hydrochloric acid","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,50,308.7,18],"c":"force2","r":1},{"t":"text","p":[564.7,64],"s":"12 M","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,96],"s":"chloride in sea water","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,84,263.1,18],"c":"force2","r":1},{"t":"text","p":[519.1,98],"s":"0.55 M","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,130],"s":"saline solution","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,118,244.4,18],"c":"force2","r":1},{"t":"text","p":[500.4,132],"s":"0.154 M","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,164],"s":"glucose in blood","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,152,193.8,18],"c":"force2","r":1},{"t":"text","p":[449.8,166],"s":"5 mM","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,198],"s":"nitrates, limit in drinking water","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,186,166.8,18],"c":"force2","r":1},{"t":"text","p":[422.8,200],"s":"0.8 mM","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,232],"s":"lead, limit in drinking water","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,220,23.2,18],"c":"force2","r":1},{"t":"text","p":[279.2,234],"s":"48 nM","c":"ax","size":11,"a":"start"}]}
---
Molar concentrations of some solutions, on a logarithmic scale. From the concentrated acid to the legal limit for lead in drinking water there are more than eight orders of magnitude.
:::

## From parts per million to molarity {#ppm-molarita}

The two scales are linked by the molar mass. Fifty milligrams per litre of nitrate ion, $\mathrm{NO_3^-}$, molar mass 62.0 grams per mole, correspond to $0.050/62.0 \approx 8.1\cdot10^{-4}$ moles per litre, less than a millimole. Ten micrograms per litre of lead, with a molar mass of 207.2, correspond to about $4.8\cdot10^{-8}$ moles per litre, fifty nanomoles. The comparison shows why water chemists prefer milligrams and micrograms per litre: the numbers stay manageable, and the legal limits are read without powers of ten. When stoichiometry is needed instead, for example to calculate how much reagent it takes to precipitate the lead, it is best to pass to moles. A warning concerns the species: fifty milligrams per litre “of nitrate” and fifty “of nitrate nitrogen” are different quantities, because in the second case only the mass of the nitrogen is counted, 14.0 grams per mole, and the same water contains more than four times as much nitrate.

## Mole fraction and molality {#molalita}

The mole fraction of a component is the number of its moles divided by the total number of moles in the solution; the sum of the mole fractions is one. Molality is the number of moles of solute per kilogram of pure solvent, excluding the solute. It has an important advantage over molarity: it depends only on masses, and so does not change with temperature, while molarity does change, because the volume of the solution expands on heating. This is why molality is used when studying the properties of solutions at different temperatures, such as the lowering of the freezing temperature of the antifreeze.

## The conversions {#conversioni}

To pass from one measure to another one often needs the density of the solution, which links masses and volumes. The laboratory’s concentrated hydrochloric acid, at 37 per cent by mass and with a density of 1.18 grams per millilitre, is a good example. In one litre there are 1180 grams of solution, 437 of acid, 743 of water: the molarity is $437/36.46 \approx 12.0$ M. In a hundred grams of solution there are 37 grams of acid, that is, 1.015 moles, in 63 grams of water: the molality is $1.015/0.063 \approx 16.1$ moles per kilogram. The moles of water in those 63 grams are 3.50: the mole fraction of the acid is $1.015/(1.015 + 3.50) \approx 0.22$. Three very different numbers, 12, 16 and 0.22, describe the same solution. For dilute solutions in water, on the other hand, molarity and molality almost coincide, because a litre of solution contains almost exactly a kilogram of water.

## Solubility curves {#curve}

The solubility of a solid depends on temperature, and the graph that shows it is called a solubility curve. For most salts the solubility grows with temperature, but in very different ways. Potassium nitrate goes from about 32 grams per hundred grams of water at twenty degrees to about 169 at eighty: a steep curve. Sodium chloride goes from 36 to 38: an almost flat curve. Calcium sulfate, the gypsum of the mines of {{pianeta}}, has a maximum at around forty degrees and then decreases, and some salts, such as cerium sulfate, dissolve less when hot than when cold. The curves make it possible to predict what happens on cooling a solution: a solution of potassium nitrate saturated at eighty degrees, cooled to twenty, deposits more than eighty per cent of the dissolved salt. It is the principle of fractional crystallisation, by which many salts are purified.

::: figura libro-solubilita
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[215,""],"sx":5,"sy":0.82,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"]]},{"t":"text","p":[40,26],"s":"solubility (g per 100 g of water)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"temperature (°C)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5,"sy":0.82,"pts":[[0,13.3],[10,21.2],[20,31.6],[30,46],[40,63.9],[60,110.1],[80,168.8],[100,243.6]],"c":"force4","w":2.4},{"t":"circle","p":[80,239.1,3],"c":"force4"},{"t":"circle","p":[130,232.6,3],"c":"force4"},{"t":"circle","p":[180,224.1,3],"c":"force4"},{"t":"circle","p":[230,212.3,3],"c":"force4"},{"t":"circle","p":[280,197.6,3],"c":"force4"},{"t":"circle","p":[380,159.7,3],"c":"force4"},{"t":"circle","p":[480,111.6,3],"c":"force4"},{"t":"circle","p":[580,50.2,3],"c":"force4"},{"t":"text","p":[588,54.2],"s":"KNO₃","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":0.82,"pts":[[0,28],[10,31.2],[20,34.2],[30,37.2],[40,40.1],[50,42.6],[60,45.8],[80,51.3],[90,53.9],[100,56.3]],"c":"force3","w":2.4},{"t":"circle","p":[80,227,3],"c":"force3"},{"t":"circle","p":[130,224.4,3],"c":"force3"},{"t":"circle","p":[180,222,3],"c":"force3"},{"t":"circle","p":[230,219.5,3],"c":"force3"},{"t":"circle","p":[280,217.1,3],"c":"force3"},{"t":"circle","p":[330,215.1,3],"c":"force3"},{"t":"circle","p":[380,212.4,3],"c":"force3"},{"t":"circle","p":[480,207.9,3],"c":"force3"},{"t":"circle","p":[530,205.8,3],"c":"force3"},{"t":"circle","p":[580,203.8,3],"c":"force3"},{"t":"text","p":[588,207.8],"s":"KCl","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":0.82,"pts":[[0,35.7],[20,36],[50,37],[100,39.2]],"c":"force2","w":2.4},{"t":"circle","p":[80,220.7,3],"c":"force2"},{"t":"circle","p":[180,220.5,3],"c":"force2"},{"t":"circle","p":[330,219.7,3],"c":"force2"},{"t":"circle","p":[580,217.9,3],"c":"force2"},{"t":"text","p":[588,231.9],"s":"NaCl","c":"force2","size":12,"a":"start"}]}
---
Solubility curves in water of potassium nitrate, potassium chloride and sodium chloride. The solubility of potassium nitrate grows almost twenty times between $0$ and $100\,^\circ\mathrm{C}$; that of sodium chloride changes little.
:::

## Supersaturated solutions {#soprassature}

By carefully cooling a solution saturated when hot, without shaking it and without specks of dust, one can obtain a solution that contains more solute than the solubility allows: a supersaturated solution. It is an unstable state, similar to supercooled water, because crystals need a nucleus to begin growing. A tiny crystal of the solute, or a knock, is enough for all the excess to crystallise in a few seconds. Reusable heat packs contain a supersaturated solution of sodium acetate: bending a small metal disc in the pack starts the crystallisation, which releases heat and warms the pack to about fifty degrees.

## Gases in liquids {#henry}

Gases too dissolve in liquids, and their solubility follows a simple law, found by William Henry in 1803: at constant temperature, the concentration of a dissolved gas is proportional to its partial pressure above the liquid,

$$c = k_H\,P .$$

For oxygen in water at 25 degrees the constant is about $1.3\cdot10^{-3}$ moles per litre per atmosphere. In the colony’s air, with 0.21 atmospheres of oxygen, water dissolves about $2.7\cdot10^{-4}$ moles per litre of it, that is, about 8.7 milligrams; the measured value is 8.3, a little less because in humid air oxygen has a slightly lower partial pressure. It is the oxygen breathed by the fish in the greenhouse aquariums. Unlike solids, gases dissolve less when hot than when cold: on heating water, the gas comes out in small bubbles even before the water boils. The law also explains fizzy drinks: in the bottle the carbon dioxide sits above the liquid at a few bars, and when the cap is opened the pressure falls, and the excess gas comes out in bubbles.

In the observatory circuit this fact matters. The liquid, loaded in the colony at one bar, contains dissolved nitrogen and oxygen. When it passes through the hottest points of the circuit, near the detectors, part of the gas comes out in bubbles, which collect at the high points and block the circulation. This is why the circuit has bleed valves, and the liquid is degassed before filling.

## What to remember {#ricordare}

Percentages, parts per million, mole fraction and molality describe the same thing from different points of view, and are converted into one another with the molar masses and the density. The solubility of a solid depends on temperature according to its curve, and a solution cooled with care can stay supersaturated. Gases dissolve in proportion to their partial pressure, and less when hot than when cold. Every measure must be accompanied by a precise indication of its type and of the species counted, to avoid errors that can amount to a factor of four or more.

## Questions {#esercizi}

::: esercizio The molality of the glycol [avanzato]
The circuit contains ethylene glycol, $\mathrm{C_2H_6O_2}$, molar mass 62.07 grams per mole, at 55 per cent by mass. Calculate the molality and the mole fraction of the glycol.
>>> soluzione
In a hundred grams: 55 grams of glycol, 0.886 moles, and 45 grams of water, 2.50 moles. Molality $0.886/0.045 \approx 19.7$ moles per kilogram; mole fraction $0.886/(0.886 + 2.50) \approx 0.26$.
:::

::: esercizio Oxygen under pressure [medio]
A greenhouse aquarium is at a pressure of one bar with air enriched to 30 per cent oxygen. How many milligrams of oxygen dissolve in a litre of water at 25 degrees, with a Henry’s constant of $1.3\cdot10^{-3}$ moles per litre per atmosphere?
>>> soluzione
The partial pressure is 0.30 bars, that is, about 0.296 atmospheres: $c = 1.3\cdot10^{-3} \times 0.296 \approx 3.85\cdot10^{-4}$ moles per litre, that is, about 12 milligrams.
:::
