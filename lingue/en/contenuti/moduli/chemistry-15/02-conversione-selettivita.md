---
id: m02
titolo: How much reacts and how it reacts
sottotitolo: Conversion and selectivity, the two factors of yield, measured in the pilot unit of the station on {{pianeta}}, then the overall yield of a chain of three steps, the comparison between a linear and a convergent sequence and the practical rule for deciding where it pays to improve
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: conversion and selectivity; theoretical, actual and percentage yield; overall yield of multi-step syntheses; linear and convergent syntheses; product losses
fonti: O. Levenspiel, Chemical Reaction Engineering, 3rd edition, Wiley, 1999, chapter 7; J. Clayden, N. Greeves, S. Warren, Organic Chemistry, 2nd edition, Oxford University Press, 2012, chapter 28; Ullmann’s Encyclopedia of Industrial Chemistry, entry “Ethylene oxide”, Wiley-VCH; Book of the galaxy, chapter “Yield and mass balances”, sections “Conversion, selectivity and yield” and “Multi-step syntheses”
c-ilm: 1000/31.998*2*151.71/0.306/1000
---
## The pilot unit {#reparto}

In the research station of {{pianeta}}, a few hours by tunnel from {{colonia}}, Ingrid Solbakken has a pilot unit where she tries out the plant’s processes on a larger scale. This week she is working on the esterification with which the laboratory prepares the solvent used to clean the panels: acetic acid reacts with isoamyl alcohol and gives an ester and water,

$$\mathrm{CH_3COOH + C_5H_{11}OH \longrightarrow CH_3COOC_5H_{11} + H_2O} .$$

Elif Karaca takes the class to see the reactor, and Ingrid explains that the yield of a reaction depends on two different questions: how much reactant is transformed, and into what it is transformed.

## The conversion {#conversione}

The **conversion** is the fraction of the limiting reactant that has reacted, whatever the product it has formed. Ingrid loads the reactor with 0.500 moles of alcohol and an excess of acetic acid, with a few drops of sulfuric acid as a catalyst. After an hour she takes a sample and analyses it: 0.075 moles of alcohol are left. $0.500 - 0.075 = 0.425$ moles have reacted, and the conversion is

$$X = \frac{0.425}{0.500} = 0.85 ,$$

85 per cent. The conversion says how far the reaction has gone. It is increased by lengthening the time, raising the temperature, adding an excess of the other reactant or, in reactions that reach an equilibrium like this one, removing a product as it forms: Ingrid distils the water away, and the reaction sets off again towards the products.

## Selectivity {#selettivita}

The alcohol, at high temperature and in the presence of acid, can also lose water and give an alkene, or join another molecule of alcohol and give an ether. These are side reactions, which consume the reactant without giving the ester. Ingrid’s analysis finds, among the 0.425 moles that have reacted, 0.391 moles of ester and 0.034 of by-products. The **selectivity** is the fraction of the converted reactant that has become the desired product:

$$S = \frac{0.391}{0.425} \approx 0.92 .$$

## The yield as the product of the two factors {#prodotto}

The yield of the step is the fraction of the initial reactant that has become the desired product. Since $0.391/0.500$ can be written as $(0.425/0.500) \times (0.391/0.425)$, the yield is the product of conversion and selectivity:

$$\text{yield} = X \times S = 0.85 \times 0.92 \approx 0.78 .$$

The reactor therefore contains 0.391 moles of ester, against a theoretical yield of 0.500. The losses in the distillation and washing will lower the final number a little more.

Ingrid insists on the difference between the two factors, because the remedies are different. A low conversion leaves reactant intact, which can be separated and sent back into the reactor, and the loss is therefore recoverable. A low selectivity turns the reactant into a by-product, and that part is lost for ever, except in the rare cases where the by-product can be converted back. To improve the selectivity the conditions have to be changed: a lower temperature, a different catalyst, a reactant added drop by drop instead of all together. In her unit Ingrid has brought the selectivity from 84 to 92 per cent by lowering the temperature by twenty degrees and adding the acid slowly.

The same reasoning holds in the largest plants of chemistry on Earth. Ethylene oxide, the raw material of antifreeze and detergents, is obtained by making ethylene and oxygen react on a silver catalyst, and the reaction competes with the complete combustion of ethylene to carbon dioxide and water. Modern catalysts reach selectivities between 85 and 90 per cent: in a plant that produces hundreds of thousands of tonnes a year, every percentage point is worth thousands of tonnes of raw material.

## A chain of steps {#catena}

The oxygen that the colony breathes comes out of a chain of three steps. In the first the ilmenite dug in the mine, $\mathrm{FeTiO_3}$, is reduced with hydrogen and gives iron, titanium dioxide and water:

$$\mathrm{FeTiO_3 + H_2 \longrightarrow Fe + TiO_2 + H_2O} .$$

In the second the water is collected and condensed; in the third the electrolyser splits it into hydrogen, which goes back to the first step, and oxygen, which goes to the cylinders. Each step has a yield of its own: the reduction converts about 40 per cent of the ilmenite loaded, the condensation recovers 90 per cent of the water formed, and the electrolysis works at a yield of 85 per cent with respect to the water that reaches it.

## The overall yield {#complessiva}

The yields of steps in a row multiply, because every step works on what the previous one hands over to it:

$$\text{overall yield} = 0.40 \times 0.90 \times 0.85 \approx 0.306 ,$$

30.6 per cent. To obtain a tonne of oxygen, 31,250 moles, takes 62,500 moles of water in theory, that is, as many moles of ilmenite; with an overall yield of 30.6 per cent the mine has to supply about {{ilm|1}} tonnes of it.

The students notice how quickly a chain loses. Six steps at 80 per cent together give 26 per cent; ten steps at 90 per cent give 35. Elif draws a rule from it: in a long sequence the number of steps counts more than the yield of each, and the worst step dominates the result. Improving the reduction of ilmenite from 40 to 50 per cent brings the overall yield from 30.6 to 38.3; improving the electrolysis from 85 to 90 brings it only to 32.4. It pays to work on the weakest step, and when possible it pays to remove a step.

::: figura libro-passaggi
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":44,"sy":2,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]]},{"t":"text","p":[40,30],"s":"overall yield (%)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"number of steps","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,95],[2,90.25],[3,85.7375],[4,81.450625],[5,77.3780937],[6,73.5091891],[7,69.8337296],[8,66.3420431],[9,63.024941],[10,59.8736939]],"c":"force3","w":2.4},{"t":"circle","p":[124,60,3],"c":"force3"},{"t":"circle","p":[168,69.5,3],"c":"force3"},{"t":"circle","p":[212,78.5,3],"c":"force3"},{"t":"circle","p":[256,87.1,3],"c":"force3"},{"t":"circle","p":[300,95.2,3],"c":"force3"},{"t":"circle","p":[344,103,3],"c":"force3"},{"t":"circle","p":[388,110.3,3],"c":"force3"},{"t":"circle","p":[432,117.3,3],"c":"force3"},{"t":"circle","p":[476,124,3],"c":"force3"},{"t":"circle","p":[520,130.3,3],"c":"force3"},{"t":"text","p":[528,134.3],"s":"95% per step","c":"force3","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,90],[2,81],[3,72.9],[4,65.61],[5,59.049],[6,53.1441],[7,47.82969],[8,43.046721],[9,38.7420489],[10,34.867844]],"c":"force2","w":2.4},{"t":"circle","p":[124,70,3],"c":"force2"},{"t":"circle","p":[168,88,3],"c":"force2"},{"t":"circle","p":[212,104.2,3],"c":"force2"},{"t":"circle","p":[256,118.8,3],"c":"force2"},{"t":"circle","p":[300,131.9,3],"c":"force2"},{"t":"circle","p":[344,143.7,3],"c":"force2"},{"t":"circle","p":[388,154.3,3],"c":"force2"},{"t":"circle","p":[432,163.9,3],"c":"force2"},{"t":"circle","p":[476,172.5,3],"c":"force2"},{"t":"circle","p":[520,180.3,3],"c":"force2"},{"t":"text","p":[528,184.3],"s":"90% per step","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,80],[2,64],[3,51.2],[4,40.96],[5,32.768],[6,26.2144],[7,20.97152],[8,16.777216],[9,13.4217728],[10,10.7374182]],"c":"force","w":2.4},{"t":"circle","p":[124,90,3],"c":"force"},{"t":"circle","p":[168,122,3],"c":"force"},{"t":"circle","p":[212,147.6,3],"c":"force"},{"t":"circle","p":[256,168.1,3],"c":"force"},{"t":"circle","p":[300,184.5,3],"c":"force"},{"t":"circle","p":[344,197.6,3],"c":"force"},{"t":"circle","p":[388,208.1,3],"c":"force"},{"t":"circle","p":[432,216.4,3],"c":"force"},{"t":"circle","p":[476,223.2,3],"c":"force"},{"t":"circle","p":[520,228.5,3],"c":"force"},{"t":"text","p":[528,224.5],"s":"80% per step","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,70],[2,49],[3,34.3],[4,24.01],[5,16.807],[6,11.7649],[7,8.23543],[8,5.764801],[9,4.0353607],[10,2.8247525]],"c":"force4","w":2.4},{"t":"circle","p":[124,110,3],"c":"force4"},{"t":"circle","p":[168,152,3],"c":"force4"},{"t":"circle","p":[212,181.4,3],"c":"force4"},{"t":"circle","p":[256,202,3],"c":"force4"},{"t":"circle","p":[300,216.4,3],"c":"force4"},{"t":"circle","p":[344,226.5,3],"c":"force4"},{"t":"circle","p":[388,233.5,3],"c":"force4"},{"t":"circle","p":[432,238.5,3],"c":"force4"},{"t":"circle","p":[476,241.9,3],"c":"force4"},{"t":"circle","p":[520,244.4,3],"c":"force4"},{"t":"text","p":[252,222],"s":"70% per step","c":"force4","size":11,"a":"end"}]}
---
Overall yield as a function of the number of steps, for constant yields of the single steps. Even high yields, when multiplied many times, lead to a low overall yield.
:::

## A sum for the mine {#miniera}

From the overall yield the class obtains a number that interests the miners as well. Every person in the colony breathes about 840 grams of oxygen a day, and {{colonia}} therefore uses a little under a tonne a month, counting all the inhabitants and the margins. With the yield of 30.6 per cent it takes {{ilm|0}} tonnes of ilmenite a month, that is, about a tonne of ore a day to dig, transport and grind. The iron and titanium dioxide left after the reduction are a precious by-product, because the first serves the foundry and the second is a pigment and a raw material for metallic titanium.

Ingrid shows the students how the sum changes as the conversion of the reduction, the weakest step, varies: at 30 per cent the mine would have to supply about 1.4 tonnes of ore a day, at 50 per cent 0.8 would be enough. Every point of conversion gained in the furnace translates into hours of digging saved, into energy for the crushers and wear on the belts. This is why the plant’s operating log records, beside the day’s conversion, the tonnes of ore consumed as well: the two figures are read together.

## Linear or convergent {#convergente}

There is a second way to gain. If a product is built by joining two fragments, one can proceed in a row, adding one piece at a time, or prepare the two fragments separately and join them at the end. The first way is a **linear** sequence, the second a **convergent** sequence.

Four steps at 80 per cent in a row give $0.80^4 \approx 0.41$. If instead two steps prepare one fragment and two the other, and the two branches are joined in a last step at 80 per cent, every branch arrives with $0.80^2 = 0.64$, and the final yield, referred to each branch, is $0.64 \times 0.80 \approx 0.51$. The difference arises from the fact that in a convergent sequence no fragment passes through all the steps. The advantage grows with the length of the chain, and this is why the construction of complicated molecules is almost always designed with convergent branches. In Ingrid’s pilot unit, the oxygen plant is convergent by necessity: the hydrogen from the electrolysis goes back and feeds the reduction again, and the closed cycle is worth more than any improvement in the yields of the single steps.

::: figura libro-convergente
{"w":660,"h":258,"items":[{"t":"circle","p":[60,60,14],"c":"body"},{"t":"text","p":[60,64.5],"s":"A","c":"ax","size":11},{"t":"circle","p":[126,60,14],"c":"body"},{"t":"text","p":[126,64.5],"s":"B","c":"ax","size":11},{"t":"arrow","p":[74,60,110,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[192,60,14],"c":"body"},{"t":"text","p":[192,64.5],"s":"C","c":"ax","size":11},{"t":"arrow","p":[140,60,176,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[258,60,14],"c":"body"},{"t":"text","p":[258,64.5],"s":"D","c":"ax","size":11},{"t":"arrow","p":[206,60,242,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[324,60,14],"c":"body"},{"t":"text","p":[324,64.5],"s":"E","c":"ax","size":11},{"t":"arrow","p":[272,60,308,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[390,60,14],"c":"body"},{"t":"text","p":[390,64.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[338,60,374,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[456,60,14],"c":"body"},{"t":"text","p":[456,64.5],"s":"G","c":"ax","size":11},{"t":"arrow","p":[404,60,440,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[522,60,14],"c":"body"},{"t":"text","p":[522,64.5],"s":"H","c":"ax","size":11},{"t":"arrow","p":[470,60,506,60],"c":"force2","w":2,"head":7},{"t":"circle","p":[588,60,14],"c":"body"},{"t":"text","p":[588,64.5],"s":"P","c":"force3","size":12},{"t":"arrow","p":[536,60,572,60],"c":"force2","w":2,"head":7},{"t":"text","p":[330,100],"s":"linear synthesis: 8 steps, yield 0.8⁸ ≈ 17%","c":"muted","size":11},{"t":"circle","p":[60,150,14],"c":"body"},{"t":"text","p":[60,154.5],"s":"A","c":"ax","size":11},{"t":"circle","p":[126,150,14],"c":"body"},{"t":"text","p":[126,154.5],"s":"B","c":"ax","size":11},{"t":"arrow","p":[74,150,110,150],"c":"force2","w":2,"head":7},{"t":"circle","p":[192,150,14],"c":"body"},{"t":"text","p":[192,154.5],"s":"C","c":"ax","size":11},{"t":"arrow","p":[140,150,176,150],"c":"force2","w":2,"head":7},{"t":"circle","p":[258,150,14],"c":"body"},{"t":"text","p":[258,154.5],"s":"D","c":"ax","size":11},{"t":"arrow","p":[206,150,242,150],"c":"force2","w":2,"head":7},{"t":"circle","p":[60,230,14],"c":"body"},{"t":"text","p":[60,234.5],"s":"E","c":"ax","size":11},{"t":"circle","p":[126,230,14],"c":"body"},{"t":"text","p":[126,234.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[74,230,110,230],"c":"force2","w":2,"head":7},{"t":"circle","p":[192,230,14],"c":"body"},{"t":"text","p":[192,234.5],"s":"G","c":"ax","size":11},{"t":"arrow","p":[140,230,176,230],"c":"force2","w":2,"head":7},{"t":"circle","p":[258,230,14],"c":"body"},{"t":"text","p":[258,234.5],"s":"H","c":"ax","size":11},{"t":"arrow","p":[206,230,242,230],"c":"force2","w":2,"head":7},{"t":"arrow","p":[274,154,342,184],"c":"force2","w":2,"head":7},{"t":"arrow","p":[274,226,342,196],"c":"force2","w":2,"head":7},{"t":"circle","p":[358,190,14],"c":"body"},{"t":"text","p":[358,194.5],"s":"I","c":"ax","size":11},{"t":"arrow","p":[374,190,410,190],"c":"force2","w":2,"head":7},{"t":"circle","p":[426,190,14],"c":"body"},{"t":"text","p":[426,194.5],"s":"P","c":"force3","size":12},{"t":"text","p":[560,186],"s":"convergent synthesis:","c":"muted","size":11},{"t":"text","p":[560,202],"s":"longest branch of 5 steps","c":"muted","size":11},{"t":"text","p":[560,218],"s":"yield 0.8⁵ ≈ 33%","c":"muted","size":11}]}
---
A linear synthesis in eight steps and a convergent synthesis with the same number of transformations, organised in two branches of three steps, one joining step and one final step. With yields of $80\%$ per step, the second gives about twice as much product, because the product goes through at most five steps.
:::

## Where conversion is measured {#misura}

Elif asks how, in practice, one finds out how much reactant is left. Ingrid lists three ways. The first is to analyse a sample taken from the reactor, with a chromatograph or a titration: it is the pilot unit’s method, precise and slow. The second is to follow a physical quantity that changes with the reaction, such as the amount of water distilled, the heat exchanged or the pressure in a closed container: the plant’s operating log records every hour the water collected, and from that Ingrid obtains the conversion without stopping anything. The third is to weigh the product at the end and work backwards, but this gives only the overall yield, and confuses conversion with selectivity and with the separation losses.

The distinction matters because the three numbers indicate different faults. If the conversion falls while the selectivity stays high, the catalyst is ageing or the temperature has dropped. If the selectivity falls, something is driving the side reactions: overheating, a reactant added too fast, an impurity that came in with the raw material. If conversion and selectivity stay good and the product weighed decreases, the problem lies in the separation, while the reaction works. In the operating log the three columns stand side by side precisely for this, and Ingrid teaches the technicians to read them together before touching any knob.

## Questions {#esercizi}

::: esercizio Conversion and selectivity [medio]
In a test 0.800 moles of limiting reactant go in; at the end 0.200 are left and 0.480 moles of desired product have formed. Calculate the conversion, the selectivity and the yield.
>>> soluzione
The conversion is $0.600/0.800 = 0.75$; the selectivity $0.480/0.600 = 0.80$; the yield $0.75 \times 0.80 = 0.60$.
:::

::: esercizio The step to improve [medio]
A chain has yields of 50, 95 and 90 per cent. Is it better to bring the first step to 60 per cent or the third to 100? By how much does the overall yield change in the two cases?
>>> soluzione
The starting yield is 0.4275. With the first at 60 per cent it becomes 0.513; with the third at 100 per cent, 0.475. It pays to work on the weakest step.
:::
