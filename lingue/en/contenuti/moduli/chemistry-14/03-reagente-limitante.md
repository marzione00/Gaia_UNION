---
id: m03
titolo: The reactant that runs out first
sottotitolo: The limiting reactant and the one in excess, the theoretical yield and the real one, the extent of a reaction and the yields of reactions in several steps, followed in the fuel cell that powers the observatory of {{pianeta}} during its long nights and in the colony’s reactor
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:osservatorio
concetti: limiting reactant and excess reactant; theoretical yield and percentage yield; extent of reaction; multi-step reactions; stoichiometric ratios between moles
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 4-4; IUPAC, Compendium of Chemical Terminology (Gold Book), entries “extent of reaction” and “yield”; J. Larminie, A. Dicks, Fuel Cell Systems Explained, 2nd edition, Wiley, 2003, chapters 1 and 2; Book of the galaxy, chapter “Stoichiometry and limiting reactant”, sections “The limiting reactant”, “The extent of a reaction” and “Reactions in several steps”
---
## The observatory’s night {#notte}

On {{pianeta}} the day lasts about {{dayH|0}} hours, and a night lasts about twenty. The observatory, on a hill south of {{colonia}}, works precisely at night, and its energy then comes from a fuel cell that combines hydrogen and oxygen stored in cylinders during the day:

$$\mathrm{2\,H_2 + O_2 \longrightarrow 2\,H_2O} .$$

One evening Rafaela Sotomayor, who looks after the fuel cells of the vehicles and the plants, checks the cylinders before sunset: five kilograms of hydrogen and 32 kilograms of oxygen. Henrique Lacerda, who has come up to the observatory with the class, asks the students which of the two gases will run out first.

## The limiting reactant {#limitante}

When the reactants are not in the proportions of the equation, one of the two is used up before the other, and the reaction stops. That reactant is called limiting; the other, part of which is left over, the reactant in excess. To find it one has to reason in moles, leaving masses aside. Five kilograms of hydrogen are about 2480 moles; 32 kilograms of oxygen are 1000 moles. A safe method divides the moles of each reactant by its coefficient: for hydrogen $2480/2 = 1240$, for oxygen $1000/1 = 1000$. The reactant with the smaller number is the limiting one: oxygen. When the thousand moles of oxygen have run out, they will have consumed two thousand moles of hydrogen, and about 480 will be left, almost a kilogram.

The students notice that, looking at the masses, it seemed the other way round: 32 kilograms of oxygen against five of hydrogen. But a molecule of hydrogen weighs sixteen times less than one of oxygen, and the five kilograms contain many more molecules. The comparison between reactants is always made in moles, divided by the coefficients.

::: figura libro-limitante
{"w":640,"h":260,"items":[{"t":"circle","p":[53,60,9],"c":"ax"},{"t":"circle","p":[67,60,9],"c":"ax"},{"t":"circle","p":[113,60,9],"c":"ax"},{"t":"circle","p":[127,60,9],"c":"ax"},{"t":"circle","p":[53,110,9],"c":"ax"},{"t":"circle","p":[67,110,9],"c":"ax"},{"t":"circle","p":[113,110,9],"c":"ax"},{"t":"circle","p":[127,110,9],"c":"ax"},{"t":"circle","p":[83,160,9],"c":"ax"},{"t":"circle","p":[97,160,9],"c":"ax"},{"t":"circle","p":[209,80,14],"c":"force4"},{"t":"circle","p":[231,80,14],"c":"force4"},{"t":"circle","p":[209,140,14],"c":"force4"},{"t":"circle","p":[231,140,14],"c":"force4"},{"t":"arrow","p":[290,110,350,110],"c":"force3","w":2.4,"head":9},{"t":"circle","p":[410,70,14],"c":"force4"},{"t":"circle","p":[395,81,9],"c":"ax"},{"t":"circle","p":[425,81,9],"c":"ax"},{"t":"circle","p":[490,70,14],"c":"force4"},{"t":"circle","p":[475,81,9],"c":"ax"},{"t":"circle","p":[505,81,9],"c":"ax"},{"t":"circle","p":[410,140,14],"c":"force4"},{"t":"circle","p":[395,151,9],"c":"ax"},{"t":"circle","p":[425,151,9],"c":"ax"},{"t":"circle","p":[490,140,14],"c":"force4"},{"t":"circle","p":[475,151,9],"c":"ax"},{"t":"circle","p":[505,151,9],"c":"ax"},{"t":"circle","p":[573,110,9],"c":"ax"},{"t":"circle","p":[587,110,9],"c":"ax"},{"t":"poly","pts":[[560,90],[600,90],[600,130],[560,130]],"close":true,"c":"force","w":1.4,"dash":true},{"t":"text","p":[140,220],"s":"5 H₂ + 2 O₂","c":"ax","size":13},{"t":"text","p":[470,220],"s":"4 H₂O","c":"ax","size":13},{"t":"text","p":[580,220],"s":"1 H₂","c":"force","size":13},{"t":"text","p":[330,246],"s":"the oxygen finishes first: it is the limiting reactant","c":"muted","size":11}]}
---
Five molecules of hydrogen and two of oxygen. The two oxygen molecules are enough for four hydrogen molecules; when they are finished four molecules of water have formed, and one hydrogen molecule is left unused.
:::

## The theoretical yield {#teorica}

The limiting reactant fixes the maximum quantity of product, the theoretical yield. A thousand moles of oxygen give two thousand moles of water, 36 kilograms: it is the most the cell can produce with those cylinders. For the fuel cell water is a precious by-product, which the observatory collects and takes back to the colony; but what matters most is the energy. Every mole of hydrogen consumed releases, in an ideal cell, about 237 kilojoules of electrical energy; the observatory’s cell converts about sixty per cent of it. Two thousand moles of hydrogen therefore give about 280 megajoules, a little under 80 kilowatt-hours: over twenty hours, about four kilowatts on average, enough for the telescopes, the cameras and the heating.

## The real yield and the percentage yield {#percentuale}

In practice a reaction often gives less product than the theoretical yield: part of the reactants does not react, side reactions consume reactants, part of the product is lost along the way. The ratio between the quantity obtained and the theoretical yield, multiplied by a hundred, is the percentage yield. In the colony’s Sabatier reactor, in one hour 10.0 moles of carbon dioxide and 36.0 of hydrogen go in. Dividing by the coefficients, 10.0 and 9.0: the limiting reactant is hydrogen, and the theoretical yield is 9.0 moles of methane. The reactor’s register measures 8.6 moles of methane at the outlet: a yield of 96 per cent. The rest of the hydrogen comes out unreacted, because the reaction reaches an equilibrium and never goes fully to completion, and it is sent back to the reactor’s inlet.

## The extent of a reaction {#avanzamento}

To follow a reaction as it proceeds, chemists use a single quantity, the extent, indicated by the Greek letter $\xi$. For every substance, the amount present at a given instant is

$$n_i = n_{i,0} + \nu_i\,\xi ,$$

where $n_{i,0}$ is the initial amount and $\nu_i$ the stoichiometric coefficient, negative for reactants and positive for products. In the fuel cell, with $\nu = -2$ for hydrogen, $-1$ for oxygen and $+2$ for water, after an extent of 300 moles $2480 - 600 = 1880$ moles of hydrogen and $1000 - 300 = 700$ of oxygen are left, and 600 moles of water have formed. The maximum value of the extent is fixed by the reactant that reaches zero first: for oxygen $\xi = 1000$, for hydrogen $\xi = 1240$. The smaller, a thousand, is the real one, and again indicates oxygen as the limiting reactant. The method of moles divided by coefficients, used before, is precisely the calculation of the maximum extent.

::: figura libro-avanzamento
{"w":620,"h":306,"items":[{"t":"axes","o":[80,250],"x":[460,""],"y":[200,""],"sx":380,"sy":60,"xt":[[0.25,"0.25"],[0.5,"0.50"],[0.75,"0.75"],[1,"1.00"]],"yt":[[1,"1"],[2,"2"],[3,"3"]]},{"t":"text","p":[40,30],"s":"amount (mol)","c":"ax","size":12,"a":"start"},{"t":"text","p":[560,292],"s":"extent ξ (mol)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":380,"sy":60,"pts":[[0,2],[1,1]],"c":"force2","w":2.6},{"t":"text","p":[468,194],"s":"N₂  1","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":380,"sy":60,"pts":[[0,3],[1,0]],"c":"force4","w":2.6},{"t":"text","p":[468,254],"s":"H₂  0","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":380,"sy":60,"pts":[[0,0],[1,2]],"c":"force3","w":2.6},{"t":"text","p":[468,134],"s":"NH₃  2","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":380,"sy":60,"pts":[[1,0],[1,3.1]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[456,58],"s":"H₂ used up","c":"muted","size":11,"a":"end"}]}
---
Amounts of nitrogen, hydrogen and ammonia as a function of the extent, starting from $2$ moles of nitrogen and $3$ of hydrogen. The hydrogen runs out at $\xi=1\un{mol}$: $1$ mole of nitrogen is left and $2$ moles of ammonia have formed.
:::

## A graph of the extent {#grafico}

Henrique draws a graph on the observatory’s blackboard. On the horizontal axis he puts the extent, from zero to 1240 moles; on the vertical one the amounts of the three substances. Hydrogen is a straight line going down from 2480 with slope two, oxygen a straight line going down from a thousand with slope one, water a straight line going up from zero with slope two. The line for oxygen touches zero first, at an extent of a thousand: there the graph stops, because no substance can have a negative amount. At that point one reads at a glance the amount of water formed, two thousand moles, and that of hydrogen left over, 480. The graph shows what limiting means: it is the reactant whose line arrives at zero first.

## Atom economy {#economia}

A reaction can have a yield of a hundred per cent and still waste most of the atoms, if it produces, besides the product wanted, substances that are of no use. To measure this chemists use atom economy, the ratio between the mass of the desired product and the total mass of the reactants. In the Sabatier reactor, if the product wanted were only methane, the atom economy would be $16.04/(44.01 + 8.06) \approx 31$ per cent: two thirds of the mass come out as water. But in the colony the water goes back to electrolysis, and the overall process, from carbon dioxide and water to methane and oxygen, uses all the atoms: both products are needed. A well-designed process closes its cycles, and what seems waste in one step becomes the reactant of another.

## Reactions in several steps {#passaggi}

Many productions pass through several reactions in sequence. The colony’s methane is born in two steps: the electrolysis of water produces hydrogen, the Sabatier reactor combines it with carbon dioxide. To know how much water is needed for every mole of methane, the ratios are linked together: one mole of methane requires four moles of hydrogen, which require four moles of water. But the Sabatier reactor gives back two moles of water for every mole of methane, and these return to electrolysis: the net consumption is two moles of water per mole of methane. Combining the two equations, and cancelling the hydrogen that appears on both sides, one obtains the overall reaction:

$$\mathrm{CO_2 + 2\,H_2O \longrightarrow CH_4 + 2\,O_2} .$$

The yields of the single steps multiply. If the electrolysis has a yield of 99 per cent, the reactor of 96 and the purification and compression of the methane of 98, the overall yield is $0.99 \times 0.96 \times 0.98 \approx 0.93$. In a process of ten steps, each with a yield of ninety per cent, the overall yield falls below thirty-five per cent: this is why chemists who design long syntheses try to reduce the number of steps.

## When the limiting reactant cannot be seen {#nascosto}

Sometimes the limiting reactant is obvious, as when a match is burnt in the air: the match runs out before the oxygen. At other times it is hidden, and is discovered only with numbers. In Signe Nyhus’s greenhouses, for example, the growth of the plants stops when the nutrient that is scarcest with respect to the need runs out, even if the others are plentiful: it is the same idea as the limiting reactant, applied to biology, and the colony uses it to decide which fertiliser to add. When the proportions of the reactants are close to those of the equation, intuition is easily deceived, and calculating the moles divided by the coefficients is the only safe way to decide.

## Why leave a reactant in excess {#eccesso}

Rafaela explains to the class that the reactant in excess is often a choice. In fuel cells hydrogen is fed in slight excess, because an electrode short of hydrogen is damaged; in the Sabatier reactor, Olumide prefers an excess of carbon dioxide, which costs less than hydrogen and is easy to recirculate. The less precious reactant is put in excess, so as to use to the full the one that costs more.

## What to remember {#ricordare}

The limiting reactant is found by dividing the moles of each reactant by its coefficient: the smallest number indicates the limiting one, and coincides with the maximum extent. The theoretical yield is calculated from the limiting reactant; the percentage yield compares the product obtained with the theoretical one. In reactions in several steps the ratios are linked together and the yields multiply. The reactant in excess is chosen, when possible, from those that cost less or are easily recovered, and the by-products of one step become, in well-designed processes, the reactants of another.

## Questions {#esercizi}

::: esercizio Another night [avanzato]
The cylinders contain 4.0 kilograms of hydrogen and 40 kilograms of oxygen. Which reactant is limiting, how much water forms at most and how much is left of the reactant in excess?
>>> soluzione
Hydrogen: $4000/2.016 \approx 1984$ moles, divided by two 992; oxygen: 1250 moles. The limiting reactant is hydrogen. 1984 moles of water form, about 35.7 kilograms; of the oxygen 992 moles react and 258 are left, about 8.3 kilograms.
:::

::: esercizio The yield of a synthesis [medio]
A synthesis in four steps has yields of 90, 85, 95 and 80 per cent. What is the overall yield?
>>> soluzione
$0.90 \times 0.85 \times 0.95 \times 0.80 \approx 0.58$: about 58 per cent.
:::
