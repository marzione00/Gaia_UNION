---
unit: chemistry-15
titolo: Yield and mass balances
sottotitolo: Theoretical and actual yield, multi-step syntheses, balances, atom economy
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §4-5
---

## Before you start {#apertura}

A drug is being synthesised in the station’s laboratory. The stoichiometric calculations promise $40\un{g}$ of product; after the reaction, the filtration, the washing and the drying the balance shows $30$. Where have the other ten grams gone? And how do we design a process that loses as little as possible, and that produces less waste?

These questions concern more than the laboratory. Every gram lost is raw material paid for and left untransformed, every by-product is waste to be disposed of, and in an industrial plant that processes thousands of tonnes a year even one percentage point of yield is worth a great deal, in money and in environmental impact.

The previous chapter showed how to calculate, from the balanced equation and the limiting reactant, the maximum amount of product that a reaction can give. No real reaction reaches that maximum. This chapter measures the distance between calculation and reality by the **yield**, examines its causes, shows how yields combine in multi-step syntheses and how to account for all the matter that enters and leaves a process. Finally it introduces two indicators of sustainable chemistry, the **atom economy** and the **E factor**, which measure how much of the reactants really ends up in the product.

::: obiettivi
- calculate the theoretical yield, the actual yield and the percentage yield of a reaction;
- recognise the causes of product losses and interpret yields above one hundred per cent;
- calculate the overall yield of a multi-step synthesis and compare linear and convergent syntheses;
- write a mass balance for a continuous process, also with recycling;
- calculate the atom economy of a reaction and the E factor of a process.
:::

The chapter uses the stoichiometric calculations and the limiting reactant of the chapter [Stoichiometry and limiting reactant](unit:chemistry-14). The energy exchanged in reactions, which enters the balances alongside matter, will be the topic of the chapter [Thermochemistry and calorimetry](unit:chemistry-16).

## Theoretical, actual and percentage yield {#resa}

The **theoretical yield** is the amount of product predicted by stoichiometry, calculated from the limiting reactant as if the reaction were complete and without losses. The **actual yield** is the amount of product really obtained, weighed at the end of the procedure. The **percentage yield** is their ratio:

::: definizione Percentage yield
$$\text{yield}=\frac{m_\text{actual}}{m_\text{theoretical}}\times100\%.$$
The ratio can be calculated with masses or with chemical amounts, provided that they refer to the same product.
:::

In the station’s laboratory the yield of the drug is $30/40=75\%$. For an organic synthesis in the laboratory yields between $60$ and $90\%$ are considered good; in industry, where every percentage point is worth tonnes of raw material, the highest possible yields are sought.

::: esempio The synthesis of aspirin
Acetylsalicylic acid, aspirin, $\mathrm{C_9H_8O_4}$, $M=180.16\un{g/mol}$, is prepared by reacting salicylic acid, $\mathrm{C_7H_6O_3}$, $M=138.12\un{g/mol}$, with acetic anhydride, $\mathrm{C_4H_6O_3}$, $M=102.09\un{g/mol}$, density $1.082\un{g/mL}$:
$$\mathrm{C_7H_6O_3}+\mathrm{C_4H_6O_3}\longrightarrow\mathrm{C_9H_8O_4}+\mathrm{CH_3COOH}.$$
We use $5.00\un{g}$ of salicylic acid and $7.0\un{mL}$ of acetic anhydride, and obtain $5.20\un{g}$ of purified aspirin. Calculate the percentage yield.

The salicylic acid is $5.00/138.12=0.0362\un{mol}$; the anhydride, $7.0\times1.082=7.57\un{g}$, is $0.0742\un{mol}$. The coefficients are equal, and the limiting reactant is the salicylic acid: the theoretical yield is $0.0362\un{mol}$ of aspirin, that is, $6.52\un{g}$. The percentage yield is $5.20/6.52\simeq80\%$. The excess of acetic anhydride, which is cheap and easy to remove at the end with water, serves to ensure that all the salicylic acid reacts.
:::

A calculation that is useful in practice is the inverse one: how much reactant is needed to obtain a given amount of product, knowing the yield that the procedure usually reaches. To have $100\un{g}$ of aspirin with a yield of $80\%$ we must aim at a theoretical yield of $100/0.80=125\un{g}$, and hence start from $125/180.16\times138.12\simeq95.8\un{g}$ of salicylic acid.

## Where the product is lost {#perdite}

The causes for which the actual yield is smaller than the theoretical one fall into three families.

- **The reaction is incomplete.** Many reactions stop before the limiting reactant has run out, because they reach an equilibrium, as we shall see in the chapter [Chemical equilibrium](unit:chemistry-19), or else they are so slow that it is not worth waiting for them to finish.
- **Side reactions.** The same reactants can also give other, unwanted products, which consume part of the limiting reactant. In the combustion of a hydrocarbon with little oxygen, part of the carbon becomes carbon monoxide instead of carbon dioxide.
- **Losses in separation and purification.** Part of the product stays dissolved in the washing water or in the solvent from which it was crystallised, sticks to the walls of the vessels and to the filters, is lost when it is transferred. Purification by recrystallisation, indispensable to obtain a pure product, always sacrifices a fraction of the product, the one that stays dissolved in the cold solvent.

::: figura perdite
{"w":660,"h":266,"items":[{"t":"text","p":[330,22],"s":"mass of product (g)","c":"ax","size":12},{"t":"text","p":[220,52],"s":"theoretical yield","c":"ax","size":12,"a":"end"},{"t":"rect","p":[230,39,360,22],"c":"force2","r":1},{"t":"text","p":[596,55],"s":"40.0","c":"ax","size":11,"a":"start"},{"t":"text","p":[220,86],"s":"incomplete reaction","c":"ax","size":12,"a":"end"},{"t":"rect","p":[558.5,73,31.5,22],"c":"force4","r":1},{"t":"text","p":[596,89],"s":"−3.5","c":"force4","size":11,"a":"start"},{"t":"text","p":[220,120],"s":"side reactions","c":"ax","size":12,"a":"end"},{"t":"rect","p":[536,107,22.5,22],"c":"force4","r":1},{"t":"text","p":[564.5,123],"s":"−2.5","c":"force4","size":11,"a":"start"},{"t":"text","p":[220,154],"s":"losses in filtration","c":"ax","size":12,"a":"end"},{"t":"rect","p":[522.5,141,13.5,22],"c":"force4","r":1},{"t":"text","p":[542,157],"s":"−1.5","c":"force4","size":11,"a":"start"},{"t":"text","p":[220,188],"s":"recrystallisation","c":"ax","size":12,"a":"end"},{"t":"rect","p":[500,175,22.5,22],"c":"force4","r":1},{"t":"text","p":[528.5,191],"s":"−2.5","c":"force4","size":11,"a":"start"},{"t":"text","p":[220,222],"s":"actual yield","c":"ax","size":12,"a":"end"},{"t":"rect","p":[230,209,270,22],"c":"force2","r":1},{"t":"text","p":[506,225],"s":"30.0","c":"ax","size":11,"a":"start"},{"t":"text","p":[330,252],"s":"illustrative example: percentage yield 30/40 = 75%","c":"muted","size":11}]}
---
An example of how the theoretical yield is reduced to the actual yield. The values of the single losses are illustrative; in a real synthesis they are estimated by analysing the mother liquors, the by-products and the residues of every operation.
:::

Part of the product lost in purification can be recovered. The **mother liquors**, the solution left after filtering off the crystals, still contain dissolved product: concentrating them by evaporation and cooling them again gives a second crop of crystals, usually less pure than the first, which is purified separately or added to the crude product of the next synthesis. In industry the mother liquors are often recycled in the process, and the product they contain is not lost.

A yield above one hundred per cent is always the sign of a mistake. Usually the product is not yet dry, and the balance weighs the solvent too, or else it contains impurities, such as unreacted reactants or by-products. This is why the yield is calculated on the product purified and dried to constant mass, and its purity is checked, for example by measuring its melting temperature: an impure solid melts at a lower temperature and over a wider range than the pure compound.

## Conversion, selectivity and yield {#selettivita}

In industrial processes the yield is often broken down into two factors. The **conversion**, introduced in the previous chapter, is the fraction of the limiting reactant that has reacted; the **selectivity** is the fraction of the converted reactant that has become the desired product, instead of by-products. The yield is their product:

$$\text{yield}=\text{conversion}\times\text{selectivity}.$$

A reaction that converts $90\%$ of the reactant with a selectivity of $85\%$ gives a yield of $76.5\%$. The two quantities answer different problems. A low conversion is corrected by recycling, as we shall see further on; a low selectivity means that part of the reactant is lost for ever, transformed into by-products, and it is corrected only by changing the conditions or the catalyst.

Ethylene oxide, a raw material for antifreeze, detergents and plastics, is produced by reacting ethylene and oxygen on a silver catalyst. The desired reaction competes with the complete combustion of ethylene to carbon dioxide and water, much more favoured from the point of view of energy. Modern catalysts, with small additions of other elements, reach selectivities between $85$ and $90\%$; every percentage point of selectivity gained, in plants that produce millions of tonnes a year, is worth tens of thousands of tonnes of ethylene saved and of carbon dioxide left unemitted.

## Purity {#purezza}

Stoichiometric calculations assume pure substances. Commercial reagents have declared purities: a product “for analysis” usually exceeds $99\%$, a technical product can contain a few per cent of impurities. When a reactant is impure, the useful amount is only that of the pure substance, as we saw in the previous chapter for limestone.

The yield too must refer to the pure product. If the aspirin of the example, $5.20\un{g}$, contained $5\%$ by mass of impurities, the mass of real aspirin would be $4.94\un{g}$, and the yield would fall from $80$ to $76\%$. This is why purity is checked with independent methods: the melting temperature, chromatography, which separates and reveals impurities even in traces, spectroscopy, which recognises the structure of the molecules. In the pharmaceutical industry the impurities allowed in an active ingredient are fixed by the pharmacopoeias, often at levels of tenths or hundredths of a percentage point, and purity counts as much as yield.

## Multi-step syntheses {#passaggi}

Drugs, dyes and advanced materials are rarely obtained with a single reaction. More often one starts from simple substances and builds the desired molecule through a sequence of steps, each with its own yield. Since the product of each step is the reactant of the next, the yields multiply: the **overall yield** is the product of the yields of the single steps.

$$\text{overall yield}=r_1\times r_2\times\cdots\times r_n.$$

Three steps with yields of $90$, $85$ and $80\%$ give an overall yield of $61\%$. Ten steps at $90\%$ each give $35\%$; twenty steps at $80\%$ a little more than $1\%$. The syntheses of the most complex natural molecules, with dozens of steps, start from hundreds of grams of materials to obtain a few milligrams of final product.

::: esempio How much starting material
A synthesis of ten steps has yields of $85\%$ each. Assuming, for simplicity, that every intermediate has the same molar mass as the starting material and the product, how much raw material is needed to obtain one gram of final product?

The overall yield is $0.85^{10}\simeq0.197$: for one gram of product we need about $5.1\un{g}$ of starting material, plus all the reactants, solvents and purification materials of ten steps. In reality the molar masses of the intermediates grow along the synthesis, because the molecule acquires more groups, and the mass ratio must be calculated by going through the moles.
:::

::: figura passaggi
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":44,"sy":2,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]]},{"t":"text","p":[40,30],"s":"overall yield (%)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"number of steps","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,95],[2,90.25],[3,85.7375],[4,81.450625],[5,77.3780937],[6,73.5091891],[7,69.8337296],[8,66.3420431],[9,63.024941],[10,59.8736939]],"c":"force3","w":2.4},{"t":"circle","p":[124,60,3],"c":"force3"},{"t":"circle","p":[168,69.5,3],"c":"force3"},{"t":"circle","p":[212,78.5,3],"c":"force3"},{"t":"circle","p":[256,87.1,3],"c":"force3"},{"t":"circle","p":[300,95.2,3],"c":"force3"},{"t":"circle","p":[344,103,3],"c":"force3"},{"t":"circle","p":[388,110.3,3],"c":"force3"},{"t":"circle","p":[432,117.3,3],"c":"force3"},{"t":"circle","p":[476,124,3],"c":"force3"},{"t":"circle","p":[520,130.3,3],"c":"force3"},{"t":"text","p":[528,134.3],"s":"95% per step","c":"force3","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,90],[2,81],[3,72.9],[4,65.61],[5,59.049],[6,53.1441],[7,47.82969],[8,43.046721],[9,38.7420489],[10,34.867844]],"c":"force2","w":2.4},{"t":"circle","p":[124,70,3],"c":"force2"},{"t":"circle","p":[168,88,3],"c":"force2"},{"t":"circle","p":[212,104.2,3],"c":"force2"},{"t":"circle","p":[256,118.8,3],"c":"force2"},{"t":"circle","p":[300,131.9,3],"c":"force2"},{"t":"circle","p":[344,143.7,3],"c":"force2"},{"t":"circle","p":[388,154.3,3],"c":"force2"},{"t":"circle","p":[432,163.9,3],"c":"force2"},{"t":"circle","p":[476,172.5,3],"c":"force2"},{"t":"circle","p":[520,180.3,3],"c":"force2"},{"t":"text","p":[528,184.3],"s":"90% per step","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,80],[2,64],[3,51.2],[4,40.96],[5,32.768],[6,26.2144],[7,20.97152],[8,16.777216],[9,13.4217728],[10,10.7374182]],"c":"force","w":2.4},{"t":"circle","p":[124,90,3],"c":"force"},{"t":"circle","p":[168,122,3],"c":"force"},{"t":"circle","p":[212,147.6,3],"c":"force"},{"t":"circle","p":[256,168.1,3],"c":"force"},{"t":"circle","p":[300,184.5,3],"c":"force"},{"t":"circle","p":[344,197.6,3],"c":"force"},{"t":"circle","p":[388,208.1,3],"c":"force"},{"t":"circle","p":[432,216.4,3],"c":"force"},{"t":"circle","p":[476,223.2,3],"c":"force"},{"t":"circle","p":[520,228.5,3],"c":"force"},{"t":"text","p":[528,224.5],"s":"80% per step","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,70],[2,49],[3,34.3],[4,24.01],[5,16.807],[6,11.7649],[7,8.23543],[8,5.764801],[9,4.0353607],[10,2.8247525]],"c":"force4","w":2.4},{"t":"circle","p":[124,110,3],"c":"force4"},{"t":"circle","p":[168,152,3],"c":"force4"},{"t":"circle","p":[212,181.4,3],"c":"force4"},{"t":"circle","p":[256,202,3],"c":"force4"},{"t":"circle","p":[300,216.4,3],"c":"force4"},{"t":"circle","p":[344,226.5,3],"c":"force4"},{"t":"circle","p":[388,233.5,3],"c":"force4"},{"t":"circle","p":[432,238.5,3],"c":"force4"},{"t":"circle","p":[476,241.9,3],"c":"force4"},{"t":"circle","p":[520,244.4,3],"c":"force4"},{"t":"text","p":[252,222],"s":"70% per step","c":"force4","size":11,"a":"end"}]}
---
Overall yield as a function of the number of steps, for constant yields of the single steps. Even high yields, when multiplied many times, lead to a low overall yield.
:::

To limit the damage **convergent syntheses** are designed. Instead of building the molecule one piece at a time in a long chain, two or more fragments are prepared separately, each in a few steps, and are joined at the end. The overall yield is determined by the longest branch, regardless of the total number of steps.

::: figura convergente
{"w":660,"h":258,"items":[{"t":"circle","p":[60,60,14],"c":"body"},{"t":"text","p":[60,64.5],"s":"A","c":"ax","size":11},{"t":"circle","p":[126,60,14],"c":"body"},{"t":"text","p":[126,64.5],"s":"B","c":"ax","size":11},{"t":"arrow","p":[74,60,110,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[192,60,14],"c":"body"},{"t":"text","p":[192,64.5],"s":"C","c":"ax","size":11},{"t":"arrow","p":[140,60,176,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[258,60,14],"c":"body"},{"t":"text","p":[258,64.5],"s":"D","c":"ax","size":11},{"t":"arrow","p":[206,60,242,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[324,60,14],"c":"body"},{"t":"text","p":[324,64.5],"s":"E","c":"ax","size":11},{"t":"arrow","p":[272,60,308,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[390,60,14],"c":"body"},{"t":"text","p":[390,64.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[338,60,374,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[456,60,14],"c":"body"},{"t":"text","p":[456,64.5],"s":"G","c":"ax","size":11},{"t":"arrow","p":[404,60,440,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[522,60,14],"c":"body"},{"t":"text","p":[522,64.5],"s":"H","c":"ax","size":11},{"t":"arrow","p":[470,60,506,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[588,60,14],"c":"body"},{"t":"text","p":[588,64.5],"s":"P","c":"force3","size":12},{"t":"arrow","p":[536,60,572,60],"c":"force2","w":2,"head":7},{"t":"text","p":[330,100],"s":"linear synthesis: 8 steps, yield 0.8⁸ ≈ 17%","c":"muted","size":11},{"t":"circle","p":[60,150,14],"c":"body"},{"t":"text","p":[60,154.5],"s":"A","c":"ax","size":11},{"t":"circle","p":[126,150,14],"c":"body"},{"t":"text","p":[126,154.5],"s":"B","c":"ax","size":11},{"t":"arrow","p":[74,150,110,150],"c":"force2","w":2,"head":7},{"t":"circle","p":[192,150,14],"c":"body"},{"t":"text","p":[192,154.5],"s":"C","c":"ax","size":11},{"t":"arrow","p":[140,150,176,150],"c":"force2","w":2,"head":7},{"t":"circle","p":[258,150,14],"c":"body"},{"t":"text","p":[258,154.5],"s":"D","c":"ax","size":11},{"t":"arrow","p":[206,150,242,150],"c":"force2","w":2,"head":7},{"t":"circle","p":[60,230,14],"c":"body"},{"t":"text","p":[60,234.5],"s":"E","c":"ax","size":11},{"t":"circle","p":[126,230,14],"c":"body"},{"t":"text","p":[126,234.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[74,230,110,230],"c":"force2","w":2,"head":7},{"t":"circle","p":[192,230,14],"c":"body"},{"t":"text","p":[192,234.5],"s":"G","c":"ax","size":11},{"t":"arrow","p":[140,230,176,230],"c":"force2","w":2,"head":7},{"t":"circle","p":[258,230,14],"c":"body"},{"t":"text","p":[258,234.5],"s":"H","c":"ax","size":11},{"t":"arrow","p":[206,230,242,230],"c":"force2","w":2,"head":7},{"t":"arrow","p":[274,154,342,184],"c":"force2","w":2,"head":7},{"t":"arrow","p":[274,226,342,196],"c":"force2","w":2,"head":7},{"t":"circle","p":[358,190,14],"c":"body"},{"t":"text","p":[358,194.5],"s":"I","c":"ax","size":11},{"t":"arrow","p":[374,190,410,190],"c":"force2","w":2,"head":7},{"t":"circle","p":[426,190,14],"c":"body"},{"t":"text","p":[426,194.5],"s":"P","c":"force3","size":12},{"t":"text","p":[560,186],"s":"convergent synthesis:","c":"muted","size":11},{"t":"text","p":[560,202],"s":"longest branch of 5 steps","c":"muted","size":11},{"t":"text","p":[560,218],"s":"yield 0.8⁵ ≈ 33%","c":"muted","size":11}]}
---
A linear synthesis in eight steps and a convergent synthesis with the same number of transformations, organised in two branches of three steps, one joining step and one final step. With yields of $80\%$ per step, the second gives about twice as much product, because the product goes through at most five steps.
:::

::: approfondimento Why convergence pays
Suppose that each step has yield $r$. In a linear synthesis of $n$ steps the overall yield is $r^n$. In a convergent synthesis each molecule of final product contains a fragment from each branch, and the final amount is limited by the branch with less product, that is, by the longest one; if the branches are balanced and the longest path, from the starting material to the product, has $m$ steps, the yield referred to that branch is $r^m$, with $m$ smaller than $n$. With eight transformations at $80\%$, the linear synthesis gives $0.8^8\simeq17\%$; the convergent one of the figure, with a maximum path of five steps, $0.8^5\simeq33\%$. The advantage grows with the length of the synthesis: with thirty steps organised so that the longest path has ten, we go from $0.8^{30}$, about one thousandth, to $0.8^{10}$, about one tenth.
:::

## Mass balances {#bilanci}

In the chemical industry reactions often take place in continuous plants, in which reactants enter and products leave without interruption. To design and control them we write **mass balances**, which apply the conservation of mass to a part of the plant, delimited by an imaginary boundary. For each substance, in an interval of time,

$$\text{in}+\text{production}=\text{out}+\text{consumption}+\text{accumulation}.$$

In a plant that works in a **steady state**, with flow rates and compositions constant in time, the accumulation is zero. For chemical elements, which reactions neither create nor destroy, production and consumption are zero, and the balance reduces to input equals output: this is the simplest and safest way of setting up the calculations.

::: metodo Setting up a mass balance
1. Draw a diagram of the process, with a box for each piece of equipment and an arrow for each stream entering and leaving.
2. Choose a convenient basis of calculation: one mole of fuel, a hundred kilograms of feed, one hour of operation.
3. Write on the arrows all the known quantities and mark the unknown ones with a symbol.
4. Write a balance for each element, or for each component that takes no part in the reactions, and one for the total mass; check that there are as many independent equations as unknowns.
5. Solve and check that the total mass leaving is equal to that entering.
:::

::: esempio The methane boiler
A boiler burns methane with $20\%$ excess air with respect to the stoichiometric amount. Treating air as a mixture of $20.95\%$ oxygen and $79.05\%$ nitrogen in moles, and combustion as complete, calculate the composition of the flue gases for each mole of methane.

The reaction is $\mathrm{CH_4}+2\,\mathrm O_2\to\mathrm{CO_2}+2\,\mathrm{H_2O}$. The stoichiometric oxygen is $2.00\un{mol}$; with an excess of $20\%$ we feed $2.40\un{mol}$ of it, accompanied by $2.40\times79.05/20.95\simeq9.06\un{mol}$ of nitrogen. The carbon balance gives $1.00\un{mol}$ of carbon dioxide, the hydrogen balance $2.00\un{mol}$ of water; the oxygen not consumed is $0.40\un{mol}$, the nitrogen passes unchanged. The flue gases contain $12.46\un{mol}$ of gas; excluding water, which condenses before the analysis, carbon dioxide is $9.6\%$ and oxygen $3.8\%$.
:::

::: esempio The dryer
A wet product contains $25\%$ by mass of water and is dried down to $2\%$. Calculate the mass of water to be evaporated for each kilogram of wet product.

The dry solid passes unchanged through the dryer: $0.75\un{kg}$ for each kilogram entering. At the outlet it makes up $98\%$ of the product, which therefore weighs $0.75/0.98\simeq0.765\un{kg}$. The water evaporated is the difference, $1-0.765\simeq0.235\un{kg}$. The balance on a component that does not change, here the dry solid, is the key to many calculations of this type.
:::

::: esempio The carbon balance of a car
A petrol car uses $5.0$ litres every hundred kilometres. Treating petrol as octane, which produces $2.17\un{kg}$ of carbon dioxide per litre, as calculated in the previous chapter, estimate the carbon dioxide emitted per kilometre.

All the carbon that enters the engine with the fuel leaves with the exhaust gases, almost all of it as carbon dioxide. In a hundred kilometres the engine emits $5.0\times2.17\simeq10.8\un{kg}$ of carbon dioxide, that is, about $108\un{g}$ per kilometre. This is the same order of magnitude as the values declared for small cars: a carbon balance makes it possible to pass from consumption to emissions without measuring them.
:::

::: figura bilancio
{"w":680,"h":198,"items":[{"t":"rect","p":[250,30,160,110],"c":"body","r":8},{"t":"poly","pts":[[250,30],[410,30],[410,140],[250,140]],"close":true,"c":"force2","w":2},{"t":"text","p":[330,82],"s":"boiler","c":"ax","size":14},{"t":"text","p":[330,102],"s":"CH₄ + 2 O₂ → CO₂ + 2 H₂O","c":"muted","size":10},{"t":"arrow","p":[110,55,246,55],"c":"force","w":2.4,"head":9},{"t":"text","p":[100,59],"s":"CH₄  1.00 mol","c":"ax","size":12,"a":"end"},{"t":"arrow","p":[110,115,246,115],"c":"force","w":2.4,"head":9},{"t":"text","p":[100,105],"s":"air:","c":"ax","size":12,"a":"end"},{"t":"text","p":[100,121],"s":"O₂  2.40 mol","c":"ax","size":12,"a":"end"},{"t":"text","p":[100,137],"s":"N₂  9.06 mol","c":"ax","size":12,"a":"end"},{"t":"arrow","p":[414,85,540,85],"c":"force4","w":2.4,"head":9},{"t":"text","p":[552,55],"s":"flue gases:","c":"ax","size":12,"a":"start"},{"t":"text","p":[552,71],"s":"CO₂  1.00 mol","c":"ax","size":12,"a":"start"},{"t":"text","p":[552,87],"s":"H₂O  2.00 mol","c":"ax","size":12,"a":"start"},{"t":"text","p":[552,103],"s":"O₂  0.40 mol","c":"ax","size":12,"a":"start"},{"t":"text","p":[552,119],"s":"N₂  9.06 mol","c":"ax","size":12,"a":"start"},{"t":"text","p":[330,182],"s":"carbon, hydrogen, oxygen and nitrogen enter and leave in equal amounts","c":"muted","size":11}]}
---
The mass balance of a methane boiler, for each mole of fuel, with $20\%$ excess air. Analysing the oxygen in the flue gases allows technicians to adjust the excess air.
:::

The balance works in reverse too. By measuring the percentage of oxygen in the flue gases, technicians derive the excess air with which the boiler is working: too little air leaves unburned fuel and carbon monoxide, too much air cools the flame and carries heat away with the flue gases.

## Recycling {#riciclo}

When a reaction converts only part of the reactants at each passage, like the synthesis of ammonia mentioned in the previous chapter, it is worth separating the product and sending the untransformed reactants back to the inlet of the reactor. The balance of the overall system, which includes reactor, separator and recycle, is simple: in a steady state, with perfect separation, everything that enters as fresh feed leaves as product. The balance of the reactor alone shows instead how much material goes through it.

::: figura riciclo
{"w":640,"h":186,"items":[{"t":"rect","p":[170,30,110,56],"c":"body","r":6},{"t":"poly","pts":[[170,30],[280,30],[280,86],[170,86]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[225,56],"s":"reactor","c":"ax","size":12},{"t":"text","p":[225,72],"s":"15% per passage","c":"muted","size":10},{"t":"rect","p":[360,30,110,56],"c":"body","r":6},{"t":"poly","pts":[[360,30],[470,30],[470,86],[360,86]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[415,63],"s":"separator","c":"ax","size":12},{"t":"arrow","p":[40,58,166,58],"c":"force","w":2.4,"head":9},{"t":"text","p":[48,48],"s":"fresh feed","c":"ax","size":11,"a":"start"},{"t":"text","p":[48,76],"s":"100 mol","c":"muted","size":11,"a":"start"},{"t":"arrow","p":[284,58,356,58],"c":"force2","w":2.4,"head":9},{"t":"text","p":[320,48],"s":"667 mol","c":"muted","size":10},{"t":"arrow","p":[474,58,600,58],"c":"force3","w":2.4,"head":9},{"t":"text","p":[536,48],"s":"product","c":"force3","size":11},{"t":"text","p":[536,76],"s":"100 mol","c":"muted","size":11},{"t":"poly","pts":[[415,90],[415,150],[225,150],[225,94]],"c":"force4","w":2.2},{"t":"arrow","p":[225,120,225,90],"c":"force4","w":2.2,"head":8},{"t":"text","p":[320,170],"s":"recycle of the untransformed reactants: 567 mol","c":"force4","size":11}]}
---
A reactor with recycling. With a conversion of $15\%$ per passage, to transform $100$ moles of fresh feed about $667$ moles must go through the reactor, $567$ of which come back with the recycle.
:::

If at each passage a fraction $X$ of the stream entering the reactor reacts, and the product formed must equal the fresh feed $F$, the flow rate in the reactor is $F/X$ and that of the recycle $F(1-X)/X$. With $X=0.15$ the recycle is more than five times the fresh feed: compressors, pumps and heat exchangers must be sized for this flow rate, and the cost of the energy needed to make it circulate enters the economic account of the process. In practice a small part of the recycle must also be purged, to prevent the build-up of the impurities and inert gases that entered with the feed.

## From the laboratory to the plant {#scala}

A synthesis that works well in a hundred-millilitre flask does not necessarily work in the same way in a ten-thousand-litre reactor. The volume grows with the cube of the dimensions, the surface of the walls only with the square: a reaction that releases heat, easy to cool in the laboratory, can overheat in a large reactor, favouring side reactions and lowering the selectivity, or become dangerous. Mixing, instantaneous in a small flask, requires in a large reactor powerful stirrers and appreciable times, during which the concentrations are not uniform.

The change of scale is made by degrees, with pilot plants of intermediate size, in which yields, selectivity and balances of mass and energy are measured under real conditions. Many processes, born as batch procedures, in which the reactor is loaded, left to react and emptied, become in the end continuous processes, easier to control and more efficient, in which the steady-state balances described in this chapter become the everyday tool of the technicians.

## Atom economy {#economia}

The percentage yield measures how much product is obtained with respect to the maximum predicted by the chosen reaction. It says nothing, however, about how much of the atoms of the reactants ends up in the desired product and how much in the by-products, which become waste. A reaction with a yield of one hundred per cent can produce more waste than product.

In 1991 the American chemist Barry Trost proposed measuring this aspect by the **atom economy**:

::: definizione Atom economy
$$\text{atom economy}=\frac{M(\text{desired product})}{\sum M(\text{reactants})}\times100\%,$$
where the molar masses are multiplied by the coefficients of the balanced equation.
:::

Addition reactions, in which all the atoms of the reactants are found in the product, have an atom economy of one hundred per cent: the hydrogenation of ethylene, $\mathrm{C_2H_4}+\mathrm H_2\to\mathrm{C_2H_6}$, and the synthesis of ammonia are examples. In the synthesis of aspirin acetic acid forms too, and the atom economy falls to $180.16/(138.12+102.09)\simeq75\%$: a quarter of the mass of the reactants becomes a by-product, even with a perfect yield.

A historical example shows how much atom economy counts even in the most successful processes. Sodium carbonate, the soda for glass and detergents, has been produced for more than a century and a half by the process developed by Ernest Solvay, which starts from salt and limestone. The process is a masterpiece of internal recycling, in which the ammonia used as an intermediary is recovered almost completely; its overall balance, however, is $\mathrm{CaCO_3}+2\,\mathrm{NaCl}\to\mathrm{Na_2CO_3}+\mathrm{CaCl_2}$, with an atom economy of $105.99/(100.09+2\times58.44)\simeq49\%$. For each tonne of soda about one tonne of calcium chloride forms, which finds uses only in part, for example as antifreeze salt for roads.

::: figura economia
{"w":660,"h":224,"items":[{"t":"text","p":[380,22],"s":"atom economy (%)","c":"ax","size":12},{"t":"text","p":[240,54],"s":"hydrogenation of ethylene","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,41,340,22],"c":"force3","r":1},{"t":"text","p":[596,57],"s":"100","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,90],"s":"synthesis of ammonia","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,77,340,22],"c":"force3","r":1},{"t":"text","p":[596,93],"s":"100","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,126],"s":"ibuprofen, BHC process","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,113,261.8,22],"c":"force3","r":1},{"t":"text","p":[517.8,129],"s":"77","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,162],"s":"aspirin","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,149,255,22],"c":"force3","r":1},{"t":"text","p":[511,165],"s":"75","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,198],"s":"ibuprofen, Boots process","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,185,136,22],"c":"force4","r":1},{"t":"text","p":[392,201],"s":"40","c":"ax","size":11,"a":"start"}]}
---
Atom economy of some reactions and processes. Addition reactions use all the atoms of the reactants; processes that produce by-products waste a part of them, which must be recovered or disposed of.
:::

A complementary indicator, proposed in 1992 by the Dutch chemist Roger Sheldon, is the **E factor**, the ratio between the mass of the waste and the mass of the product. It takes account of everything the process consumes: excess reactants, by-products, solvents, salts formed in neutralisations, losses in purification. According to Sheldon’s estimates the E factor is below $0.1$ in oil refining, between $1$ and $5$ in bulk chemicals, between $5$ and $50$ in fine chemicals, and between $25$ and more than $100$ in the pharmaceutical industry, where the molecules are complex, the steps many and the solvents abundant.

::: quotidiano The ibuprofen tablet
Ibuprofen, one of the most widely used anti-inflammatory drugs in the world, was produced for years with a process in six steps, developed in the 1960s by the British company Boots, with an atom economy of about $40\%$: for each kilogram of drug more than one kilogram of by-products formed. In the early 1990s a process in only three steps entered production, which uses reusable catalysts and has an atom economy of about $77\%$, almost $100\%$ if the acetic acid that forms as the only by-product is recovered. The new process, which produces a significant part of the world’s ibuprofen, received in 1997 one of the United States awards for sustainable chemistry. The same molecule, the same tablet; very different waste.
:::

::: storia The twelve principles of sustainable chemistry
In the 1990s, as the costs and risks of the disposal of chemical waste were growing, Paul Anastas, a chemist at the United States environmental protection agency, and John Warner, an industrial chemist, gathered into twelve principles the ideas of so-called green chemistry. The book in which they published them, in 1998, opens with a simple principle: preventing waste is better than having to treat it once it has been produced. The other principles ask, among other things, to maximise atom economy, to prefer catalytic reactions to those that consume reagents in stoichiometric amounts, to reduce solvents, to work at temperatures and pressures close to ambient ones and to design products that degrade without leaving dangerous residues. The calculations of this chapter, yield, atom economy and E factor, are the tools with which we check whether a process respects those principles.
:::

## Common mistakes {#errori}

::: errore The yield from the excess reactant
The theoretical yield is calculated from the limiting reactant. Calculating it from the excess reactant gives too high a theoretical yield, and too low a percentage yield.
:::

::: errore Yields above one hundred per cent
A yield above one hundred per cent indicates a mistake: the product is wet or impure, or else the limiting reactant was chosen wrongly. It is never a result to be reported as it stands.
:::

::: errore Adding the yields of the steps
The yields of a multi-step synthesis multiply. Three steps at $90\%$ give $73\%$ overall, well below the single-step $90\%$.
:::

::: errore High yield, clean process
Yield and atom economy measure different things. A reaction with a yield of one hundred per cent can transform half the mass of the reactants into by-products; to judge a process we need both, together with the E factor.
:::

::: errore Balances on substances that react
In systems in which reactions take place, the balance input equals output holds for the elements and for the total mass; the single substances can instead be produced or consumed. For substances the terms of production and consumption must be added.
:::

::: errore Conversion and yield
A conversion of $100\%$ means that all the limiting reactant has reacted, and the yield can still be low, if the selectivity is low. The yield measures the desired product; the conversion measures the reactant that has disappeared, whatever it has become.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- The theoretical yield is calculated from the limiting reactant; the percentage yield is the ratio between the actual yield and the theoretical yield.
- In industrial processes the yield is the product of the conversion and the selectivity; the yield must always refer to the pure product.
- Losses arise from incomplete reactions, side reactions and the operations of separation and purification; yields above one hundred per cent indicate a wet or impure product.
- Losses in purification are reduced by using the minimum of solvent and recovering the mother liquors, from which a second crop of crystals is obtained.
- In multi-step syntheses the yields multiply; convergent syntheses reduce the number of steps that the product must go through.
- A mass balance equates inputs plus production to outputs plus consumption plus accumulation; for the elements, in a steady state, input and output are equal.
- With recycling a high overall conversion is obtained even when a small fraction reacts at each passage; the flow rate in the reactor is $F/X$.
- The atom economy is the ratio between the molar mass of the product and the sum of those of the reactants; the E factor is the ratio between the mass of the waste and that of the product.
:::

## Glossary {#glossario}

- **Theoretical yield**: maximum amount of product predicted by stoichiometry from the limiting reactant.
- **Actual yield**: amount of product really obtained.
- **Percentage yield**: percentage ratio between actual yield and theoretical yield.
- **Side reaction**: reaction that consumes part of the reactants and forms unwanted products.
- **Recrystallisation**: purification of a solid by dissolving it in a hot solvent and letting it crystallise on cooling.
- **Overall yield**: product of the yields of the steps of a synthesis.
- **Conversion**: fraction of the limiting reactant that has reacted.
- **Selectivity**: fraction of the converted reactant that has become the desired product.
- **Mother liquors**: solution that is left after the crystals have been separated, and that still contains dissolved product.
- **Convergent synthesis**: synthesis in which fragments prepared separately are joined towards the end.
- **Mass balance**: application of the conservation of mass to a system or to a part of a plant.
- **Steady state**: operation of a plant with flow rates and compositions constant in time.
- **Recycling**: return of the untransformed reactants to the inlet of the reactor.
- **Atom economy**: fraction of the mass of the reactants that is found in the desired product.
- **E factor**: ratio between the mass of the waste and the mass of the product of a process.

## Exercises {#esercizi}

Molar masses in $\mathrm{g/mol}$: salicylic acid $138.12$; acetic anhydride $102.09$; aspirin $180.16$; $\mathrm{CaCO_3}$ $100.09$; $\mathrm{CaO}$ $56.08$; $\mathrm{C_2H_4}$ $28.05$; $\mathrm H_2$ $2.016$; isobutylbenzene $\mathrm{C_{10}H_{14}}$ $134.22$; $\mathrm{CO}$ $28.01$; ibuprofen $\mathrm{C_{13}H_{18}O_2}$ $206.28$. Density of acetic anhydride $1.082\un{g/mL}$.

::: esercizio The yield of the drug [base]
The theoretical yield of a synthesis is $40.0\un{g}$ and $30.0\un{g}$ of it are obtained. Calculate the percentage yield. What mass would be obtained with a yield of $90\%$?
>>> soluzione
The yield is $30.0/40.0=75\%$. With a yield of $90\%$ we would obtain $36.0\un{g}$.
:::

::: esercizio Lime [base]
Heating $10.0\un{g}$ of pure calcium carbonate gives $5.12\un{g}$ of calcium oxide. Calculate the theoretical yield and the percentage yield of the reaction $\mathrm{CaCO_3}\to\mathrm{CaO}+\mathrm{CO_2}$.
>>> soluzione
The carbonate is $0.0999\un{mol}$, and the theoretical yield is as many moles of oxide, $5.60\un{g}$. The percentage yield is $5.12/5.60\simeq91.4\%$.
:::

::: esercizio An addition [base]
Calculate the atom economy of the hydrogenation of ethylene, $\mathrm{C_2H_4}+\mathrm H_2\to\mathrm{C_2H_6}$.
>>> soluzione
All the atoms of the reactants end up in the product: $M(\mathrm{C_2H_6})=28.05+2.016=30.07\un{g/mol}$, equal to the sum of the molar masses of the reactants. The atom economy is $100\%$.
:::

::: esercizio Three steps [base]
A synthesis has three steps with yields of $90$, $85$ and $80\%$. Calculate the overall yield.
>>> soluzione
$0.90\times0.85\times0.80=0.612$, that is, $61\%$.
:::

::: esercizio A yield of 105 per cent [base]
A student calculates a yield of $105\%$ for their aspirin. State two possible causes and how to check them.
>>> soluzione
The product may still be wet: it is dried and weighed again until its mass is constant. It may contain impurities, such as leftover salicylic acid or acetic acid; this is checked by measuring the melting temperature, which for an impure product is lower and less sharp, or with a specific test for salicylic acid.
:::

::: esercizio Aspirin with other amounts [medio]
We react $2.00\un{g}$ of salicylic acid with $5.0\un{mL}$ of acetic anhydride and obtain $2.10\un{g}$ of aspirin. Identify the limiting reactant and calculate the percentage yield.
>>> soluzione
The salicylic acid is $0.0145\un{mol}$; the anhydride, $5.41\un{g}$, is $0.0530\un{mol}$. The limiting reactant is the salicylic acid, the theoretical yield is $0.0145\un{mol}$ of aspirin, that is, $2.61\un{g}$, and the percentage yield is $2.10/2.61\simeq80\%$.
:::

::: esercizio How much reactant is needed [medio]
A procedure for aspirin has a typical yield of $75\%$. How much salicylic acid is needed to obtain $50.0\un{g}$ of aspirin?
>>> soluzione
We must aim at a theoretical yield of $50.0/0.75\simeq66.7\un{g}$, that is, $0.370\un{mol}$ of aspirin, and we need as many moles of salicylic acid: about $51.1\un{g}$.
:::

::: esercizio The atom economy of aspirin [medio]
Calculate the atom economy of the synthesis of aspirin and the mass of acetic acid, $M=60.05\un{g/mol}$, that forms for each kilogram of aspirin produced with complete yield.
>>> soluzione
The atom economy is $180.16/(138.12+102.09)\simeq75\%$. For each mole of aspirin one mole of acetic acid forms: one kilogram of aspirin, $5.55\un{mol}$, is accompanied by $5.55\times60.05\simeq333\un{g}$ of acetic acid.
:::

::: esercizio Flue gases with 10 per cent excess [medio]
Repeat the calculation of the methane boiler with $10\%$ excess air: calculate the moles of oxygen and nitrogen fed per mole of methane and the composition of the dry flue gases.
>>> soluzione
The oxygen fed is $2.20\un{mol}$, with $2.20\times79.05/20.95\simeq8.30\un{mol}$ of nitrogen. The dry flue gases contain $1.00\un{mol}$ of carbon dioxide, $0.20\un{mol}$ of oxygen and $8.30\un{mol}$ of nitrogen, in all $9.50\un{mol}$: $10.5\%$ carbon dioxide, $2.1\%$ oxygen and $87.4\%$ nitrogen.
:::

::: esercizio How many times in the reactor [medio]
In a process with recycling $15\%$ of the reactants entering the reactor react at each passage. How many times, on average, does a reactant molecule go through the reactor before reacting? What is the ratio between the recycle flow rate and that of the fresh feed?
>>> soluzione
At each passage a fraction $0.15$ reacts: on average $1/0.15\simeq6.7$ passages are needed. The recycle is $(1-0.15)/0.15\simeq5.7$ times the fresh feed.
:::

::: esercizio Linear or convergent [avanzato]
A molecule can be prepared by a linear synthesis of twelve steps, or by a convergent one in which two fragments are each prepared in five steps and are then joined by a coupling step followed by a final step. With yields of $85\%$ per step, compare the overall yields.
>>> soluzione
Linear synthesis: $0.85^{12}\simeq14\%$. Convergent synthesis: the longest path has $5+1+1=7$ steps, and the yield is $0.85^7\simeq32\%$, more than double, with the same total number of transformations.
:::

::: esercizio The E factor of a batch [avanzato]
To produce $1.0\un{kg}$ of an active ingredient $4.0\un{kg}$ of reactants and $40\un{kg}$ of solvents are used, $90\%$ of which are recovered and reused. Calculate the E factor with and without solvent recovery.
>>> soluzione
Without recovery the waste is $4.0+40-1.0=43\un{kg}$, and the E factor is $43$. With recovery only $4\un{kg}$ of solvent are lost, and the waste becomes $4.0+4.0-1.0=7.0\un{kg}$: the E factor falls to $7$. In the pharmaceutical industry solvents are usually the largest item in the E factor.
:::

::: esercizio The ibuprofen of the BHC process [avanzato]
The overall balance of the three-step process for ibuprofen can be written
$$\begin{aligned}&\mathrm{C_{10}H_{14}}+\mathrm{C_4H_6O_3}+\mathrm H_2+\mathrm{CO}\longrightarrow\\&\quad\mathrm{C_{13}H_{18}O_2}+\mathrm{CH_3COOH}.\end{aligned}$$
Check that the equation is balanced and calculate the atom economy.
>>> soluzione
Carbon: $10+4+1=15$ on the left, $13+2$ on the right; hydrogen: $14+6+2=22$ and $18+4$; oxygen: $3+1=4$ and $2+2$. The reactants have in all a molar mass of $266.34\un{g/mol}$, and the atom economy is $206.28/266.34\simeq77\%$. The rest of the mass is acetic acid, which can be recovered and sold.
:::

::: esercizio The loss in recrystallisation [avanzato]
The solubility of a compound X in a solvent is $2.5\un{g}$ per $100\un{mL}$ at $0\,^\circ\mathrm{C}$. We purify $10.0\un{g}$ of crude X, which contains $0.5\un{g}$ of highly soluble impurities, by dissolving it in $60\un{mL}$ of hot solvent and cooling to $0\,^\circ\mathrm{C}$. Calculate the maximum mass of pure X that can be recovered and the recovery yield.
>>> soluzione
At $0\,^\circ\mathrm{C}$ the amount of X that stays dissolved is $2.5\times0.60=1.5\un{g}$. Of the $9.5\un{g}$ of X present at most $8.0\un{g}$ crystallise, a recovery yield of $84\%$. Using the minimum volume of solvent needed to dissolve the crude product when hot reduces the loss.
:::

::: esercizio Salt from the sea [avanzato]
Sea water contains $3.5\%$ by mass of salts, and in salt pans it is concentrated by evaporation to a brine at $25\%$. Write the salt balance for one tonne of sea water and calculate the mass of brine and the mass of water evaporated. How many tonnes of sea water are needed, at the least, for each tonne of salts?
>>> soluzione
The salts enter and all stay in the brine: $35\un{kg}=0.25\,m_\text{brine}$, from which $m_\text{brine}=140\un{kg}$. The water evaporated is $1000-140=860\un{kg}$. For one tonne of salts we need at least $1000/0.035\simeq28.6\un{t}$ of sea water.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, section 4-5. The numerical data come from the following sources.

1. Molar masses: IUPAC/CIAAW standard atomic weights. Density of acetic anhydride: CRC Handbook of Chemistry and Physics. Composition of dry air: US Standard Atmosphere.
2. Atom economy: B. M. Trost, Science 254 (1991) 1471. E factor and typical ranges by sector: R. A. Sheldon, Chem. Ind. (1992) 903, and Green Chem. 19 (2017) 18.
3. Processes for ibuprofen: documentation of the Presidential Green Chemistry Challenge Award 1997, US Environmental Protection Agency.
4. For the history: P. T. Anastas and J. C. Warner, *Green Chemistry: Theory and Practice*, Oxford University Press, 1998.
