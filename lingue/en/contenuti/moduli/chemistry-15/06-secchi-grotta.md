---
id: m06
titolo: The bucket chain
sottotitolo: An analogy told by Elif Karaca in a cave on {{pianeta}} where condensation water is collected: a row of people passing leaky buckets to one another, to understand why the yields of steps multiply, why the worst step dominates and what changes if the spilt water can be collected from the ground
tipo: analogia
livello: base
minuti: 35
luogo: minore:grotta
concetti: overall yield of multi-step syntheses; product losses; recycle and purge; conversion and selectivity; orders of magnitude
fonti: R. A. Sheldon, The E factor: fifteen years on, Green Chemistry 9 (2007) 1273-1283; J. Clayden, N. Greeves, S. Warren, Organic Chemistry, 2nd edition, Oxford University Press, 2012, chapter 28; Book of the galaxy, chapter “Yield and mass balances”, section “Multi-step syntheses”
---
## The water cave {#grotta}

A few hundred metres from the tunnels of {{colonia}} there opens a cold cave where the moisture of the air from the ducts settles on the walls and trickles into a natural basin. Before the pumps were installed, the water was carried out by hand, and along the low passage there was a chain of people handing buckets to one another. Elif Karaca takes the class there and proposes a thought experiment on that old system.

## The analogy {#analogia}

Let us imagine that every person in the chain, in passing the bucket to the next, spills a tenth of it on the ground. The first step delivers nine tenths of the water, the second nine tenths of those nine tenths, and so on. After four steps there arrives outside

$$0.9^4 = 0.656 ,$$

that is, a little under two thirds of the water that set out. The fractions multiply, like the yields of the steps of a synthesis: each step works on what the previous one hands over to it, never on the initial quantity.

The students try different numbers. With ten people each spilling a tenth 35 per cent arrives; with twenty, 12 per cent. With five people each spilling a fifth 33 per cent arrives. The longer chain loses more even when every single step is better.

## The worst step {#peggiore}

In the chain in the cave there was a difficult point: a wet step where the bucket had to be lifted above one’s head, and a third of the water was lost there. Elif asks where it pays to step in. If the other four passes lose a tenth each, the chain delivers $0.9^4 \times 0.67 = 0.44$. Improving one of the easy passes from 0.90 to 0.95 brings the total to 0.46; fixing the wet step, bringing it from 0.67 to 0.90, brings it to 0.59.

It is the same rule as for syntheses: it pays to work on the weakest step, because a small fraction multiplies everything else. The class also notices that eliminating a pass altogether, for example by handing the bucket straight from one person to the one beyond the wet step, is worth more than any improvement, because it removes a factor from the product.

## The water that is collected from the ground {#riciclo}

There is an important difference between two ways of losing water. If the bucket spills on the rock floor of the cave, the water stays there and can be collected: somebody with a cloth and a basin puts it back into the first bucket. If instead it ends up in a crack that leads to the depths of the cave, it is lost for ever.

The recoverable water corresponds to the untransformed reactant of a reaction with low conversion, which the recycle brings back to the inlet; the water in the crack corresponds to the reactant that has become a by-product, which low selectivity has taken away. In the first case the chain in the end delivers almost all the water, at the price of the work of those who collect it; in the second it does not, whatever work is done.

Elif adds the third element seen in the control room. Whoever collects from the ground also picks up the dust of the cave, and after many rounds the water in the first bucket is cloudy: at a certain point part of it has to be thrown away. It is the purge, and in the bucket chain one sees clearly that it is needed precisely because the recycle works.

## Where the analogy stops {#limiti}

The class looks for the limits of the comparison, as is the habit in Elif’s modules. The water spilt from a bucket stays water, while the reactant that becomes a by-product is another substance, and sometimes a by-product has a value of its own: the iron and titanium dioxide that come out of the ilmenite furnace are no waste, and calling them a loss would be wrong. In the chain, moreover, every step loses a fixed fraction, while chemical yields depend on the conditions and change from one batch to another. And a bucket can be filled only to the brim, while a reaction can apparently give more than a hundred per cent, if the product is wet.

But the lesson that matters remains: in a chain of steps the fractions multiply, the worst step dominates, and the distinction between what can be recovered and what is lost decides how much it is worth working on each point.

## The bucket that arrives half full {#mezzo}

A student proposes a variant that puts the comparison to the test. Suppose that every person, instead of spilling a fraction, always drops the same quantity on the ground, one litre, whatever the content of the bucket. After four passes a twenty-litre bucket delivers sixteen, 80 per cent; a five-litre bucket delivers only one, 20 per cent. The losses no longer multiply, they add up, and the yield depends on the starting quantity.

Elif confirms that both situations exist in chemistry. Losses that depend on the quantity, such as the product that stays dissolved in the mother liquor in proportion to the volume of the solvent, behave like fractions and multiply. Fixed losses, such as the solid that stays stuck to the walls of a flask or to the filter, are almost independent of the quantity, and weigh much more on a small batch than on a large one. It is the reason why a synthesis that in the laboratory yields 60 per cent on half a gram can yield 85 on ten kilograms, with the same chemistry and the same hands: the fixed losses are diluted.

The class draws a rule for reading from it. A yield measured on a small batch is a cautious estimate of the yield on a larger scale, if the losses are mainly fixed; it is an optimistic estimate, if the scale brings with it longer mixing times and local overheating that lower the selectivity.

## Questions {#esercizi}

::: esercizio The long chain [base]
Six people pass the buckets along, and each spills 15 per cent. How much water arrives at the end?
>>> soluzione
$0.85^6 \approx 0.377$: 38 per cent arrives.
:::

::: esercizio The wet step [base]
A chain has three passes at 90 per cent and one at 60. Is it better to bring the wet step to 80 per cent or one of the easy passes to a hundred? By how much does the total change?
>>> soluzione
At the start $0.9^3 \times 0.60 = 0.437$ arrives. With the wet step at 80 per cent it becomes 0.583; with an easy pass at a hundred, 0.486. The wet step pays better.
:::

::: esercizio Fixed or proportional loss [base]
Four passes lose one litre each. What yield does a ten-litre bucket give? And a two-litre one?
>>> soluzione
From the first six litres come out, 60 per cent; from the second nothing, because the water runs out at the second pass.
:::
