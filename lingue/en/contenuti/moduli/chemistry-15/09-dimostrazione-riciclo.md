---
id: m09
titolo: The recycling formulas, derived
sottotitolo: In an abandoned plant on {{pianeta}}, Ingrid Solbakken derives with algebra the three formulas of recycling: the flow passing through the reactor, the one that goes back, the stream to be purged so that inert substances do not build up, and proves why the yields of steps in a row multiply
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: recycle and purge; mass balances; steady regime; overall yield of multi-step syntheses; conversion and selectivity
fonti: R. M. Felder, R. W. Rousseau, Elementary Principles of Chemical Processes, 3rd edition, Wiley, 2005, chapter 4; O. Levenspiel, Chemical Reaction Engineering, 3rd edition, Wiley, 1999, chapter 6; Book of the galaxy, chapter “Yield and mass balances”, sections “Recycling” and “Multi-step syntheses”
---
## The plant at a standstill {#impianto}

At a bend in the main tunnel of {{pianeta}} there is an abandoned plant: the colony’s first furnace, replaced by the new one and left in place with all its pipes. Ingrid Solbakken takes Elif Karaca’s older students there because here all the pipes can be seen. There is the reactor, the condenser, the line that brings the gas back to the inlet and, on that line, a small valve with a faded plate: purge.

“The formulas you’ll use,” says Ingrid, “can be derived in ten minutes with algebra, and it’s worth deriving them once instead of learning them by heart. All three come from the same statement: in the steady state, for every boundary you draw, what goes in equals what comes out.”

## The quantities {#grandezze}

The symbols are fixed. Let $F$ be the fresh feed, in moles per minute, of useful reactant; $R$ the recycle flow; $G = F + R$ the flow entering the reactor; $X$ the fraction of $G$ that reacts at every pass, that is, the conversion per pass; $P$ the product leaving the separator. For now it is supposed that the separation is perfect, that the reaction turns one mole of reactant into one mole of product and that there are no side reactions.

## The first boundary: the whole plant {#tutto}

The first boundary encloses reactor, condenser and recycle line. The streams that cross it are only two, $F$ going in and $P$ coming out, because the recycle stays entirely inside. The balance of the reactant, counting what is consumed by the reaction, gives

$$F = P .$$

Everything that goes in comes out as product. Ingrid points out the consequence that always surprises: the overall yield of a plant with recycle and perfect separation is a hundred per cent, whatever the conversion per pass. The recycle does not improve the reaction; it changes the fate of the reactant that has not reacted.

## The second boundary: the reactor alone {#reattore}

The second boundary encloses the reactor. $G$ goes into it, and the quantity that reacts is $XG$. For the product formed to equal the fresh feed it takes

$$XG = F \qquad \Longrightarrow \qquad G = \frac{F}{X} .$$

The recycle flow follows by difference:

$$R = G - F = \frac{F}{X} - F = F\,\frac{1 - X}{X} .$$

With $X = 0.25$ one has $G = 4F$ and $R = 3F$; with $X = 0.15$, $G \approx 6.7F$ and $R \approx 5.7F$; with $X = 0.05$, $R = 19F$. The ratio $R/F$ grows without limit as the conversion tends to zero, and this is the real cost of a low conversion: a large plant and an enormous stream to move, heat and cool at every round.

## The third boundary: the inert substances {#inerti}

Now the substance that does not react is added. Let $z$ be the mole fraction of inert substance in the fresh feed, so that $zF/(1-z)$ moles of inert substance come in for every $F$ moles of useful reactant; for simplicity let us call $I$ this incoming flow of inert substance. The inert substance stays intact in the reactor and does not follow the product to the condenser, so its only way out is the purge, and the balance requires that all the inert substance that has come in should leave there.

Let $S$ be the purged flow and $y$ the mole fraction of inert substance in that stream. Then

$$yS = I \qquad \Longrightarrow \qquad S = \frac{I}{y} .$$

With $y = 0.20$, the purge is five times the incoming flow of inert substance; with $y = 0.05$ it is twenty times. The amount of useful reactant lost in the purge is $S(1-y)$, that is, $I(1-y)/y$: the smaller the higher the concentration of inert substance accepted in the circuit. Hence the compromise: a large $y$ means little product thrown away and a diluted reactor; a small $y$ means a clean reactor and a lot of reactant wasted.

Ingrid shows the little valve. “Whoever installed it solved this trade-off once and for all, and then welded the diameter of the hole. In the new furnace the valve is adjustable, and it’s adjusted every week.”

## Why yields multiply {#moltiplicano}

There remains the fourth formula, that of chains. Let $n_0$ be the initial amount and $\eta_1, \eta_2, \dots, \eta_k$ the yields of the steps. After the first step $n_1 = \eta_1 n_0$ is left. The second step works on $n_1$, because it is all it has, and delivers $n_2 = \eta_2 n_1 = \eta_2 \eta_1 n_0$. By induction, supposing $n_{k-1} = n_0 \prod_{i<k} \eta_i$, step $k$ gives

$$n_k = \eta_k n_{k-1} = n_0 \prod_{i=1}^{k} \eta_i .$$

The overall yield is therefore the product of the yields, and the product is always smaller than the smallest factor. From this follows the rule used in the modules: the worst step dominates, and removing a step is worth more than improving one.

::: figura libro-passaggi
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":44,"sy":2,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]]},{"t":"text","p":[40,30],"s":"overall yield (%)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"number of steps","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,95],[2,90.25],[3,85.7375],[4,81.450625],[5,77.3780937],[6,73.5091891],[7,69.8337296],[8,66.3420431],[9,63.024941],[10,59.8736939]],"c":"force3","w":2.4},{"t":"circle","p":[124,60,3],"c":"force3"},{"t":"circle","p":[168,69.5,3],"c":"force3"},{"t":"circle","p":[212,78.5,3],"c":"force3"},{"t":"circle","p":[256,87.1,3],"c":"force3"},{"t":"circle","p":[300,95.2,3],"c":"force3"},{"t":"circle","p":[344,103,3],"c":"force3"},{"t":"circle","p":[388,110.3,3],"c":"force3"},{"t":"circle","p":[432,117.3,3],"c":"force3"},{"t":"circle","p":[476,124,3],"c":"force3"},{"t":"circle","p":[520,130.3,3],"c":"force3"},{"t":"text","p":[528,134.3],"s":"95% per step","c":"force3","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,90],[2,81],[3,72.9],[4,65.61],[5,59.049],[6,53.1441],[7,47.82969],[8,43.046721],[9,38.7420489],[10,34.867844]],"c":"force2","w":2.4},{"t":"circle","p":[124,70,3],"c":"force2"},{"t":"circle","p":[168,88,3],"c":"force2"},{"t":"circle","p":[212,104.2,3],"c":"force2"},{"t":"circle","p":[256,118.8,3],"c":"force2"},{"t":"circle","p":[300,131.9,3],"c":"force2"},{"t":"circle","p":[344,143.7,3],"c":"force2"},{"t":"circle","p":[388,154.3,3],"c":"force2"},{"t":"circle","p":[432,163.9,3],"c":"force2"},{"t":"circle","p":[476,172.5,3],"c":"force2"},{"t":"circle","p":[520,180.3,3],"c":"force2"},{"t":"text","p":[528,184.3],"s":"90% per step","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,80],[2,64],[3,51.2],[4,40.96],[5,32.768],[6,26.2144],[7,20.97152],[8,16.777216],[9,13.4217728],[10,10.7374182]],"c":"force","w":2.4},{"t":"circle","p":[124,90,3],"c":"force"},{"t":"circle","p":[168,122,3],"c":"force"},{"t":"circle","p":[212,147.6,3],"c":"force"},{"t":"circle","p":[256,168.1,3],"c":"force"},{"t":"circle","p":[300,184.5,3],"c":"force"},{"t":"circle","p":[344,197.6,3],"c":"force"},{"t":"circle","p":[388,208.1,3],"c":"force"},{"t":"circle","p":[432,216.4,3],"c":"force"},{"t":"circle","p":[476,223.2,3],"c":"force"},{"t":"circle","p":[520,228.5,3],"c":"force"},{"t":"text","p":[528,224.5],"s":"80% per step","c":"force","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":44,"sy":2,"pts":[[0,100],[1,70],[2,49],[3,34.3],[4,24.01],[5,16.807],[6,11.7649],[7,8.23543],[8,5.764801],[9,4.0353607],[10,2.8247525]],"c":"force4","w":2.4},{"t":"circle","p":[124,110,3],"c":"force4"},{"t":"circle","p":[168,152,3],"c":"force4"},{"t":"circle","p":[212,181.4,3],"c":"force4"},{"t":"circle","p":[256,202,3],"c":"force4"},{"t":"circle","p":[300,216.4,3],"c":"force4"},{"t":"circle","p":[344,226.5,3],"c":"force4"},{"t":"circle","p":[388,233.5,3],"c":"force4"},{"t":"circle","p":[432,238.5,3],"c":"force4"},{"t":"circle","p":[476,241.9,3],"c":"force4"},{"t":"circle","p":[520,244.4,3],"c":"force4"},{"t":"text","p":[252,222],"s":"70% per step","c":"force4","size":11,"a":"end"}]}
---
Overall yield as a function of the number of steps, for constant yields of the single steps. Even high yields, when multiplied many times, lead to a low overall yield.
:::

## What the proof required {#richiesto}

Ingrid closes by listing the hypotheses, because a formula is worth as much as its hypotheses. What was supposed is the steady state, without which the accumulation term would remain; perfect separation, which in reality always leaves a little product in the recycle and a little reactant in the product; the absence of side reactions, which would make the overall yield less than a hundred per cent even with recycle; and one-to-one stoichiometry, which for other ratios adds only a coefficient. None of these hypotheses is exotic, and all have to be verified before applying the formulas to a real plant.

## A special case: two reactants {#due}

Elif asks what happens when there are two reactants and only one is recycled, as in the furnace where the hydrogen goes back while the ilmenite passes through the bed only once. Ingrid does the balance again with two boundaries.

For hydrogen the formulas just derived hold, with $X$ the conversion of hydrogen per pass: the flow in the reactor is $F_{\mathrm{H}}/X$ and the recycle the difference. For ilmenite, which does not come back, the yield coincides with the fraction converted in a single pass, and everything that does not react comes out with the solid residue. The two reactants therefore have different fates, and the overall balance of the plant closes at a hundred per cent for hydrogen and at 40 per cent for ilmenite.

From this follows the reason why the colony digs thirty-one tonnes of ore for every tonne of oxygen while using up very little hydrogen: hydrogen is a reactant that goes round, ilmenite is a reactant that passes through. In industrial processes one always tries to make what is expensive go round and what is plentiful pass through, and the geography of the planet decides which of the two is which.

## Questions {#esercizi}

::: esercizio The imperfect recycle [avanzato]
If the separator leaves 5 per cent of the product formed in the recycle, and that product then leaves with the purge, what is the overall yield of the plant with a conversion per pass of 20 per cent?
>>> soluzione
The product that goes back continues to circulate and is lost only with the purge. If all the product held back is finally recovered in the following rounds, the yield stays close to a hundred per cent; if instead the purge eliminates it, the loss is the fraction of recycle purged multiplied by 5 per cent, and has to be calculated case by case from the balance of the product.
:::

::: esercizio The reactor’s flow [avanzato]
A reactor has to produce 50 moles a minute of product with a conversion per pass of 8 per cent. What are $G$ and $R$?
>>> soluzione
$G = 50/0.08 = 625$ moles a minute; $R = 625 - 50 = 575$ moles a minute, that is, 11.5 times the fresh feed.
:::
