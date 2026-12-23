---
id: m11
titolo: Measuring the water that cannot be seen
sottotitolo: How the titrator at the outpost on {{pianeta}} determines the water contained in a sample with the reaction discovered by Karl Fischer, why a product dried to constant mass can still contain some, and how the measurement corrects the yields declared by the laboratory
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: yields above one hundred per cent; purity and recrystallisation; theoretical, actual and percentage yield; mass balances; orders of magnitude
fonti: K. Fischer, Neues Verfahren zur maßanalytischen Bestimmung des Wassergehaltes von Flüssigkeiten und festen Körpern, Angewandte Chemie 48 (1935) 394-396; E. Scholz, Karl Fischer Titration, Springer, 1984, chapters 1 and 4; ISO 760:1978, Determination of water - Karl Fischer method; Book of the galaxy, chapter “Yield and mass balances”, section “Purity”
---
## What it is for {#scopo}

The outpost on {{pianeta}} has the analytical laboratory that serves the whole colony, and among its instruments there is an automatic titrator for water. It answers a question that recurs in every laboratory report: how much water does a product that seems dry still contain? The answer changes the yields, and changes the dosing of every substance the colony prepares.

Elif Karaca takes the class there after the module on the lighthouse, because the hundred and seventy-four per cent in that register was, at bottom, a missed measurement of water.

## Why the balance is not enough {#bilancia}

Drying to constant mass is the simplest method: one heats the sample and weighs it until two weighings coincide. It works well for surface moisture, and has three limits. Some solids hold water of crystallisation that leaves only at high temperatures, where the substance begins to decompose. Others, when heated, also lose solvents or volatile products, and the loss of mass is not all water. Others again take up moisture from the air while they are being carried to the balance, and constant mass becomes unreachable.

In all three cases the balance says how much the sample has lost, never what it has lost. The titrator, on the other hand, measures water and water alone.

## The principle {#principio}

In 1935 Karl Fischer, a chemist in a German refinery, was looking for a way to measure water in petroleum products, and found a reaction that consumes water quantitatively. In its modern form it involves iodine, sulfur dioxide, an alcohol and a base, and the essential point is the proportion: every mole of water present consumes exactly one mole of iodine.

$$\mathrm{H_2O + I_2 + SO_2 + CH_3OH + 3\,RN \longrightarrow 2\,[RNH]I + [RNH]SO_4CH_3}$$

As long as there is water in the vessel, the iodine added is consumed; when the water runs out, the iodine stays free and the instrument detects it because the solution begins to conduct current between two platinum electrodes. The volume or the charge needed to reach that point measures the water.

## The electrically generated version {#coulometrica}

The outpost’s titrator belongs to the coulometric family: instead of adding a solution of iodine, it generates it on the spot by oxidising the iodide present in the reagent, and counts the electric charge it has used. The sum that links the charge to the water is pure stoichiometry. Every mole of iodine requires two moles of electrons, and a mole of electrons carries 96,485 coulombs; since a mole of water consumes a mole of iodine, one milligram of water, that is, $1/18.015$ of a millimole, corresponds to

$$\frac{2 \times 96{,}485}{18{,}015} \approx 10.71\ \text{coulombs}.$$

The instrument therefore measures water by counting coulombs, and the factor 10.71 is written on its plate. The coulometric version can measure down to tens of micrograms of water, that is, a few parts per million in a sample of a few grams: a hundred times better than any balance in the laboratory.

## An example: the greenhouses’ salt {#sale}

The laboratory has delivered to the greenhouses a batch of potassium nitrate declared anhydrous, with a yield of 94 per cent. The titrator analyses 0.500 grams of the batch and finds 11.2 milligrams of water, that is, 2.24 per cent by mass. The consequence is twofold. The useful salt in the batch is 97.76 per cent, and the yield has to be recalculated: $94 \times 0.9776 \approx 91.9$ per cent. And the dosing in the nutrient solutions has to be corrected by the same fraction, because the greenhouses weigh the salt believing it dry.

Ingrid Solbakken, who uses the same instrument for the hydrogen entering the furnace, adds her own case: the water carried along by the recycle gas slowly poisons the bed of ore, and the titrator is the only way to notice before the conversion falls.

## Precautions {#cautele}

The instrument has its pitfalls, and the laboratory notebook lists them. The sample has to be introduced quickly, because the air of the tunnels is dry yet never free of moisture, and a vessel left open for long absorbs water. Some substances interfere with the reaction: aldehydes and ketones consume its alcohol and give results that are too high, and for them there are special reagents. Samples that dissolve badly need a suitable solvent, and whatever stays undissolved does not give up its water. Finally the instrument has to be checked every week with a standard of known water content, because it is a method of comparison like all the others.

## Why water matters in the balances {#bilanci}

Besides the yields, the measurement of water enters two balances that the colony keeps with care. The first is that of water itself, the most precious substance of {{colonia}}: every kilogram of salt delivered to the greenhouses with three per cent moisture takes thirty grams of water with it, and over a tonne of salts a year that is thirty kilograms leaving the recovery cycle without appearing in any flow.

The second is that of the furnace gases. The water carried along by the recycle gas is added to the water produced by the reaction, and anyone who measured the condensed water without knowing how much of it was already in the gas would overestimate the conversion. In this way, two years ago, Ingrid found a discrepancy of four per cent between the conversion calculated from the water collected and the one measured by the chromatograph: the difference was the moisture of the incoming gas.

Elif draws the lesson for the class from it. A quantity that is not measured sooner or later ends up in a balance as an error, and water is the most elusive of all, because it is everywhere, because the balance confuses it with other losses and because samples exchange it with the air while one waits one’s turn at the instrument.

## Questions {#esercizi}

::: esercizio Charge and water [medio]
An analysis uses 53.6 coulombs. How much water did the sample contain?
>>> soluzione
$53.6/10.71 \approx 5.00$ milligrams.
:::

::: esercizio The corrected yield [medio]
A product declared at a yield of 98 per cent contains, according to the titrator, 3.5 per cent water. What is the yield referred to the dry product?
>>> soluzione
$98 \times 0.965 \approx 94.6$ per cent.
:::

::: esercizio The water hidden in the salts [medio]
A tonne of salts a year contains on average 2.5 per cent water. How much water leaves the recovery cycle in this way in five years?
>>> soluzione
Twenty-five kilograms a year, that is, 125 kilograms in five years.
:::
