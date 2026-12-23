---
id: m20
titolo: Problems
sottotitolo: Eighteen problems on three levels, from percentage yields to yields above a hundred per cent, from conversion and selectivity to chains of steps, from mass balances with recycle and purge to atom economy and the E factor, with the numbers of the plants of {{colonia}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: theoretical, actual and percentage yield; yields above one hundred per cent; conversion and selectivity; overall yield of multi-step syntheses; linear and convergent syntheses; purity and recrystallisation; mass balances; recycle and purge; atom economy and E factor; orders of magnitude
fonti: original problems written for this planet; atomic masses from IUPAC, Standard atomic weights, 2021 version; typical values of the E factor from R. A. Sheldon, The E factor: fifteen years on, Green Chemistry 9 (2007) 1273-1283; Book of the galaxy, chapter “Yield and mass balances”, exercises
---
## The data {#dati}

Molar masses in grams per mole: water 18.02; molecular oxygen 32.00; molecular hydrogen 2.016; carbon dioxide 44.01; calcium carbonate 100.09; calcium oxide 56.08; calcium hydroxide 74.09; copper sulfate, anhydrous 159.61 and pentahydrate 249.69; ilmenite 151.71. Solubility of potassium nitrate: 13 grams per hundred millilitres of water at zero degrees, 31.6 at twenty degrees. Where nothing else is said, the separation of the products is considered perfect and the plants work in the steady state.

## How to tackle them {#metodo}

For every problem it is best to write first what is being sought: a yield, a flow, a fraction. Yields are always calculated from the limiting reactant and refer to a product of declared purity. The flows of a plant are obtained by choosing a boundary and writing the balance: input equals output, with the accumulation term zero. For inert substances the right boundary is the one that contains the whole circuit, and the only way out is the purge.

## Basic level {#base}

::: esercizio The percentage yield [base]
A preparation has a theoretical yield of 18.5 grams and produces 15.2. What is the percentage yield?
>>> soluzione
$15.2/18.5 = 0.822$, 82.2 per cent.
:::

::: esercizio The wet product [base]
A crude product weighs 12.4 grams against a theoretical yield of 11.0. After drying to constant mass it weighs 10.3 grams. What was the apparent yield, what the true one, and what fraction of the crude product was liquid?
>>> soluzione
Apparent yield 113 per cent, true yield 93.6 per cent; the liquid was 2.1 grams, 17 per cent of the crude product.
:::

::: esercizio Conversion and selectivity [base]
A reactor converts 75 per cent of the limiting reactant, and 88 per cent of what is converted becomes the desired product. What is the yield of the step?
>>> soluzione
$0.75 \times 0.88 = 0.66$, 66 per cent.
:::

::: esercizio The chain of three [base]
Three steps in a row have yields of 92, 85 and 78 per cent. What is the overall yield?
>>> soluzione
$0.92 \times 0.85 \times 0.78 \approx 0.61$, 61 per cent.
:::

::: esercizio The atom economy of lime [base]
Calculate the atom economy of the reaction $\mathrm{CaO + H_2O \rightarrow Ca(OH)_2}$.
>>> soluzione
$74.09/(56.08 + 18.02) = 74.09/74.10 \approx 1.00$: a hundred per cent, because all the atoms end up in the product.
:::

## Intermediate level {#medio}

::: esercizio Lime from limestone [medio]
Eight grams of calcium carbonate, when heated, give 4.12 grams of calcium oxide according to $\mathrm{CaCO_3 \rightarrow CaO + CO_2}$. What is the percentage yield?
>>> soluzione
The carbonate is 0.0799 moles, which would give 4.48 grams of oxide: the yield is 91.9 per cent.
:::

::: esercizio The mother liquor [medio]
Twenty-five grams of potassium nitrate are dissolved in thirty-five millilitres of boiling water and cooled to zero degrees. How much product stays in solution, and what yield is obtained?
>>> soluzione
At zero degrees thirty-five millilitres hold back $0.13 \times 35 = 4.6$ grams; 20.4 grams are recovered, 82 per cent.
:::

::: esercizio The purity that corrects the yield [medio]
A batch declares a yield of 92 per cent, and the titrator finds 3.5 per cent water in the product. What is the yield referred to the dry product?
>>> soluzione
$92 \times 0.965 \approx 88.8$ per cent.
:::

::: esercizio The recycle flows [medio]
A reactor has to produce 300 moles an hour of product, with a conversion per pass of 18 per cent and perfect separation. What are the flow in the reactor and that of the recycle?
>>> soluzione
$G = 300/0.18 \approx 1670$ moles an hour; $R = 1670 - 300 \approx 1370$ moles an hour.
:::

::: esercizio The purge [medio]
With the fresh feed 4.0 moles an hour of inert substance come in, and the purged stream is to contain 12 per cent of it. How much of the stream has to be discharged, and how much useful gas is lost?
>>> soluzione
$4.0/0.12 \approx 33$ moles an hour, of which about 29 are useful gas.
:::

::: esercizio The balance of the separator [medio]
Into a separator go 1000 kilograms an hour of mixture. Out of it come 120 kilograms an hour of product and 35 of solid waste. What is the third stream coming out, and what is it?
>>> soluzione
$1000 - 120 - 35 = 845$ kilograms an hour: it is the recycle, that is, the stream that goes back to the reactor.
:::

::: esercizio The step to improve [medio]
A chain has yields of 55, 95 and 90 per cent. Is it better to bring the first step to 65 or the third to 100? By how much does the overall yield change?
>>> soluzione
At the start it is 0.470. With the first at 65 per cent it becomes 0.556; with the third at 100, 0.523. The weakest step pays better.
:::

::: esercizio The hydrate and the anhydrous salt [medio]
From 2.50 grams of anhydrous copper sulfate, dissolved and recrystallised, 3.45 grams of crystals are obtained. What is the yield, knowing that the crystals are the pentahydrate?
>>> soluzione
The moles at the start are $2.50/159.61 = 0.01566$, which would give 3.91 grams of pentahydrate: the yield is 88 per cent.
:::

## Advanced level {#avanzato}

::: esercizio Linear or convergent [avanzato]
A construction in five steps, all at 75 per cent, can be linear or convergent, with two steps for each of the two branches and a fifth step joining them. What is the yield in the two cases, referred to one branch?
>>> soluzione
Linear: $0.75^5 \approx 0.237$. Convergent: each branch arrives with $0.75^2 = 0.563$, and the joining step gives $0.563 \times 0.75 \approx 0.422$. Almost double.
:::

::: esercizio The E factor of a batch [avanzato]
A preparation produces 1.2 kilograms of product using 2.0 kilograms of reactants, 18 of solvent of which 80 per cent is recovered and 6 of washing water. What is the E factor?
>>> soluzione
The wastes are: reactants not incorporated, $2.0 - 1.2 = 0.8$; solvent lost, $18 \times 0.20 = 3.6$; water, 6.0. In all 10.4 kilograms, that is, an E factor of $10.4/1.2 \approx 8.7$.
:::

::: esercizio The accumulation time [avanzato]
A circuit contains 3000 moles of gas and receives 0.5 moles an hour of inert substance, with the purge closed. After how many hours does the inert substance reach 8 per cent? And if the circuit contained 6000?
>>> soluzione
It takes 240 moles of inert substance, that is, 480 hours, twenty days. With 6000 moles it takes 480 moles and therefore 960 hours, twice as long: a larger circuit hides the accumulation for longer.
:::

::: esercizio The two bases [avanzato]
A reaction uses 0.100 moles of an expensive reactant and 0.500 of a cheap one, in the one-to-one stoichiometric ratio, and produces 0.085 moles of product. What yields can be declared, and which should be written in the report?
>>> soluzione
Referred to the expensive reactant, which is the limiting one, 85 per cent; referred to the other, 17. The report should give 85 per cent, stating the reactant on which it is calculated and the excess used.
:::

::: esercizio The oxygen cycle [avanzato]
The plant produces one tonne of oxygen a month with an overall yield of 30 per cent on the ilmenite loaded. How many tonnes of ore are needed, and how much iron is obtained as a by-product, if the reduction converts 40 per cent of the ilmenite?
>>> soluzione
A tonne of oxygen is 31,250 moles, which require 62,500 moles of water and as many of reacted ilmenite, that is, 9.5 tonnes; with an overall yield of 30 per cent about 31 have to be loaded. The ilmenite really reduced is 40 per cent of 31 tonnes, that is, 12.4, equal to 81,700 moles, which give 81,700 moles of iron, about 4.6 tonnes.
:::
