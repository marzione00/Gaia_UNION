---
unit: chemistry-14
titolo: Stoichiometry and limiting reactant
sottotitolo: Balanced equations, mole ratios, calculations with masses, volumes and solutions
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §4-1–4-4, 4-6
---

## Before you start {#apertura}

The engines of the station’s service module burn hydrogen with oxygen. If the tanks are not loaded in the right ratio, part of one of the two gases stays unused and becomes nothing more than a weight to be carried. To know how much to load we need a balanced equation and a little arithmetic with moles: **stoichiometry**, from the Greek *stoicheion*, element, and *metron*, measure.

The chapter [The mole and the amount of substance](unit:chemistry-03) introduced the reading of a chemical equation in moles, with an example in which the reactants were exactly in the proportions of the equation. This chapter develops the method for any reaction: writing and balancing equations, translating them into ratios between chemical amounts, passing from these to masses, volumes of gases and volumes of solutions, and establishing which reactant runs out first when the reactants are not in the proportions of the equation.

::: obiettivi
- state the law of conservation of mass and interpret it at the atomic level;
- write and balance chemical equations, also with the algebraic method;
- use the coefficients of a balanced equation as ratios between chemical amounts;
- calculate masses, volumes of gases and volumes of solutions of reactants and products;
- identify the limiting reactant and calculate the amount of excess reactant left over;
- describe the progress of a reaction with the extent of reaction.
:::

For calculations with gases we use the equation of state of the chapter [Gases and the gaseous state](unit:chemistry-10), for those with solutions the molarity of the chapter [Solutions and concentration](unit:chemistry-12). The next chapter, [Yield and mass balances](unit:chemistry-15), will compare the amounts calculated here with those actually obtained.

## The conservation of mass {#lavoisier}

Until the second half of the eighteenth century many chemical phenomena seemed to create or destroy matter. A metal heated in air increased in weight; wood on burning was reduced to a handful of ash. Antoine-Laurent Lavoisier, in Paris, carried out the reactions in closed vessels, weighing reactants, products and the gases involved on balances of exceptional precision for the time. He found that the total mass stayed the same: the calcined metal increased in weight by exactly as much as the air in the vessel decreased, because it had combined with a part of it, oxygen. In the *Traité élémentaire de chimie*, of 1789, he stated the principle as the foundation of the whole of chemistry: in every operation the amount of matter is the same before and after.

One of the most famous experiments lasted twelve days. Lavoisier heated some mercury in a retort connected to a bell jar full of air, closed over a trough of mercury. Little by little a red powder, mercury oxide, formed on the surface of the metal, and the volume of the air in the jar decreased by about one sixth; the air left no longer supported either combustion or life. On collecting the red powder and heating it more strongly, Lavoisier obtained mercury again and a volume of gas equal to that which had disappeared, in which a candle burned with a dazzling light. The gas was oxygen, which Lavoisier recognised as an element and as the protagonist of combustion. The weighings added up: the metal and the gas combined and separated without anything being created or lost.

The **law of conservation of mass** has a simple explanation in atomic theory. In a chemical reaction the atoms are conserved: they separate and recombine in a different way. The number of atoms of each element stays the same, and with it the total mass.

::: figura atomi
{"w":600,"h":252,"items":[{"t":"circle","p":[73,80,9],"c":"ax"},{"t":"circle","p":[87,80,9],"c":"ax"},{"t":"circle","p":[73,130,9],"c":"ax"},{"t":"circle","p":[87,130,9],"c":"ax"},{"t":"circle","p":[189,105,14],"c":"force4"},{"t":"circle","p":[211,105,14],"c":"force4"},{"t":"text","p":[140,110],"s":"+","c":"ax","size":20},{"t":"arrow","p":[260,105,330,105],"c":"force3","w":2.4,"head":9},{"t":"circle","p":[400,85,14],"c":"force4"},{"t":"circle","p":[385,96,9],"c":"ax"},{"t":"circle","p":[415,96,9],"c":"ax"},{"t":"circle","p":[500,85,14],"c":"force4"},{"t":"circle","p":[485,96,9],"c":"ax"},{"t":"circle","p":[515,96,9],"c":"ax"},{"t":"text","p":[140,190],"s":"2 H₂ + O₂","c":"ax","size":14},{"t":"text","p":[450,190],"s":"2 H₂O","c":"ax","size":14},{"t":"text","p":[140,214],"s":"4 H atoms, 2 O atoms","c":"muted","size":11},{"t":"text","p":[450,214],"s":"4 H atoms, 2 O atoms","c":"muted","size":11},{"t":"text","p":[140,236],"s":"3 molecules · 36.03 g","c":"muted","size":11},{"t":"text","p":[450,236],"s":"2 molecules · 36.03 g","c":"muted","size":11}]}
---
The reaction between hydrogen and oxygen at the level of the molecules. The number of molecules changes, from three to two; the number of atoms of each element and the total mass stay the same.
:::

Strictly speaking, mass is conserved only to an excellent approximation. A reaction that releases energy also loses a tiny mass, according to Einstein’s relation $E=mc^2$: the combustion of $2.016\un{g}$ of hydrogen, which releases about $286\un{kJ}$, corresponds to a loss of about $3\times10^{-12}\un{kg}$, three billionths of a gram, well below what a balance can measure. For chemistry the conservation of mass remains exact in practice; in nuclear reactions, where the energies are millions of times greater, the mass defect becomes measurable.

## Writing and balancing an equation {#bilanciamento}

A **chemical equation** describes a reaction with the formulas of the reactants, to the left of the arrow, and of the products, to the right. The physical state of each substance is shown in brackets: $\mathrm{(s)}$ solid, $\mathrm{(l)}$ liquid, $\mathrm{(g)}$ gas, $\mathrm{(aq)}$ in aqueous solution. The numbers in front of the formulas, the **stoichiometric coefficients**, guarantee that every element appears with the same number of atoms on the two sides: the equation is then **balanced**.

To balance an equation we change only the coefficients, never the formulas: changing a subscript would turn one substance into another. Writing $\mathrm{H_2O_2}$ in place of $\mathrm{H_2O}$ would balance the oxygen atoms of the reaction between hydrogen and oxygen, though it would describe the formation of hydrogen peroxide, a different substance.

::: metodo Balancing an equation by trial and error
1. Write the correct formulas of reactants and products.
2. Start from the element that appears in the fewest substances, usually a metal or carbon; leave hydrogen and oxygen until the end, and the elements that appear on their own until the very end.
3. Balance one element at a time, adjusting the coefficients; treat as a unit the groups of atoms, such as sulfate or nitrate, that pass unchanged from one side to the other.
4. If necessary, use a fraction temporarily, and at the end multiply all the coefficients by the denominator.
5. Check the number of atoms of each element and, for ionic equations, the total charge on the two sides.
:::

::: esempio The combustion of butane
Balance the combustion of butane, the gas of cigarette lighters: $\mathrm{C_4H_{10}}+\mathrm{O_2}\to\mathrm{CO_2}+\mathrm{H_2O}$.

Carbon appears in a single substance on each side: we need $4\,\mathrm{CO_2}$. Hydrogen: ten atoms on the left, that is, $5\,\mathrm{H_2O}$ on the right. The oxygen on the right is now $4\times2+5=13$ atoms, which require $\tfrac{13}2\,\mathrm{O_2}$. Multiplying everything by two:
$$2\,\mathrm{C_4H_{10}(g)}+13\,\mathrm{O_2(g)}\longrightarrow8\,\mathrm{CO_2(g)}+10\,\mathrm{H_2O(l)}.$$
Check: $8$ atoms of carbon, $20$ of hydrogen and $26$ of oxygen on each side.
:::

::: approfondimento Balancing as a system of equations
Every chemical equation can also be balanced with algebra. We assign an unknown coefficient to each substance and write, for each element, that the number of atoms on the left is equal to that on the right. For the combustion of butane, with coefficients $a\,\mathrm{C_4H_{10}}+b\,\mathrm{O_2}\to c\,\mathrm{CO_2}+d\,\mathrm{H_2O}$, we obtain the system
$$\begin{aligned}\mathrm C:&\quad4a=c,\\ \mathrm H:&\quad10a=2d,\\ \mathrm O:&\quad2b=2c+d.\end{aligned}$$
There are three equations and four unknowns: the coefficients are determined up to a common factor, as must be the case, because multiplying a balanced equation by any number gives another balanced equation. Setting $a=2$ we find $c=8$, $d=10$, $b=13$. The algebraic method is the safest for complicated equations, such as those of many oxidation and reduction reactions, and is the one used by computer programs.
:::

## Types of reaction {#tipi}

Chemical reactions are countless, though many fall into a few recurring patterns, which help to predict the products and to write the equations.

- **Synthesis**, or combination: two or more substances form a single product, as in the formation of magnesium oxide, $2\,\mathrm{Mg}+\mathrm{O_2}\to2\,\mathrm{MgO}$, the dazzling white light of old photographic flashes.
- **Decomposition**: one substance splits into simpler substances, often on heating, like calcium carbonate, which in lime kilns loses carbon dioxide and becomes calcium oxide, $\mathrm{CaCO_3}\to\mathrm{CaO}+\mathrm{CO_2}$.
- **Combustion**: a substance reacts with oxygen and releases heat and, usually, light; the compounds of carbon and hydrogen on burning completely give carbon dioxide and water.
- **Single displacement**: one element takes the place of another in a compound, like zinc that displaces copper from a solution of copper sulfate, $\mathrm{Zn}+\mathrm{CuSO_4}\to\mathrm{ZnSO_4}+\mathrm{Cu}$.
- **Double displacement**: two ionic compounds in solution exchange their ions, and the reaction takes place if one of the products precipitates, escapes as a gas or is water, as in the precipitation of silver chloride or in the neutralisation between an acid and a base.

Many reactions belong to more than one category: the combustion of magnesium is also a synthesis, and both combustion and single displacement are oxidation and reduction reactions, in which some electrons pass from one substance to another. This deeper classification will be the topic of the chapter [Oxidation, reduction and electrochemistry](unit:chemistry-23).

## Ratios between chemical amounts {#rapporti}

A balanced equation is a recipe in moles. For the synthesis of ammonia,

$$\mathrm{N_2(g)}+3\,\mathrm{H_2(g)}\longrightarrow2\,\mathrm{NH_3(g)},$$

one mole of nitrogen reacts with three moles of hydrogen and forms two moles of ammonia. The coefficients supply the **stoichiometric ratios**, which are used as conversion factors: for each mole of nitrogen consumed two moles of ammonia form, for each mole of ammonia formed $3/2$ moles of hydrogen are consumed. The coefficients concern moles, and masses must be calculated separately: three grams of hydrogen do not react with one gram of nitrogen, because the molar masses of the two substances are different.

The stoichiometric calculation therefore always follows the same path: from the known quantity of the reactant or product A we pass to its moles; with the ratio of the coefficients we pass to the moles of the other substance B; from the moles of B we return to the quantity required.

::: figura mappa
{"w":652,"h":246,"items":[{"t":"rect","p":[14,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[14,40],[134,40],[134,92],[14,92]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[74,63],"s":"mass of A","c":"ax","size":12},{"t":"text","p":[74,80],"s":"g","c":"muted","size":10},{"t":"rect","p":[182,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[182,40],[302,40],[302,92],[182,92]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[242,63],"s":"moles of A","c":"ax","size":12},{"t":"text","p":[242,80],"s":"mol","c":"muted","size":10},{"t":"rect","p":[350,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[350,40],[470,40],[470,92],[350,92]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[410,63],"s":"moles of B","c":"ax","size":12},{"t":"text","p":[410,80],"s":"mol","c":"muted","size":10},{"t":"rect","p":[518,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[518,40],[638,40],[638,92],[518,92]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[578,63],"s":"mass of B","c":"ax","size":12},{"t":"text","p":[578,80],"s":"g","c":"muted","size":10},{"t":"arrow","p":[138,66,178,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[158,30],"s":"/ M(A)","c":"force","size":12},{"t":"arrow","p":[306,66,346,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[326,30],"s":"× b/a","c":"force","size":12},{"t":"arrow","p":[474,66,514,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[494,30],"s":"× M(B)","c":"force","size":12},{"t":"rect","p":[92,150,150,52],"c":"body","r":6},{"t":"poly","pts":[[92,150],[242,150],[242,202],[92,202]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[167,173],"s":"solution of A","c":"ax","size":12},{"t":"text","p":[167,190],"s":"volume and concentration","c":"muted","size":10},{"t":"rect","p":[272,150,150,52],"c":"body","r":6},{"t":"poly","pts":[[272,150],[422,150],[422,202],[272,202]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[347,173],"s":"gas A","c":"ax","size":12},{"t":"text","p":[347,190],"s":"volume, T and P","c":"muted","size":10},{"t":"arrow","p":[172,148,212,96],"c":"force","w":2,"head":8},{"t":"text","p":[158,124],"s":"n = cV","c":"force","size":11,"a":"end"},{"t":"arrow","p":[342,148,278,96],"c":"force","w":2,"head":8},{"t":"text","p":[348,124],"s":"n = PV/RT","c":"force","size":11,"a":"start"},{"t":"text","p":[330,232],"s":"a and b: coefficients of A and B in the balanced equation","c":"muted","size":11}]}
---
The path of stoichiometric calculations. Masses are converted into moles with the molar masses, volumes of solutions with the molarity, volumes of gases with the equation of state; the passage from one substance to the other always takes place in moles, with the ratio of the coefficients.
:::

::: esempio The air for a camping gas cylinder
A camping gas cylinder contains $450\un{g}$ of butane, $M=58.12\un{g/mol}$. Calculate the volume of oxygen, and of air, needed to burn it completely at $25\,^\circ\mathrm{C}$ and $1\un{bar}$.

The butane is $7.74\un{mol}$. From the balanced equation we need $13/2=6.5$ moles of oxygen per mole of butane, that is, $50.3\un{mol}$, which occupy $50.3\times24.79\simeq1250\un{L}$. Oxygen makes up $20.95\%$ of the molecules of air, and the volume of air needed is about $5960\un{L}$, six cubic metres. Using a gas stove in a closed tent quickly consumes the oxygen available and, when oxygen becomes scarce, produces carbon monoxide, which is toxic, in place of carbon dioxide.
:::

## Calculations with masses {#massa-massa}

::: esempio The carbon dioxide from a litre of fuel
Calculate the mass of carbon dioxide produced by the complete combustion of one litre of octane, $\mathrm{C_8H_{18}}$, density $0.703\un{g/mL}$, according to the equation $2\,\mathrm{C_8H_{18}}+25\,\mathrm{O_2}\to16\,\mathrm{CO_2}+18\,\mathrm{H_2O}$.

One litre of octane weighs $703\un{g}$; with $M=114.23\un{g/mol}$ this makes $6.154\un{mol}$. For each mole of octane $16/2=8$ moles of carbon dioxide form: $49.23\un{mol}$, which with $M=44.01\un{g/mol}$ weigh about $2.17\un{kg}$. One litre of fuel, which weighs less than three quarters of a kilogram, produces more than two kilograms of carbon dioxide: the extra mass comes from the oxygen of the air, which binds to the carbon.
:::

The result of the example, which surprises many people, is a direct consequence of the conservation of mass: the products of combustion weigh as much as the fuel plus the oxygen consumed, and the oxygen consumed weighs more than three times the fuel.

::: nota Units as a guide
In stoichiometric calculations it is convenient to carry along the units of measurement and the formulas of the substances, and to treat them as factors that cancel. In the octane example: $703\un{g}\,\mathrm{C_8H_{18}}$ times $1\un{mol}/114.23\un{g}$ gives moles of octane; times $8\un{mol}\,\mathrm{CO_2}/1\un{mol}\,\mathrm{C_8H_{18}}$ gives moles of carbon dioxide; times $44.01\un{g}/1\un{mol}$ gives grams of carbon dioxide. If a factor is written upside down, the units do not cancel, and the mistake is obvious even before doing the sum.
:::

::: esempio Thermite
The reaction between iron(III) oxide and aluminium powder,
$$\mathrm{Fe_2O_3(s)}+2\,\mathrm{Al(s)}\longrightarrow\mathrm{Al_2O_3(s)}+2\,\mathrm{Fe(l)},$$
releases so much heat that it produces molten iron, and is used to weld railway rails. Calculate the mass of aluminium needed for $100\un{g}$ of iron oxide and the mass of iron produced.

The oxide, $M=159.69\un{g/mol}$, corresponds to $0.6262\un{mol}$. We need twice as many moles of aluminium, $1.252\un{mol}$, that is, $33.79\un{g}$, and as many moles of iron form, $69.94\un{g}$. Check: the reactants weigh $133.79\un{g}$; the products $69.94\un{g}$ of iron plus $63.85\un{g}$ of aluminium oxide, that is, $133.79\un{g}$ again.
:::

## Gases and solutions in the calculations {#gas-soluzioni}

When a reactant or product is a gas, the passage between volume and moles is made with the equation of state, $n=PV/(RT)$; at a temperature of $25\,^\circ\mathrm{C}$ and a pressure of $1\un{bar}$, with the molar volume of $24.79\un{L/mol}$. When it is in solution, with the molarity, $n=cV$. The rest of the calculation does not change.

::: esempio Neutralising an acid
Calculate the volume of $0.100\un{M}$ sodium hydroxide needed to neutralise $25.0\un{mL}$ of $0.150\un{M}$ sulfuric acid, according to the equation
$$\mathrm{H_2SO_4(aq)}+2\,\mathrm{NaOH(aq)}\longrightarrow\mathrm{Na_2SO_4(aq)}+2\,\mathrm{H_2O(l)}.$$

The acid present is $0.0250\times0.150=3.75\times10^{-3}\un{mol}$. According to the equation we need two moles of base per mole of acid: $7.50\times10^{-3}\un{mol}$, contained in $7.50\times10^{-3}/0.100=0.0750\un{L}$, that is, $75.0\un{mL}$. Measuring with a burette the volume of base that neutralises a known volume of acid, that is, carrying out a **titration**, is the most common way of determining the concentration of an acid.
:::

::: esempio An impure reactant
The limestone of a quarry contains $92\%$ by mass of calcium carbonate; the rest is clay and sand, which produce no lime. Calculate the maximum mass of calcium oxide obtained from one tonne of limestone with the reaction $\mathrm{CaCO_3}\to\mathrm{CaO}+\mathrm{CO_2}$.

One tonne of limestone contains $920\un{kg}$ of carbonate, $M=100.09\un{g/mol}$, that is, $9.19\times10^3\un{mol}$. As many moles of calcium oxide form, $M=56.08\un{g/mol}$: about $515\un{kg}$. The stoichiometric calculation must always be done on the pure part of the reactant; the mass of the impurities passes intact into the product or into the waste.
:::

## Ionic equations {#ioniche}

When a reaction takes place in aqueous solution between electrolytes, the equation written with the formulas of the compounds hides what really happens. In the precipitation of silver chloride,
$$\mathrm{AgNO_3(aq)}+\mathrm{NaCl(aq)}\longrightarrow\mathrm{AgCl(s)}+\mathrm{NaNO_3(aq)},$$
silver nitrate, sodium chloride and sodium nitrate are in solution as separate ions. Writing them as such we obtain the **complete ionic equation**:
$$\mathrm{Ag^+}+\mathrm{NO_3^-}+\mathrm{Na^+}+\mathrm{Cl^-}\longrightarrow\mathrm{AgCl(s)}+\mathrm{Na^+}+\mathrm{NO_3^-}.$$
The sodium and nitrate ions appear identical on the two sides: they take no part in the reaction, and are called **spectator ions**. Removing them we obtain the **net ionic equation**,
$$\mathrm{Ag^+(aq)}+\mathrm{Cl^-(aq)}\longrightarrow\mathrm{AgCl(s)},$$
which describes the reaction in its essential form: any soluble silver salt, mixed with any soluble chloride, gives the same precipitate. In the same way, the neutralisation of any strong acid with any strong base reduces to $\mathrm{H^+}+\mathrm{OH^-}\to\mathrm{H_2O}$.

In a balanced ionic equation both the atoms and the charges must add up: the sum of the charges on the left must be equal to that on the right. In the net equation of the precipitation the charge is zero on both sides.

## The limiting reactant {#limitante}

In reality reactants are rarely in the exact proportions of the equation. One of the two runs out before the other, and when it is finished the reaction stops, even if some of the other reactant is left. The reactant that runs out first is called the **limiting reactant**, because it limits the amount of product that can form; the other is the **excess reactant**. A workshop with ten bicycle frames and fifteen wheels can assemble only seven bicycles: the wheels, two of which are needed per bicycle, are the limiting “reactant”, and three frames are left unused.

::: figura limitante
{"w":640,"h":260,"items":[{"t":"circle","p":[53,60,9],"c":"ax"},{"t":"circle","p":[67,60,9],"c":"ax"},{"t":"circle","p":[113,60,9],"c":"ax"},{"t":"circle","p":[127,60,9],"c":"ax"},{"t":"circle","p":[53,110,9],"c":"ax"},{"t":"circle","p":[67,110,9],"c":"ax"},{"t":"circle","p":[113,110,9],"c":"ax"},{"t":"circle","p":[127,110,9],"c":"ax"},{"t":"circle","p":[83,160,9],"c":"ax"},{"t":"circle","p":[97,160,9],"c":"ax"},{"t":"circle","p":[209,80,14],"c":"force4"},{"t":"circle","p":[231,80,14],"c":"force4"},{"t":"circle","p":[209,140,14],"c":"force4"},{"t":"circle","p":[231,140,14],"c":"force4"},{"t":"arrow","p":[290,110,350,110],"c":"force3","w":2.4,"head":9},{"t":"circle","p":[410,70,14],"c":"force4"},{"t":"circle","p":[395,81,9],"c":"ax"},{"t":"circle","p":[425,81,9],"c":"ax"},{"t":"circle","p":[490,70,14],"c":"force4"},{"t":"circle","p":[475,81,9],"c":"ax"},{"t":"circle","p":[505,81,9],"c":"ax"},{"t":"circle","p":[410,140,14],"c":"force4"},{"t":"circle","p":[395,151,9],"c":"ax"},{"t":"circle","p":[425,151,9],"c":"ax"},{"t":"circle","p":[490,140,14],"c":"force4"},{"t":"circle","p":[475,151,9],"c":"ax"},{"t":"circle","p":[505,151,9],"c":"ax"},{"t":"circle","p":[573,110,9],"c":"ax"},{"t":"circle","p":[587,110,9],"c":"ax"},{"t":"poly","pts":[[560,90],[600,90],[600,130],[560,130]],"close":true,"c":"force","w":1.4,"dash":true},{"t":"text","p":[140,220],"s":"5 H₂ + 2 O₂","c":"ax","size":13},{"t":"text","p":[470,220],"s":"4 H₂O","c":"ax","size":13},{"t":"text","p":[580,220],"s":"1 H₂","c":"force","size":13},{"t":"text","p":[330,246],"s":"the oxygen finishes first: it is the limiting reactant","c":"muted","size":11}]}
---
Five molecules of hydrogen and two of oxygen. The two oxygen molecules are enough for four hydrogen molecules; when they are finished four molecules of water have formed, and one hydrogen molecule is left unused.
:::

::: metodo Finding the limiting reactant
1. Write the balanced equation.
2. Calculate the chemical amount of each reactant.
3. Divide the amount of each reactant by its coefficient in the equation.
4. The reactant with the smallest quotient is the limiting one; the value of the quotient is the number of “times” that the reaction, as written, can take place.
5. Calculate the products starting from the limiting reactant, and the amount of excess reactant consumed and left over.
:::

::: esempio The tanks of the service module
The tanks of the module are loaded with $100\un{kg}$ of hydrogen and $600\un{kg}$ of oxygen. Which of the two is the limiting reactant of the reaction $2\,\mathrm{H_2}+\mathrm{O_2}\to2\,\mathrm{H_2O}$? How much water forms, and how much reactant is left unused?

The hydrogen is $100{,}000/2.016\simeq49.6\times10^3\un{mol}$, the oxygen $600{,}000/32.00\simeq18.75\times10^3\un{mol}$. Divided by the coefficients, $2$ and $1$, they give $24.8\times10^3$ and $18.75\times10^3$: the limiting one is the oxygen. This forms $2\times18.75\times10^3=37.5\times10^3\un{mol}$ of water, that is, $676\un{kg}$. The hydrogen consumed is $37.5\times10^3\un{mol}$, that is, $75.6\un{kg}$, and $24.4\un{kg}$ of it are left. Check: $100+600=700\un{kg}$ of reactants, $676+24.4\simeq700\un{kg}$ of products and residues.
:::

::: esempio The limiting reactant in solution
We mix $50.0\un{mL}$ of $0.100\un{M}$ barium chloride and $40.0\un{mL}$ of $0.150\un{M}$ sodium sulfate. Barium sulfate precipitates, $\mathrm{Ba^{2+}}+\mathrm{SO_4^{2-}}\to\mathrm{BaSO_4(s)}$, $M=233.39\un{g/mol}$. Calculate the mass of the precipitate and the concentration of the excess ion left in solution.

The barium ions are $0.0500\times0.100=5.00\times10^{-3}\un{mol}$, the sulfate ions $0.0400\times0.150=6.00\times10^{-3}\un{mol}$. The coefficients are equal, and the limiting one is barium. This forms $5.00\times10^{-3}\un{mol}$ of precipitate, that is, $1.17\un{g}$, and leaves $1.00\times10^{-3}\un{mol}$ of sulfate in $90.0\un{mL}$: a concentration of $0.0111\un{M}$.
:::

In practice chemists often deliberately use an excess of one of the reactants, usually the cheapest or the easiest to remove at the end, to be sure that the most valuable reactant is consumed completely. In analytical precipitations the excess of precipitating reagent, as we saw in the chapter [Solubility and heterogeneous equilibrium](unit:chemistry-13), also serves to make negligible the amount of substance that stays dissolved.

The next figure shows the same idea in a continuous way: once the amount of hydrogen is fixed, the mass of water produced grows with the oxygen added as long as the oxygen is limiting, then stays constant, because the limiting reactant has become the hydrogen.

::: figura rapporto
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[200,""],"sx":36,"sy":18,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"],[14,"14"]],"yt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]]},{"t":"text","p":[40,30],"s":"water produced (g)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"oxygen added to 1.000 g of hydrogen (g)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":36,"sy":18,"pts":[[0,0],[7.93601,8.9360119],[14,8.9360119]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":36,"sy":18,"pts":[[7.93601,0],[7.93601,8.9360119]],"c":"muted","w":1.2,"dash":true},{"t":"circle","p":[365.7,89.2,5],"c":"force4"},{"t":"text","p":[365.7,77.2],"s":"7.94 g of O₂: 8.94 g of water","c":"ax","size":11},{"t":"text","p":[214,195.1],"s":"oxygen limits","c":"force3","size":11,"a":"start"},{"t":"text","p":[476,107.2],"s":"hydrogen limits","c":"force","size":11}]}
---
Mass of water produced from $1.000\un{g}$ of hydrogen as a function of the mass of oxygen added. The corner corresponds to the stoichiometric ratio, $7.94\un{g}$ of oxygen per gram of hydrogen.
:::

::: quotidiano Why rockets burn too much hydrogen
The stoichiometric ratio between oxygen and hydrogen is about eight to one by mass, yet almost all liquid hydrogen and oxygen engines work with a ratio of around six to one: the main engines of the Space Shuttle, for example, at about $6.0$. A quarter of the hydrogen leaves the nozzle without burning. This is no waste. The thrust of a rocket depends on the speed of the exhaust gases, which at the same temperature is greater the lighter the molecules: a mixture of water vapour and hydrogen, lighter than pure vapour, comes out faster. Moreover, a less hot flame spares the walls of the combustion chamber. It is a case in which the excess reactant is chosen deliberately.
:::

## The extent of a reaction {#avanzamento}

To follow a reaction as it proceeds it is convenient to have a single quantity, the **extent of reaction** $\xi$, which is measured in moles. When the reaction has advanced by $\xi$, the amount of each substance has changed by its coefficient multiplied by $\xi$: decreased for the reactants, increased for the products. For the synthesis of ammonia, starting from $n_0$ moles of each substance,

$$n(\mathrm{N_2})=n_0(\mathrm{N_2})-\xi,\qquad n(\mathrm{H_2})=n_0(\mathrm{H_2})-3\xi,\qquad n(\mathrm{NH_3})=n_0(\mathrm{NH_3})+2\xi.$$

The reaction can advance as long as no amount becomes negative; the maximum value of $\xi$ is fixed by the limiting reactant, and coincides with the smallest quotient of the previous method.

::: approfondimento Extent and conversion
Industry often uses the **conversion** of a reactant, the fraction of the initial amount that has reacted: $X=(n_0-n)/n_0$. For a reactant with coefficient $a$, the conversion is linked to the extent by $X=a\,\xi/n_0$, and is equal to one when the limiting reactant has run out. In the industrial synthesis of ammonia, because of the equilibrium that will be studied further on, the mixture of nitrogen and hydrogen that crosses the reactor is only partly converted at each passage, around fifteen per cent. The ammonia formed is separated by condensation, and the gases left return to the inlet of the reactor together with fresh gases. Thanks to this recycling the overall conversion of the raw materials approaches one hundred per cent, even though only a small part of them reacts at each passage. The extent and the conversion are the tools with which the mass balances of these plants are written, the topic of the next chapter.
:::

::: figura avanzamento
{"w":620,"h":306,"items":[{"t":"axes","o":[80,250],"x":[460,""],"y":[200,""],"sx":380,"sy":60,"xt":[[0.25,"0.25"],[0.5,"0.50"],[0.75,"0.75"],[1,"1.00"]],"yt":[[1,"1"],[2,"2"],[3,"3"]]},{"t":"text","p":[40,30],"s":"amount (mol)","c":"ax","size":12,"a":"start"},{"t":"text","p":[560,292],"s":"extent ξ (mol)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":380,"sy":60,"pts":[[0,2],[1,1]],"c":"force2","w":2.6},{"t":"text","p":[468,194],"s":"N₂  1","c":"force2","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":380,"sy":60,"pts":[[0,3],[1,0]],"c":"force4","w":2.6},{"t":"text","p":[468,254],"s":"H₂  0","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":380,"sy":60,"pts":[[0,0],[1,2]],"c":"force3","w":2.6},{"t":"text","p":[468,134],"s":"NH₃  2","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":380,"sy":60,"pts":[[1,0],[1,3.1]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[456,58],"s":"H₂ used up","c":"muted","size":11,"a":"end"}]}
---
Amounts of nitrogen, hydrogen and ammonia as a function of the extent, starting from $2$ moles of nitrogen and $3$ of hydrogen. The hydrogen runs out at $\xi=1\un{mol}$: $1$ mole of nitrogen is left and $2$ moles of ammonia have formed.
:::

The calculation is organised in a table with three rows, initial amounts, changes and final amounts, which will be used again in the chapter [Chemical equilibrium](unit:chemistry-19). There we shall see that many reactions stop before the limiting reactant has run out, at an equilibrium value of the extent.

| | $\mathrm{N_2}$ | $\mathrm{H_2}$ | $\mathrm{NH_3}$ |
|---|---|---|---|
| initial | $2$ | $3$ | $0$ |
| change | $-\xi$ | $-3\xi$ | $+2\xi$ |
| final, $\xi=1$ | $1$ | $0$ | $2$ |

## Reactions in several steps {#passaggi}

Many industrial products are obtained through a sequence of reactions, in which the product of one step is the reactant of the next. To calculate how much final product is obtained from a certain amount of raw material it is enough to combine the stoichiometric ratios of the single steps, without calculating every intermediate, or else to follow an element that passes intact from beginning to end.

In the process developed by Wilhelm Ostwald at the beginning of the twentieth century, nitric acid is produced from ammonia in three steps: the oxidation of ammonia to nitrogen monoxide on a platinum gauze, $4\,\mathrm{NH_3}+5\,\mathrm{O_2}\to4\,\mathrm{NO}+6\,\mathrm{H_2O}$; the oxidation of the monoxide to the dioxide, $2\,\mathrm{NO}+\mathrm O_2\to2\,\mathrm{NO_2}$; the absorption of the dioxide in water, $3\,\mathrm{NO_2}+\mathrm{H_2O}\to2\,\mathrm{HNO_3}+\mathrm{NO}$. The monoxide produced in the last step returns to the second, and if everything is recycled every nitrogen atom of the ammonia ends up in the acid. The overall balance is

$$\mathrm{NH_3}+2\,\mathrm O_2\longrightarrow\mathrm{HNO_3}+\mathrm{H_2O},$$

and from one tonne of ammonia at most $63.01/17.03\simeq3.70$ tonnes of nitric acid are obtained. Most of the nitric acid produced in the world serves to make the nitrates of fertilisers.

::: nota The stoichiometry of breathing
The cells of the body obtain energy by oxidising glucose, with an overall balance equal to that of its combustion: $\mathrm{C_6H_{12}O_6}+6\,\mathrm O_2\to6\,\mathrm{CO_2}+6\,\mathrm{H_2O}$. A hundred grams of glucose, $0.555\un{mol}$, consume $3.33\un{mol}$ of oxygen and produce as many moles of carbon dioxide, that is, $147\un{g}$, which at $25\,^\circ\mathrm{C}$ and $1\un{bar}$ occupy about $83\un{L}$. An adult at rest breathes out about one kilogram of carbon dioxide in a day: it is the carbon of food returning to the atmosphere, through the lungs, in the same state from which plants had removed it by photosynthesis.
:::

::: storia Richter and the measuring of the elements
The word stoichiometry was coined by Jeremias Benjamin Richter, a German chemist who worked as an assayer in the mines of Silesia and then in the porcelain factory of Berlin. Between 1792 and 1794 he published a work in three volumes in which he showed that acids and bases always neutralise each other in fixed proportions by mass, and compiled the first tables of “equivalent weights”. Richter was convinced that chemistry should become a mathematical science, and looked, without success, for numerical regularities in his data. His fixed proportions became, however, one of the foundations on which John Dalton, ten years later, built the atomic theory, which finally gave their explanation.
:::

## Common mistakes {#errori}

::: errore Balancing by changing the formulas
The formulas are fixed by the nature of the substances; only the coefficients can be changed. Adding a subscript to make the numbers work turns a reactant or a product into another substance.
:::

::: errore Ratios between masses in place of ratios between moles
The coefficients establish ratios between chemical amounts. To pass to masses we must multiply by the molar masses: in the synthesis of ammonia one gram of nitrogen reacts with $0.216\un{g}$ of hydrogen, far less than three grams.
:::

::: errore The limiting reactant is the one present in the smaller amount
What counts is the amount divided by the coefficient, and it counts in moles. In the example of the tanks the hydrogen weighs six times less than the oxygen, yet it is in excess.
:::

::: errore Calculating the product from the excess reactant
The amount of product is calculated from the limiting reactant. Starting from the excess reactant we would obtain too large a value, which the reaction cannot reach.
:::

::: errore Forgetting that the volume changes in reactions between gases
In reactions between gases the number of moles can change, and with it the volume at constant temperature and pressure. In the synthesis of ammonia four volumes of reactants become two volumes of product.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- In chemical reactions atoms recombine without being created or destroyed, and the total mass is conserved.
- An equation is balanced when every element appears with the same number of atoms on the two sides; we balance by changing the coefficients, never the formulas.
- The coefficients give the ratios between the chemical amounts; every stoichiometric calculation goes through moles.
- Masses, volumes of solution and volumes of gas are converted into moles with $n=m/M$, $n=cV$ and $n=PV/(RT)$.
- The limiting reactant is the one with the smallest ratio between chemical amount and coefficient; the products are calculated from it.
- The excess reactant consumed is calculated from the limiting one; the rest stays unused.
- In net ionic equations the spectator ions are removed; both atoms and charges must add up.
- In sequences of reactions we combine the stoichiometric ratios of the single steps, or else follow an element that passes intact from the raw material to the product.
- The extent $\xi$ describes in a single quantity the changes of all the substances of a reaction.
:::

## Glossary {#glossario}

- **Stoichiometry**: study of the quantitative ratios between the reactants and products of a reaction.
- **Law of conservation of mass**: in a chemical reaction the total mass of reactants and products stays constant.
- **Chemical equation**: representation of a reaction with the formulas of reactants and products.
- **Stoichiometric coefficient**: number that precedes a formula in a balanced equation.
- **Balanced equation**: equation in which every element appears with the same number of atoms on the two sides.
- **Stoichiometric ratio**: ratio between the coefficients of two substances, used to convert chemical amounts.
- **Limiting reactant**: reactant that runs out first and determines the amount of product.
- **Excess reactant**: reactant present in a greater amount than that required by the limiting one.
- **Titration**: determination of the concentration of a solution by measuring the volume of another solution, of known concentration, that reacts with it.
- **Extent of reaction**: quantity, measured in moles, that describes how far a reaction has proceeded.

## Exercises {#esercizi}

Molar masses in $\mathrm{g/mol}$: $\mathrm H_2$ $2.016$; $\mathrm O_2$ $32.00$; $\mathrm{H_2O}$ $18.015$; $\mathrm N_2$ $28.01$; $\mathrm{NH_3}$ $17.03$; $\mathrm{CH_4}$ $16.04$; $\mathrm{CO_2}$ $44.01$; $\mathrm{C_2H_5OH}$ $46.07$; $\mathrm{Mg}$ $24.31$; $\mathrm{Al}$ $26.98$; $\mathrm{Fe}$ $55.85$; $\mathrm{Fe_2O_3}$ $159.69$; $\mathrm{NaHCO_3}$ $84.01$; $\mathrm{S}$ $32.06$; $\mathrm{H_2SO_4}$ $98.08$.

::: esercizio Balancing [base]
Balance the equations: $\mathrm{Al}+\mathrm{O_2}\to\mathrm{Al_2O_3}$; $\mathrm{C_3H_8}+\mathrm{O_2}\to\mathrm{CO_2}+\mathrm{H_2O}$; $\mathrm{Fe}+\mathrm{HCl}\to\mathrm{FeCl_2}+\mathrm{H_2}$; and lastly
$$\mathrm{Ca(OH)_2}+\mathrm{H_3PO_4}\longrightarrow\mathrm{Ca_3(PO_4)_2}+\mathrm{H_2O}.$$
>>> soluzione
$4\,\mathrm{Al}+3\,\mathrm{O_2}\to2\,\mathrm{Al_2O_3}$; $\mathrm{C_3H_8}+5\,\mathrm{O_2}\to3\,\mathrm{CO_2}+4\,\mathrm{H_2O}$; $\mathrm{Fe}+2\,\mathrm{HCl}\to\mathrm{FeCl_2}+\mathrm{H_2}$; and lastly
$$3\,\mathrm{Ca(OH)_2}+2\,\mathrm{H_3PO_4}\longrightarrow\mathrm{Ca_3(PO_4)_2}+6\,\mathrm{H_2O}.$$
:::

::: esercizio Mole ratios [base]
In the synthesis of ammonia, $\mathrm{N_2}+3\,\mathrm{H_2}\to2\,\mathrm{NH_3}$, how many moles of ammonia form from $6.0\un{mol}$ of hydrogen, with nitrogen in excess? How many moles of nitrogen are needed?
>>> soluzione
From three moles of hydrogen two of ammonia form: from $6.0\un{mol}$ we obtain $4.0\un{mol}$. We need $2.0\un{mol}$ of nitrogen.
:::

::: esercizio The oxygen for methane [base]
Calculate the mass of oxygen needed to burn $10.0\un{g}$ of methane completely, $\mathrm{CH_4}+2\,\mathrm{O_2}\to\mathrm{CO_2}+2\,\mathrm{H_2O}$.
>>> soluzione
The methane is $10.0/16.04\simeq0.623\un{mol}$; we need twice as many moles of oxygen, $1.247\un{mol}$, that is, about $39.9\un{g}$, four times the mass of the methane.
:::

::: esercizio Counting the molecules [base]
In a container there are $10$ molecules of hydrogen and $7$ molecules of oxygen. How many molecules of water can form? Which reactant is limiting, and how many molecules of the other are left?
>>> soluzione
Ten molecules of hydrogen require five of oxygen: hydrogen is the limiting reactant. This forms $10$ molecules of water and leaves $2$ molecules of oxygen.
:::

::: esercizio Magnesium in acid [base]
Calculate the volume of $0.200\un{M}$ hydrochloric acid needed to make $0.500\un{g}$ of magnesium react completely, $\mathrm{Mg}+2\,\mathrm{HCl}\to\mathrm{MgCl_2}+\mathrm{H_2}$.
>>> soluzione
The magnesium is $0.500/24.31\simeq0.0206\un{mol}$; we need $0.0411\un{mol}$ of acid, contained in $0.0411/0.200\simeq0.206\un{L}$, that is, about $206\un{mL}$.
:::

::: esercizio The carbon dioxide from ethanol [medio]
Calculate the mass of carbon dioxide produced by the combustion of one litre of ethanol, density $0.789\un{g/mL}$, $\mathrm{C_2H_5OH}+3\,\mathrm{O_2}\to2\,\mathrm{CO_2}+3\,\mathrm{H_2O}$, and compare it with that of the octane of the example, $2.17\un{kg}$.
>>> soluzione
One litre of ethanol weighs $789\un{g}$, that is, $17.13\un{mol}$, and produces $34.25\un{mol}$ of carbon dioxide, about $1.51\un{kg}$. It is less than for octane: ethanol already contains one oxygen atom per molecule, and part of its mass is something other than carbon.
:::

::: esercizio Thermite with an excess reactant [medio]
We mix $50.0\un{g}$ of aluminium and $100\un{g}$ of iron(III) oxide. Identify the limiting reactant, the mass of iron produced and the mass of excess reactant left over.
>>> soluzione
The oxide is $0.6262\un{mol}$ and would require $1.252\un{mol}$ of aluminium, that is, $33.8\un{g}$; the aluminium available is more, and the limiting reactant is the oxide. This forms $1.252\un{mol}$ of iron, about $69.9\un{g}$, and leaves $50.0-33.8=16.2\un{g}$ of aluminium.
:::

::: esercizio Water from hydrogen and oxygen [medio]
We react $10.0\un{g}$ of hydrogen with $64.0\un{g}$ of oxygen. Calculate the mass of water formed and the mass of excess reactant left over, and verify the conservation of mass.
>>> soluzione
The hydrogen is $4.96\un{mol}$, the oxygen $2.00\un{mol}$; divided by the coefficients they give $2.48$ and $2.00$, and the limiting reactant is the oxygen. This forms $4.00\un{mol}$ of water, $72.1\un{g}$; of the hydrogen $4.00\un{mol}$ are consumed and $0.96\un{mol}$ are left, that is, $1.9\un{g}$. Check: $72.1+1.9=74.0\un{g}$, like the reactants.
:::

::: esercizio A titration [medio]
To neutralise $25.0\un{mL}$ of a solution of sulfuric acid we need $30.0\un{mL}$ of $0.120\un{M}$ sodium hydroxide. Calculate the concentration of the acid.
>>> soluzione
The base consumed is $0.0300\times0.120=3.60\times10^{-3}\un{mol}$, and it reacts with half as many moles of acid, $1.80\times10^{-3}\un{mol}$. The concentration is $1.80\times10^{-3}/0.0250=0.0720\un{M}$.
:::

::: esercizio The bicarbonate in a mixture [medio]
A sample of $2.00\un{g}$ of a mixture of sodium hydrogencarbonate and sodium chloride is heated. The hydrogencarbonate decomposes according to
$$2\,\mathrm{NaHCO_3(s)}\longrightarrow\mathrm{Na_2CO_3(s)}+\mathrm{H_2O(g)}+\mathrm{CO_2(g)},$$
while the sodium chloride stays unchanged. The mass decreases by $0.400\un{g}$. Calculate the percentage by mass of hydrogencarbonate in the mixture.
>>> soluzione
The loss of mass is due to water and carbon dioxide: $18.02+44.01=62.03\un{g}$ for every $2$ moles, that is, $168.02\un{g}$, of hydrogencarbonate decomposed. The hydrogencarbonate in the sample is therefore $0.400\times168.02/62.03\simeq1.08\un{g}$, $54\%$ of the mixture.
:::

::: esercizio Balancing with algebra [avanzato]
Balance with the algebraic method the reaction between potassium permanganate and hydrochloric acid:
$$\begin{aligned}&a\,\mathrm{KMnO_4}+b\,\mathrm{HCl}\longrightarrow\\&\quad c\,\mathrm{KCl}+d\,\mathrm{MnCl_2}+e\,\mathrm{Cl_2}+f\,\mathrm{H_2O}.\end{aligned}$$
>>> soluzione
The equations for the elements are: K, $a=c$; Mn, $a=d$; O, $4a=f$; H, $b=2f$; Cl, $b=c+2d+2e$. Setting $a=2$: $c=2$, $d=2$, $f=8$, $b=16$, and from chlorine $16=2+4+2e$, that is, $e=5$. The balanced equation is
$$\begin{aligned}&2\,\mathrm{KMnO_4}+16\,\mathrm{HCl}\longrightarrow\\&\quad2\,\mathrm{KCl}+2\,\mathrm{MnCl_2}+5\,\mathrm{Cl_2}+8\,\mathrm{H_2O}.\end{aligned}$$
:::

::: esercizio Ammonia with the extent of reaction [avanzato]
We react $28.0\un{g}$ of nitrogen with $9.0\un{g}$ of hydrogen. Write the amounts as a function of the extent, find the maximum extent and calculate the final masses, assuming that the reaction goes to completion.
>>> soluzione
The initial amounts are $1.00\un{mol}$ of nitrogen and $4.46\un{mol}$ of hydrogen: $n(\mathrm{N_2})=1.00-\xi$, $n(\mathrm{H_2})=4.46-3\xi$, $n(\mathrm{NH_3})=2\xi$. The nitrogen runs out at $\xi=1.00$, the hydrogen at $\xi=1.49$: the maximum extent is $1.00\un{mol}$, and the limiting reactant is nitrogen. At the end we have $2.00\un{mol}$ of ammonia, $34.0\un{g}$, and $1.47\un{mol}$ of hydrogen, $3.0\un{g}$: in all $37.0\un{g}$, like the reactants.
:::

::: esercizio How much hydrogen leaves the rocket [avanzato]
An engine burns hydrogen and oxygen with a mass ratio of $6.0$ kilograms of oxygen per kilogram of hydrogen. Calculate the stoichiometric mass ratio and the fraction of the hydrogen that leaves without burning.
>>> soluzione
The stoichiometric ratio is $32.00/(2\times2.016)\simeq7.94$. Six kilograms of oxygen are $187.5\un{mol}$, and burn $375\un{mol}$ of hydrogen, that is, $0.756\un{kg}$: $24\%$ of the hydrogen, about a quarter, stays unburned.
:::

::: esercizio Volumes of gas [avanzato]
In a container we mix $2.0\un{L}$ of hydrogen and $2.0\un{L}$ of oxygen, at the same temperature and pressure, and set off a spark. After the system has returned to the initial temperature, at which water is liquid, what volume of gas is left, and which gas is it? The volume of the liquid water is negligible.
>>> soluzione
At equal temperature and pressure the volumes are in the ratio of the moles. Two litres of hydrogen react with one litre of oxygen: hydrogen is the limiting reactant, and $1.0\un{L}$ of oxygen are left, besides a little water vapour at its vapour pressure.
:::

::: esercizio From sulfur to sulfuric acid [avanzato]
Sulfuric acid is produced from sulfur in three steps: $\mathrm S+\mathrm O_2\to\mathrm{SO_2}$; $2\,\mathrm{SO_2}+\mathrm O_2\to2\,\mathrm{SO_3}$; $\mathrm{SO_3}+\mathrm{H_2O}\to\mathrm{H_2SO_4}$. Calculate the maximum mass of sulfuric acid obtained from one tonne of sulfur, and the total mass of oxygen consumed.
>>> soluzione
Following the sulfur atoms, each mole of sulfur becomes one mole of acid. One tonne of sulfur is $31.2\times10^3\un{mol}$, and gives at most $31.2\times10^3\times98.08\un{g}\simeq3.06\un{t}$ of acid. For each mole of sulfur we need one mole of oxygen in the first step and half a mole in the second: $1.5\times31.2\times10^3\un{mol}$, that is, about $1.50\un{t}$ of oxygen.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 4-1–4-4 and 4-6. The numerical data come from the following sources.

1. Molar masses: IUPAC/CIAAW standard atomic weights. Densities of octane and ethanol: CRC Handbook of Chemistry and Physics. Enthalpy of formation of water: table D.2 in the appendix of the same textbook.
2. Ratio between oxidiser and fuel of the main engines of the Space Shuttle: NASA technical documentation on the RS-25 engine.
3. For the history: A.-L. Lavoisier, *Traité élémentaire de chimie*, Paris, 1789; J. B. Richter, *Anfangsgründe der Stöchyometrie*, Breslau and Hirschberg, 1792–1794.
