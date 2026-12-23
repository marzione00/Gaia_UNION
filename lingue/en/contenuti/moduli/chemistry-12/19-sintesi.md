---
id: m19
titolo: Summary of solutions
sottotitolo: The measures of concentration, the formulas for passing from one to another, preparation and dilution, the solubility of solids and gases, with the links between the modules of {{pianeta}}, from the infirmary to the probe’s brine, and the mistakes that come back most often
tipo: sintesi
livello: base
minuti: 25
luogo: minore:affioramento, minore:cippo
concetti: solutions, solutes and solvents; strong electrolytes, weak electrolytes and non-electrolytes; molarity; preparing a solution; dilution; reactions in solution and stoichiometry; percentages by mass and by volume; parts per million and per billion; mole fraction and molality; solubility and saturated solutions; solubility curves and temperature; solubility of gases and Henry's law
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, chapters 4 and 13; D. C. Harris, Quantitative Chemical Analysis, 9th edition, Freeman, 2015, chapters 1 and 2; Book of the galaxy, chapter “Solutions and concentration”, summary
---
## What it brings together {#riunisce}

The modules of {{pianeta}} have followed solutions from the infirmary of {{colonia}} to the measuring station, from the hydroponic greenhouses to the brine of a drilling probe, from the scaled exchanger of the mine to the giant crystals of gypsum, from the iridium of a crater to the acid drum of a wreck. Gathered here in a small space are the measures, the formulas, the numbers and the most frequent slips, to be read again before the problems.

## The measures of concentration {#misure}

| Measure | Definition | Unit | Where it is used in the modules |
|---|---|---|---|
| molarity | moles of solute per litre of solution | mol/L, M | laboratory, titrations |
| percentage by mass | grams of solute in 100 g of solution | % | concentrated acid, antifreeze |
| percentage mass over volume | grams of solute in 100 mL of solution | % | saline solution |
| percentage by volume | mL of solute in 100 mL of solution | % | alcohol |
| parts per million | mg of solute per kg of solution | ppm, about mg/L | water analysis |
| parts per billion | µg of solute per kg of solution | ppb, about µg/L | lead, iridium |
| molality | moles of solute per kg of solvent | mol/kg | brine, antifreeze |
| mole fraction | moles of a component over total moles | dimensionless | concentrated acid |

## The formulas {#formule}

For a solution with mass fraction $w$, density $\rho$ in grams per millilitre and molar mass of the solute $M$:

$$c = \frac{1000\,\rho\,w}{M} , \qquad b = \frac{1000\,c}{1000\,\rho - cM} .$$

For dilution and mixing the moles are conserved:

$$c_1V_1 = c_2V_2 , \qquad c = \frac{c_1V_1 + c_2V_2}{V_1 + V_2} .$$

For dissolved gases Henry’s law holds, $c = k_H P$. For a strong electrolyte, the molarity of each ion is the molarity of the salt times the number of those ions in the formula.

## Preparing and diluting {#preparare}

To prepare a solution of known molarity one calculates the moles, $n = cV$, and the mass, $m = nM$; one weighs, dissolves in part of the solvent in a volumetric flask and makes up to volume. From a concentrated solution one takes the volume $V_1 = c_2V_2/c_1$, pours it into the water and makes up to volume. Concentrated acids are always poured into the water. Large dilutions are done in steps.

## Solubility {#solubilita}

Solubility is the maximum quantity of solute that dissolves at a given temperature; a solution that reaches it is saturated, one that exceeds it, supersaturated and unstable. For most salts it grows with temperature, with curves that are more or less steep: potassium nitrate a great deal, sodium chloride little, calcium sulfate grows up to about forty degrees and then decreases. Gases dissolve in proportion to their partial pressure, and less when hot than when cold.

::: figura libro-solubilita
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[215,""],"sx":5,"sy":0.82,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"]]},{"t":"text","p":[40,26],"s":"solubility (g per 100 g of water)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"temperature (°C)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5,"sy":0.82,"pts":[[0,13.3],[10,21.2],[20,31.6],[30,46],[40,63.9],[60,110.1],[80,168.8],[100,243.6]],"c":"force4","w":2.4},{"t":"circle","p":[80,239.1,3],"c":"force4"},{"t":"circle","p":[130,232.6,3],"c":"force4"},{"t":"circle","p":[180,224.1,3],"c":"force4"},{"t":"circle","p":[230,212.3,3],"c":"force4"},{"t":"circle","p":[280,197.6,3],"c":"force4"},{"t":"circle","p":[380,159.7,3],"c":"force4"},{"t":"circle","p":[480,111.6,3],"c":"force4"},{"t":"circle","p":[580,50.2,3],"c":"force4"},{"t":"text","p":[588,54.2],"s":"KNO₃","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":0.82,"pts":[[0,28],[10,31.2],[20,34.2],[30,37.2],[40,40.1],[50,42.6],[60,45.8],[80,51.3],[90,53.9],[100,56.3]],"c":"force3","w":2.4},{"t":"circle","p":[80,227,3],"c":"force3"},{"t":"circle","p":[130,224.4,3],"c":"force3"},{"t":"circle","p":[180,222,3],"c":"force3"},{"t":"circle","p":[230,219.5,3],"c":"force3"},{"t":"circle","p":[280,217.1,3],"c":"force3"},{"t":"circle","p":[330,215.1,3],"c":"force3"},{"t":"circle","p":[380,212.4,3],"c":"force3"},{"t":"circle","p":[480,207.9,3],"c":"force3"},{"t":"circle","p":[530,205.8,3],"c":"force3"},{"t":"circle","p":[580,203.8,3],"c":"force3"},{"t":"text","p":[588,207.8],"s":"KCl","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5,"sy":0.82,"pts":[[0,35.7],[20,36],[50,37],[100,39.2]],"c":"force2","w":2.4},{"t":"circle","p":[80,220.7,3],"c":"force2"},{"t":"circle","p":[180,220.5,3],"c":"force2"},{"t":"circle","p":[330,219.7,3],"c":"force2"},{"t":"circle","p":[580,217.9,3],"c":"force2"},{"t":"text","p":[588,231.9],"s":"NaCl","c":"force2","size":12,"a":"start"}]}
---
Solubility curves in water of potassium nitrate, potassium chloride and sodium chloride. The solubility of potassium nitrate grows almost twenty times between $0$ and $100\,^\circ\mathrm{C}$; that of sodium chloride changes little.
:::

## The mistakes that come back {#errori}

| Mistake | Correction |
|---|---|
| dissolving the solute in a litre of solvent to make a 1 M solution | make up to volume in a flask |
| pouring water onto concentrated acid | pour the acid into the water |
| writing “1:10” without explaining it | state the final volume or concentration |
| forgetting that a salt releases several ions | multiply by the number of ions in the formula |
| confusing molarity and molality in concentrated solutions | use the density to convert |
| reading ppm without asking about the basis | declare mass or volume |
| assuming that more always dissolves when it is hot | check the solubility curve |
| adding the volumes of different liquids | make up to volume, or measure the final volume |

## Links {#collegamenti}

The formation of solutions and electrolytes come back in the infirmary, in the greenhouses’ conductivity meter and in the story of Arrhenius; molarity, preparation and dilution in the measuring station, in the greenhouse experiment, in the lighthouse mistake, in the spectrophotometer and in the acid drum; the other measures of concentration in the observatory, in the probe’s brine, in the proof at the outpost and in the iridium of the crater; solubility in the scaled exchanger, in the giant crystals and in the curve of potassium nitrate; Henry’s law in the observatory circuit and in the dialogue about nitrogen in the blood.

## How to reason about solutions {#ragionare}

Many problems are solved with three questions. What is conserved? In dilutions the moles of solute, in mixtures their sum, in reactions the stoichiometric ratios. On what basis is it best to work? A litre of solution for molarity, a hundred grams for percentages, a kilogram of solvent for molality. And is the result plausible? An aqueous solution does not exceed a few tens of moles per litre, drinking water contains hundreds of milligrams of salts per litre, a trace is measured in micrograms. The same three questions hold for the infirmary, for the greenhouses and for a drum of acid found in a wreck.

## Questions {#esercizi}

::: esercizio Three ways of saying the same thing [base]
A solution contains 9.0 grams of sodium chloride, molar mass 58.44, in one litre. Express the concentration in grams per litre, as a percentage mass over volume and in moles per litre.
>>> soluzione
9.0 grams per litre; 0.90 per cent mass over volume; $9.0/58.44 \approx 0.154$ moles per litre.
:::

::: esercizio The right dilution [base]
How are 500 millilitres of 0.20 M solution prepared starting from a 2.0 M solution of the same solute?
>>> soluzione
One takes $0.20 \times 500/2.0 = 50$ millilitres of the 2.0 M solution, pours them into a 500-millilitre flask with a little water and makes up to volume.
:::
