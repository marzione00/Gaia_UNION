---
id: m02
titolo: From moles to masses, gases and solutions
sottotitolo: How a balanced equation becomes a chain of calculations, from the moles of a reactant to the moles of a product, and from these to grams, litres of gas at the pressure of {{pianeta}} and millilitres of solution, with net ionic equations, in the laboratory of the weather station
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: stoichiometric ratios between moles; mass-to-mass calculations; stoichiometry with gases and solutions; net ionic equations; chemical equations and balancing
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 4-1, 4-2, 4-3 and 6-5; D. C. Harris, Quantitative Chemical Analysis, 9th edition, Freeman, 2015, chapter 1; Book of the galaxy, chapter “Stoichiometry and limiting reactant”, sections “Ratios between chemical amounts”, “Calculations with masses”, “Gases and solutions in the calculations” and “Ionic equations”
c-vm: 8.314*T/pPa*1000
---
## The station’s balloons {#palloni}

The weather station of {{pianeta}}, a few hours’ walk from {{colonia}}, launches a sounding balloon filled with hydrogen every day. The hydrogen is produced on the spot, by splitting water with the current of a small electrolyser. Henrique Lacerda takes the class there and proposes a concrete problem: how much water is needed to fill a balloon? The question is concrete, because the station’s water arrives from the colony once a month, in jerrycans, and every litre used for hydrogen is a litre taken away from the technicians’ other needs. To answer it one has to go through the whole chain of stoichiometry: from the balanced reaction to moles, from moles to grams and litres.

## Mole ratios {#rapporti}

The balanced equation says in what proportions the substances react, in molecules and therefore in moles. For the electrolysis of water,

$$\mathrm{2\,H_2O \longrightarrow 2\,H_2 + O_2} ,$$

two moles of water give two moles of hydrogen and one of oxygen. Every pair of substances has its stoichiometric ratio: two moles of hydrogen for two of water, that is, one to one; one of oxygen for two of water, that is, one to two. The ratio is used as a conversion factor: to know how many moles of oxygen are obtained from 10.0 moles of water one multiplies by a half, and finds 5.0 moles. For the Sabatier reactor, $\mathrm{CO_2 + 4\,H_2 \rightarrow CH_4 + 2\,H_2O}$, 10.0 moles of carbon dioxide need 40.0 moles of hydrogen, and 10.0 moles of methane and 20.0 of water are obtained.

## The chain of calculations {#catena}

Almost every stoichiometry problem follows the same chain in three steps. The given quantity is turned into moles; the stoichiometric ratio is used to pass to the moles of the substance sought; these are turned into the quantity required. The conversions between moles and other quantities are always the same: for a mass one divides or multiplies by the molar mass; for a gas one uses the equation of state; for a solution the molarity.

An example with masses. How much oxygen is needed to burn 100 grams of methane, according to $\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}$? First step: $100/16.04 \approx 6.23$ moles of methane. Second: the ratio is two to one, so 12.47 moles of oxygen are needed. Third: $12.47 \times 32.00 \approx 399$ grams. It takes almost four times the mass of the methane: whether the coefficients are equal or different says nothing about the masses, until one goes through the molar masses.

::: figura libro-mappa
{"w":652,"h":246,"items":[{"t":"rect","p":[14,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[14,40],[134,40],[134,92],[14,92]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[74,63],"s":"mass of A","c":"ax","size":12},{"t":"text","p":[74,80],"s":"g","c":"muted","size":10},{"t":"rect","p":[182,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[182,40],[302,40],[302,92],[182,92]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[242,63],"s":"moles of A","c":"ax","size":12},{"t":"text","p":[242,80],"s":"mol","c":"muted","size":10},{"t":"rect","p":[350,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[350,40],[470,40],[470,92],[350,92]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[410,63],"s":"moles of B","c":"ax","size":12},{"t":"text","p":[410,80],"s":"mol","c":"muted","size":10},{"t":"rect","p":[518,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[518,40],[638,40],[638,92],[518,92]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[578,63],"s":"mass of B","c":"ax","size":12},{"t":"text","p":[578,80],"s":"g","c":"muted","size":10},{"t":"arrow","p":[138,66,178,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[158,30],"s":"/ M(A)","c":"force","size":12},{"t":"arrow","p":[306,66,346,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[326,30],"s":"× b/a","c":"force","size":12},{"t":"arrow","p":[474,66,514,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[494,30],"s":"× M(B)","c":"force","size":12},{"t":"rect","p":[92,150,150,52],"c":"body","r":6},{"t":"poly","pts":[[92,150],[242,150],[242,202],[92,202]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[167,173],"s":"solution of A","c":"ax","size":12},{"t":"text","p":[167,190],"s":"volume and concentration","c":"muted","size":10},{"t":"rect","p":[272,150,150,52],"c":"body","r":6},{"t":"poly","pts":[[272,150],[422,150],[422,202],[272,202]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[347,173],"s":"gas A","c":"ax","size":12},{"t":"text","p":[347,190],"s":"volume, T and P","c":"muted","size":10},{"t":"arrow","p":[172,148,212,96],"c":"force","w":2,"head":8},{"t":"text","p":[158,124],"s":"n = cV","c":"force","size":11,"a":"end"},{"t":"arrow","p":[342,148,278,96],"c":"force","w":2,"head":8},{"t":"text","p":[348,124],"s":"n = PV/RT","c":"force","size":11,"a":"start"},{"t":"text","p":[330,232],"s":"a and b: coefficients of A and B in the balanced equation","c":"muted","size":11}]}
---
The path of stoichiometric calculations. Masses are converted into moles with the molar masses, volumes of solutions with the molarity, volumes of gases with the equation of state; the passage from one substance to the other always takes place in moles, with the ratio of the coefficients.
:::

## Gases {#gas}

When a reactant or a product is a gas, the third step uses the equation of state, $V = nRT/P$. The conditions matter. In the open on {{pianeta}}, at about {{pBar|1}} bars and {{Tc|0}} degrees, a mole of gas occupies about {{vm|1}} litres; in the colony, at one bar and the same temperature, about 24.4.

The station’s balloon has to contain two cubic metres of hydrogen at the pressure and temperature of the outside air. The moles are

$$n = \frac{PV}{RT} = \frac{2.66\cdot10^{5} \times 2.0}{8.314 \times 293} \approx 218\ \text{mol} .$$

The one-to-one ratio between hydrogen and water says that 218 moles of water are needed, that is, $218 \times 18.02 \approx 3.9$ kilograms: a little under four litres of water for one balloon. The electrolysis also produces 109 moles of oxygen, which the station keeps in a cylinder for the suits.

## The solutions {#soluzioni}

When a reactant is in solution, the first or the third step uses the molarity: $n = cV$. The station’s laboratory neutralises its acidic waste solutions with sodium hydroxide. For 25.0 millilitres of 0.100 M sulfuric acid, according to $\mathrm{H_2SO_4 + 2\,NaOH \rightarrow Na_2SO_4 + 2\,H_2O}$: the moles of acid are $0.100 \times 0.0250 = 2.50\cdot10^{-3}$; those of hydroxide twice as many, $5.00\cdot10^{-3}$; with 0.150 M hydroxide it takes $5.00\cdot10^{-3}/0.150 \approx 0.0333$ litres, that is, 33.3 millilitres. The factor of two in the equation is the point where mistakes are most often made: sulfuric acid has two hydrogens to give up.

## An example with three conversions {#esempio}

The same scheme holds even when the steps are of different types. The station’s laboratory sometimes prepares hydrogen in small quantities by dissolving zinc in hydrochloric acid, according to $\mathrm{Zn + 2\,HCl \rightarrow ZnCl_2 + H_2}$. With 5.0 grams of zinc, molar mass 65.38, there are 0.0765 moles. Twice as many moles of acid are needed, 0.153, which with 2.0 M acid occupy 76.5 millilitres. The result is 0.0765 moles of hydrogen, which in the air of the station occupy about 0.70 litres, and in a room at one bar about 1.9. Three different conversions, from a mass to a volume of solution and to a volume of gas, all pass through the same number, the moles of zinc.

## When a reactant is impure {#purezza}

Real reactants contain impurities. The limestone that the colony heats to produce calcium oxide, $\mathrm{CaCO_3 \rightarrow CaO + CO_2}$, contains about 92 per cent calcium carbonate; the rest is sand and clay, which do not react. From ten grams of limestone one therefore obtains the moles of 9.2 grams of carbonate, 0.0919, and as many moles of carbon dioxide, about 4.0 grams, instead of the 4.4 that pure carbonate would give. Before every calculation it is worth asking what part of the material weighed really takes part in the reaction: the purity is applied at the first step of the chain, when the mass is turned into moles.

## Significant figures {#cifre}

A last warning concerns the precision of the results. A stoichiometric calculation cannot be more precise than the data it starts from. If the mass of methane is known to three figures, 100 grams, the result is written with three figures, 399 grams, even if the calculator shows 399.0025. The molar masses of the tables, known to four or five figures, seldom limit the precision; it is limited by laboratory measurements, balances, pipettes and pressure gauges. In the modules, intermediate results are kept with one extra figure, and rounded only at the end.

## Moles as a currency {#valuta}

Henrique offers the students an image for remembering the chain. Moles are like the currency of a market in which every substance has its exchange rate: the molar mass for grams, the molar volume for litres of gas, the molarity for litres of solution. To pass from the grams of one substance to the litres of another one always goes through the common currency, avoiding a direct exchange, and the stoichiometric ratio is the exchange rate between the moles of the two substances. Writing the units at every step, and cancelling them like fractions, is the safest way to avoid mistakes. If grams are left at the end when one was looking for litres, a link is missing from the chain.

## From the station to the colony {#colonia}

The same sums, on a larger scale, decide the life of the colony. Three hundred people breathe about 250 kilograms of oxygen every day, that is, about 7900 moles. To obtain them by electrolysis takes twice as many moles of water, about 15,800, that is, about 284 kilograms of water a day; and the electrolysis also releases about 32 kilograms of hydrogen, which go to the Sabatier reactor. The next module follows that hydrogen through the reactor and shows what happens when the reactants do not arrive in the right proportions.

## Net ionic equations {#ioniche}

Many reactions in solution involve only some of the ions present. When silver nitrate and sodium chloride are mixed, solid silver chloride forms, while the sodium and nitrate ions stay in solution as before. The complete equation,

$$\mathrm{AgNO_3(aq) + NaCl(aq) \longrightarrow AgCl(s) + Na{}NO_3(aq)} ,$$

can be rewritten by separating the strong electrolytes into their ions, and removing the ions that appear the same on both sides, called spectator ions. What is left is the net ionic equation:

$$\mathrm{Ag^+(aq) + Cl^-(aq) \longrightarrow AgCl(s)} .$$

The net equation shows what really happens, and holds for any soluble silver salt and any soluble chloride. Neutralisations between strong acids and strong bases also have the same net equation, $\mathrm{H^+ + OH^- \rightarrow H_2O}$. A net ionic equation is balanced when both the atoms and the charges are balanced.

## A check with the masses {#controllo}

Henrique closes with a check that every student has to make. In the chain of calculations, at the end, the total mass of the calculated products must equal that of the reactants consumed. In the methane example: 100 grams of methane plus 399 of oxygen make 499; the products are $6.23 \times 44.01 \approx 274$ grams of carbon dioxide and $12.47 \times 18.02 \approx 225$ of water, 499 in all. If the sum does not agree, there is a mistake in the coefficients or in the molar masses. The check takes a few seconds and uncovers most slips, including the most common, a forgotten coefficient.

## What to remember {#ricordare}

Stoichiometric calculations always pass through moles. The coefficients of the balanced equation give the mole ratios; molar masses, the equation of state and molarity link moles to grams, litres of gas and volumes of solution. Net ionic equations show only the species that react, and have to be balanced for atoms and for charges. Impurities are removed at the first step, and the precision of the result is that of the starting data.

## Questions {#esercizi}

::: esercizio The oxygen from electrolysis [medio]
How many grams of oxygen are obtained from the electrolysis of a kilogram of water?
>>> soluzione
A kilogram of water is $1000/18.02 \approx 55.5$ moles, which give 27.8 moles of oxygen, that is, about 888 grams.
:::

::: esercizio The carbon dioxide for methane [medio]
How many cubic metres of carbon dioxide, at the pressure and temperature of the air of {{pianeta}}, does the reactor consume to produce a kilogram of methane?
>>> soluzione
A kilogram of methane is $1000/16.04 \approx 62.3$ moles, and as many moles of carbon dioxide are needed: $V = 62.3 \times 8.314 \times 293/2.66\cdot10^5 \approx 0.57$ cubic metres.
:::
