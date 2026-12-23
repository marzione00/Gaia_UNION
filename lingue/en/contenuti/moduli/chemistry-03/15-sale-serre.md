---
id: m15
titolo: The salt sack of the greenhouses
sottotitolo: Chronicle of three weeks of yellow leaves, of an incomplete label and of a recipe written in grams instead of in moles
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:serre
concetti: hydrates and water of crystallisation; molar mass; conversions between mass, moles and particles; amount of substance; percentage composition
fonti: H. Marschner, Mineral Nutrition of Higher Plants, 3rd edition, ed. P. Marschner, Academic Press, 2012, chapter on magnesium; D. R. Hoagland, D. I. Arnon, The water-culture method for growing plants without soil, California Agricultural Experiment Station, Circular 347, 1950; Book of the galaxy, chapter “The mole and the amount of substance”, paragraph “Hydrates and analysis by heating”
c-ma: 24.305+32.06+4*15.999
c-mh: ma+7*18.015
c-c: 2.0
c-gr: c*ma/1000
c-ceff: gr*1000/mh
c-frac: ma/mh*100
c-gh: c*mh/1000
c-vol: 8000
c-kg: gh*vol/1000
---
## The yellow leaves {#foglie}

The bulletin of {{colonia}} records the episode in three notes, a week apart from one another. In the first, Wanjiru Kamau, who has coordinated the greenhouses since moving from another colony, reports that the oldest leaves of the tomatoes have begun to turn yellow between the veins, which stay green. In the second, the yellowing has spread to the beans and the chard, and the plants are growing more slowly. In the third, Bastien Leclerc announces that he has found the cause: half the intended magnesium was missing from the nutrient solution. The cause of the defect, once a disease and a fault in the pumps had been ruled out, was a wrong molar mass in a recipe.

## The symptom {#sintomo}

Magnesium is the central atom of chlorophyll, the green pigment that absorbs light in photosynthesis. When a plant receives too little of it, it moves it from the old leaves to the young ones, and the old leaves lose the chlorophyll between the veins and turn yellow. The symptom is characteristic and an experienced agronomist recognises it; Wanjiru had suspected it from the first note, but the analyses of the nutrient solution, done every month, gave regular values. The following month the value for magnesium turned out to be halved.

## The recipe {#ricetta}

The nutrient solution of the greenhouses is prepared from a recipe written by the laboratory, which sets for each element a concentration in millimoles per litre, as in the classic formulations for water culture. For magnesium the required concentration is {{c|1}} millimoles per litre. The recipe then translates each concentration into grams of salt to dissolve per litre, because in the greenhouse people work with a balance. For magnesium the recipe called for anhydrous magnesium sulfate, $\mathrm{MgSO_4}$, with molar mass {{ma|2}} grams per mole: {{c|1}} millimoles per litre correspond to

$${{c|1}}\cdot10^{-3}\un{mol/L} \times {{ma|2}}\un{g/mol} \approx {{gr|3}}\un{g/L} .$$

The stores, however, had delivered a sack of magnesium sulfate heptahydrate, $\mathrm{MgSO_4\cdot 7H_2O}$, the form most often found on the market, with the label “magnesium sulfate” and nothing else. The heptahydrate contains seven water molecules per formula unit, and its molar mass is {{mh|2}} grams per mole. By weighing out {{gr|3}} grams of it per litre, as the recipe said, the technicians were dissolving only

$$\frac{{{gr|3}}\un{g/L}}{{{mh|2}}\un{g/mol}} \approx {{ceff|2}}\un{mmol/L}$$

of magnesium, about half of what was intended. In the hydrated salt only {{frac|0}}% of the mass is magnesium sulfate; the rest is water of crystallisation, which does not feed the plants.

## Why the analyses did not notice at once {#analisi}

Bastien also reconstructed why the monthly check had not flagged the problem earlier. The analyses had been done on a sample taken shortly before the new sack arrived, when the solution was still being prepared with the anhydrous salt of the previous stock. The leaves had reacted in two weeks; the next analysis had come after four. The bulletin notes that the frequency of the analyses was adequate for a stable system, and too low to notice a change in the raw materials.

## The corrections {#correzioni}

The immediate correction was simple: with the heptahydrate, {{gh|3}} grams per litre are needed, and for the main tank, of {{vol|0}} litres, about {{kg|1}} kilograms instead of half as much. After a week the new leaves were growing green, and the old ones, already yellowed, were removed.

The greenhouse council then adopted three rules, recorded in the bulletin. The first: every label of a salt must carry the complete formula, including the water of crystallisation. The second: recipes state for each salt the molar mass used in the calculation, so that whoever prepares the solution can notice a difference between the salt in the recipe and the one in the sack. The third: when the supplier or the batch of a salt changes, the solution is analysed within the following week, instead of waiting for the monthly check.

## The complete label {#etichetta}

After the episode the stores adopted a model label that Bastien proposed for all the colony’s reagents. Besides the name, the label carries the complete formula with the water of crystallisation, the corresponding molar mass, the purity declared by the supplier and the batch number. For the magnesium sulfate of the greenhouses the label therefore says $\mathrm{MgSO_4\cdot 7H_2O}$, 246.47 grams per mole, purity 99%, and the code of the sack. Purity enters the calculation too: a salt 99% pure requires, for the same quantity of magnesium, one per cent more mass. It is a detail that matters little for nutrient solutions, and matters a great deal for the laboratory’s reference reagents.

## Bastien’s comment {#commento}

In the final note Bastien observes that the recipe was correct and that the salt was the right one too, because magnesium sulfate is magnesium sulfate in both forms. The problem lay in the step from moles to grams, which depends on the molar mass of the salt actually weighed. A recipe that states concentrations in moles of element is robust, because it stays the same whatever salt is used; a recipe that states only grams of a salt is fragile, because it holds for a single form of that salt. It is a lesson that holds for every hydrate, and the colony uses several: copper sulfate for laboratory experiments, calcium nitrate tetrahydrate in the same nutrient solutions, the gypsum that Bastien’s team found in the plant’s filters.

## Check questions {#controllo}

::: esercizio Calcium nitrate [medio]
The recipe calls for 4.0 millimoles per litre of calcium. How many grams per litre are needed of calcium nitrate tetrahydrate, $\mathrm{Ca(NO_3)_2\cdot 4H_2O}$, with molar mass 236.15 grams per mole? And of the anhydrous salt, with molar mass 164.09?
>>> soluzione
Tetrahydrate: $4.0\cdot10^{-3} \times 236.15 \approx 0.945$ grams per litre. Anhydrous: $4.0\cdot10^{-3} \times 164.09 \approx 0.656$ grams per litre. Swapping the two salts would lead to a shortfall of about 30% or to an excess of about 44%, depending on the direction of the swap.
:::

::: esercizio The opposite error [base]
If the recipe had been written for the heptahydrate and the stores had delivered the anhydrous salt, what would have happened to the plants?
>>> soluzione
By weighing the same mass of anhydrous salt, about twice the intended magnesium would have been dissolved. An excess of magnesium, together with the excess sulfate, raises the salinity of the solution and can hinder the uptake of calcium and potassium: the opposite mistake damages the crops as well.
:::
