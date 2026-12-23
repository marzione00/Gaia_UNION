---
id: m03
titolo: All that goes in, all that comes out
sottotitolo: The mass balances of a plant in the steady state, read in the observatory of {{pianeta}} together with the woman who keeps the colony’s air and water alive: the recycle that recovers untransformed reactants, the purge that prevents inert substances from building up, and two indicators that measure how much of the reactants really ends up in the product
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:osservatorio
concetti: mass balances; steady regime; recycle and purge; atom economy and E factor; conversion and selectivity; orders of magnitude
fonti: R. M. Felder, R. W. Rousseau, Elementary Principles of Chemical Processes, 3rd edition, Wiley, 2005, chapters 4 and 5; B. M. Trost, The atom economy: a search for synthetic efficiency, Science 254 (1991) 1471-1477; R. A. Sheldon, The E factor: fifteen years on, Green Chemistry 9 (2007) 1273-1283; Book of the galaxy, chapter “Yield and mass balances”, sections “Mass balances”, “Recycling” and “Atom economy”
c-ric: 100*(1-0.15)/0.15
---
## The room of the panels {#quadri}

Besides its telescopes, the observatory of {{pianeta}} has the room with the control panels of the whole colony: a wall of screens over which run the flows of air, water, oxygen and reactants. Paloma Restrepo, who keeps the recovery systems running, accompanies Elif Karaca and her class there. The students expect formulas and find arithmetic: every screen shows a sum of what goes in and one of what comes out, and the two must coincide.

“A mass balance,” Paloma explains, “is just Lavoisier’s law applied to a part of the plant chosen as you like. You draw a boundary, count the streams that cross it, and write that the matter going in is equal to the matter coming out, plus whatever builds up inside.”

## The steady state {#stazionario}

The general equation of a balance, referred to an interval of time, is

$$\text{in} = \text{out} + \text{accumulation} ,$$

where the accumulation is the change in the quantity contained in the system. When a plant works with constant flows and compositions, the accumulation is zero, and it is said to work in the **steady state**: everything that goes in comes out. It is the condition in which continuous plants almost always find themselves, and it makes balances simple, because only sums are left.

The balance can be written for the total mass, or for a single element, or for a single substance. For the total mass and for the elements it always holds, because mass and atoms are conserved in every case. For a single substance it holds only as long as that substance stays intact; if it reacts, the balance needs one more term, the quantity generated or consumed by the reaction. Paloma shows the class the difference with the colony’s oxygen balance: for oxygen as an element the sum agrees by itself, for molecular oxygen one has to add what people consume by breathing and what the plant produces.

## A balance on the recovery of water {#acqua}

The water screen shows four streams coming in and three going out. In come the water from the ilmenite furnace, the condensate from the air of the tunnels, the water from the vehicles’ fuel cells and the make-up brought by the ice that is dug. Out go the drinking water, the water sent to the electrolyser and the water lost, above all as vapour when the airlocks are opened. In the steady state the sum of the first equals the sum of the second.

Elif asks what would happen if it were not so. Paloma replies that the accumulation would be seen in the tanks: a rising level signals an input greater than the output, a falling one the opposite. This is why in the control room the levels of the tanks are beside the flows: they are the direct measure of the accumulation, that is, of the term that the steady state sets to zero. A balance that does not agree always has one of three explanations. There may be a stream that has escaped measurement, an instrument out of calibration, or a real accumulation, which in a closed plant is the prelude to a fault.

## Recycling {#riciclo}

The next panel shows the ilmenite furnace, which converts only 15 per cent of the hydrogen passing through it. Throwing away the remaining 85 per cent would be unsustainable, and the hydrogen is separated from the water produced and sent back to the inlet. This returning stream is the **recycle**.

Paloma has the students write the two balances that matter. The first is that of the overall system, that is, of the boundary enclosing reactor, separator and recycle line: in the steady state, if the separation is perfect, everything that goes in as fresh feed comes out as product, and the recycle does not appear, because it stays entirely inside the boundary. The second is that of the reactor alone, which says instead how much material passes through it.

If at every pass a fraction $X$ of the stream entering the reactor reacts, and the product formed has to equal the fresh feed $F$, then the flow in the reactor is $F/X$ and that of the recycle $F(1-X)/X$. With a hundred moles of fresh feed and a conversion of 15 per cent, 667 moles pass through the reactor, of which {{ric|0}} go back. Compressors, pipes and heat exchangers have to be sized for that flow, and the energy spent on making it circulate enters the cost of the process. The recycle turns a low conversion into a plant problem instead of a loss of matter: a choice that almost always pays, as long as the energy to drive the stream round costs less than the raw material it saves.

## The purge {#spurgo}

There is a condition, however. Together with the hydrogen a small quantity of inert gases always comes in, such as nitrogen, argon and traces of methane. These substances pass through the reactor untransformed, stay out of the product, and the recycle brings them back every time. In the steady state they cannot build up for ever, and if nothing removes them their concentration grows until the plant stops.

The solution is the **purge**: a small fraction of the recycle stream is discharged continuously. The balance of the inert substances gives the rule. If two moles of inert gas come in with the fresh feed for every hundred useful moles, in the steady state the purge has to carry two away. If in the purged stream the inert gases are 20 per cent, it is enough to discharge ten moles; if they are 10 per cent, twenty are needed; if they are 5, forty. The higher the concentration of inert gases tolerated in the recycle, the less useful product is thrown away with the purge, but the more dilute and slow the reactor’s work. The choice of the purge is the compromise between these two losses, and in the large plants for ammonia synthesis on Earth the purged gas is recovered further, by separating the hydrogen from the argon.

The students notice that the colony has the same problem on a larger scale. In the air of the tunnels there build up the carbon dioxide that people breathe out and the compounds that evaporate from the materials, and Paloma’s systems, seen in this way, are a continuous purge of the recycled air.

## Atom economy {#economia}

The last panel shows two numbers that Paloma calls indicators of waste. The first is **atom economy**, proposed by Barry Trost in 1991: the fraction of the mass of the reactants that is found in the desired product, calculated on the balanced equation,

$$\text{atom economy} = \frac{\text{molar mass of the product}}{\text{sum of the molar masses of the reactants}} .$$

Atom economy is a property of the equation, and stays the same however the reaction is carried out. An addition reaction, in which all the atoms of the reactants end up in the product, has an atom economy of a hundred per cent. The pilot unit’s esterification, which releases a molecule of water, has one of 87.8 per cent; a reaction that discards a heavy group can fall below thirty. A synthesis can therefore have a yield of a hundred per cent and still be very wasteful, if half the atoms of the reactants are destined from the start to become waste.

::: figura libro-economia
{"w":660,"h":224,"items":[{"t":"text","p":[380,22],"s":"atom economy (%)","c":"ax","size":12},{"t":"text","p":[240,54],"s":"hydrogenation of ethylene","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,41,340,22],"c":"force3","r":1},{"t":"text","p":[596,57],"s":"100","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,90],"s":"synthesis of ammonia","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,77,340,22],"c":"force3","r":1},{"t":"text","p":[596,93],"s":"100","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,126],"s":"ibuprofen, BHC process","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,113,261.8,22],"c":"force3","r":1},{"t":"text","p":[517.8,129],"s":"77","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,162],"s":"aspirin","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,149,255,22],"c":"force3","r":1},{"t":"text","p":[511,165],"s":"75","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,198],"s":"ibuprofen, Boots process","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,185,136,22],"c":"force4","r":1},{"t":"text","p":[392,201],"s":"40","c":"ax","size":11,"a":"start"}]}
---
Atom economy of some reactions and processes. Addition reactions use all the atoms of the reactants; processes that produce by-products waste a part of them, which must be recovered or disposed of.
:::

## The E factor {#fattore-e}

The second indicator is Roger Sheldon’s **E factor**: the ratio between the mass of all the waste and the mass of the product. It counts everything, including solvents, washing water and auxiliary reagents, and for this reason it describes the process instead of the reaction alone. The typical values of industry on Earth are instructive: oil refining is below 0.1, bulk chemicals between 1 and 5, fine chemistry between 5 and 50, and the production of medicines between 25 and 100. One kilogram of active ingredient can leave behind it twenty-five kilograms of waste, almost all of it solvents.

Paloma closes the visit by explaining why on {{pianeta}} these numbers matter more than elsewhere. A plant on Earth can dispose of its waste somewhere else; the colony has to store it, treat it or bring it back into the cycle, inside the same closed volume in which it lives. The E factor of its processes is therefore a measure of how much space and how much energy will be needed tomorrow. Elif, as the class goes back along the tunnel, sums up with a single question: how much of what goes in comes out as product, and where does the rest end up?

## The balance as a diagnostic tool {#diagnosi}

Before leaving the room, Paloma tells the class how a balance found a fault that no alarm was signalling. For three weeks the drinking-water tank had fallen by about ten litres a day, while all the flows measured agreed. The total water balance closed, that of the tunnel section alone did not: more condensate was coming in than the air flows justified. Narrowing the boundary tunnel by tunnel, the technicians arrived at a valve that was letting a trickle of water through to the cooling circuit, where it evaporated without being counted.

This is how a mass balance is really used: one chooses a wide boundary, checks whether it agrees, and if it does not narrows it until the discrepancy is on one side only. Every boundary that closes clears a portion of the plant of suspicion. Elif points out that the method is like the one used to look for a mistake in a long calculation, checking the intermediate results instead of doing everything again; the difference is that here the intermediate results are tank levels and flow readings, and the long calculation is a plant that keeps a colony alive.

## Questions {#esercizi}

::: esercizio The flow of the recycle [avanzato]
A reactor converts 25 per cent of the stream passing through it. With 200 moles an hour of fresh feed and perfect separation, what are the flow in the reactor and that of the recycle?
>>> soluzione
The flow in the reactor is $200/0.25 = 800$ moles an hour, and the recycle is the difference, 600 moles an hour.
:::

::: esercizio Atom economy [avanzato]
Calculate the atom economy of the direct synthesis of ethyl acetate, $\mathrm{CH_3COOH + C_2H_5OH \rightarrow CH_3COOC_2H_5 + H_2O}$, with molar masses 60.05, 46.07 and 88.11.
>>> soluzione
$88.11/(60.05 + 46.07) = 88.11/106.12 \approx 0.830$: 83.0 per cent. The rest leaves as water.
:::
