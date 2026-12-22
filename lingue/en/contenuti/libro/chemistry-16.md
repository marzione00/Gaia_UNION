---
unit: chemistry-16
titolo: Thermochemistry and calorimetry
sottotitolo: The energy of reactions, from the calorimeter to Hess’s law
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §7-1–7-10 and 13-1–13-4
---

## Before you start {#apertura}

In the station’s first-aid box there are two pouches that look alike. The first is an instant cold pack: it is enough to press it hard for an inner membrane to break, and in a few seconds the pouch becomes cold to the touch. It contains solid ammonium nitrate and a small bag of water; when the salt dissolves, the temperature of the solution falls by several degrees. The second is a hand warmer: once the wrapping is opened, the powder inside starts to warm up by itself and stays warm for hours. Inside there is very fine iron, which reacts slowly with the oxygen of the air and turns into oxide.

Two chemical processes, two opposite behaviours. In the first the energy passes from the surroundings to the substances, which cool; in the second the substances give energy to the surroundings, which warm up. **Thermochemistry** is the part of chemistry that measures and calculates these energies. Its questions are practical: how much energy a kilogram of methane releases on burning in a boiler, how much there is in a portion of pasta, how much the water in which a salt dissolves warms up, how much energy is needed to produce a metal from its ore. The tools for answering are surprisingly simple: a thermometer, a well-insulated vessel, a little water, and a general principle of physics, the conservation of energy.

::: obiettivi
- distinguish system and surroundings, heat and work, and use the sign conventions;
- calculate amounts of heat with the heat capacity and the specific heat;
- apply the first law of thermodynamics, $\Delta U=q+w$, and calculate the work of expansion;
- define enthalpy and link $\Delta H$ and $\Delta U$;
- derive enthalpies of reaction from measurements with the constant-pressure calorimeter and with the bomb calorimeter;
- use Hess’s law and the standard enthalpies of formation to calculate enthalpies of reaction;
- estimate enthalpies of reaction from bond enthalpies and compare fuels;
- explain why some endothermic processes take place spontaneously, introducing entropy and Gibbs energy.
:::

The chapter assumes the stoichiometry of the chapters [Stoichiometry and limiting reactant](unit:chemistry-14) and [Yield and mass balances](unit:chemistry-15): every thermochemical calculation starts by counting the moles. The physical aspects of heat are developed in the physics chapters [Heat and heat capacity](unit:physics-19) and [Thermodynamics and efficiency](unit:physics-20). The energies of reaction calculated here will return in the chapter [Reaction rate](unit:chemistry-17), where we shall see that a highly exothermic reaction can be extremely slow.

## System, surroundings and energy {#sistema}

To describe an exchange of energy we must first delimit what is being studied. The **system** is the portion of the universe on which we focus our attention: the substances that react in a beaker, the gas contained in a cylinder, the water of a calorimeter. The **surroundings** are all the rest, and in practice the part of the universe with which the system exchanges energy appreciably. The choice of the boundary is free, but once made it must stay the same throughout the reasoning.

According to what can cross the boundary, systems are classified into three types.

- An **open system** exchanges matter and energy with the surroundings: a pan of water boiling without a lid.
- A **closed system** exchanges energy and holds back matter, like the same pan with a sealed lid.
- An **isolated system** exchanges neither matter nor energy; to a good approximation the contents of a tightly closed vacuum flask are one.

The energy of a system comes in many forms. Molecules move, rotate and vibrate, and so have kinetic energy; they attract and repel one another, and have potential energy; electrons and nuclei inside the molecules have energies linked to the chemical bonds. The sum of all these energies, referred to the particles of the system, is called the **internal energy** and is denoted by $U$. Its absolute value cannot be measured, because this would require knowing every contribution down to that of the nuclei; its changes $\Delta U=U_\mathrm{final}-U_\mathrm{initial}$, instead, are measured without difficulty, and these are all that thermochemistry needs.

Internal energy is a **state function**: its value depends only on the state of the system, that is, on amount, composition, temperature and pressure, and its change depends only on the initial state and on the final one, regardless of the path followed. The altitude of a mountain refuge is a state function: those who go up by the road and those who go up by the direct path gain the same height, even if the distance covered and the effort are different. Heat and work, as we shall see, are instead like the distance covered: they depend on the path.

## Heat and heat capacity {#calore}

**Heat** is the energy transferred between two bodies because of a difference in temperature, from the hotter to the colder. The term denotes a transfer of energy; what a body possesses is its internal energy. Until the middle of the nineteenth century heat was considered an indestructible fluid, caloric, and the traditional unit of measurement, the **calorie**, preserves the memory of that idea. A calorie was the amount of heat that raises the temperature of one gram of water by one degree; today we use the **joule**, and the thermochemical calorie is defined exactly as $1\un{cal}=4.184\un{J}$.

::: storia Joule’s paddle wheel
Between 1843 and 1850 James Prescott Joule, the son of a Manchester brewer, showed that mechanical work is transformed into heat in a fixed proportion. In the best-known experiment a weight, on falling, turned a paddle wheel immersed in an insulated vessel of water; the friction of the paddles on the water raised its temperature by fractions of a degree, which Joule measured with thermometers of extraordinary sensitivity. In the paper presented to the Royal Society and published in 1850 he concluded that, to raise the temperature of one pound of water by one degree Fahrenheit, the work done by a weight of $772$ pounds falling through one foot is needed. Converted into today’s units, the result is equivalent to about $4.15\un{J}$ per calorie, very close to the modern value. Heat and work were two ways of transferring the same quantity, energy.
:::

The amount of heat needed to change the temperature of a body by one kelvin is called the **heat capacity** of the body, $C$, and is measured in $\mathrm{J/K}$. Referred to unit mass it becomes the **specific heat** $c$, in $\mathrm{J/(g\,K)}$; referred to the mole, the **molar heat capacity** $C_m$, in $\mathrm{J/(mol\,K)}$. As long as no changes of state take place, the heat exchanged by a body of mass $m$ whose temperature changes by $\Delta T$ is

$$q=m\,c\,\Delta T=C\,\Delta T.$$

An interval of one kelvin coincides with an interval of one degree Celsius, and in temperature differences the two scales can be used interchangeably.

Water has a very high specific heat, about $4.18\un{J/(g\,K)}$ at room temperature. Heating it takes a lot of energy, and for the same reason a lake or the sea changes temperature slowly and tempers the climate of the coasts. Metals, by comparison, warm up with little heat. The table gives the molar heat capacities of some metals, taken from thermodynamic tables, and the specific heats derived from them.

| Substance | $C_m$ ($\mathrm{J\,mol^{-1}\,K^{-1}}$) | $c$ ($\mathrm{J\,g^{-1}\,K^{-1}}$) |
|---|---|---|
| magnesium | $24.9$ | $1.02$ |
| aluminium | $24.2$ | $0.897$ |
| iron | $25.1$ | $0.449$ |
| copper | $24.4$ | $0.384$ |
| silver | $25.4$ | $0.235$ |
| lead | $26.4$ | $0.127$ |
| liquid water | $75.3$ | $4.18$ |

The central column shows a regularity already noticed in 1819 by Pierre Louis Dulong and Alexis Thérèse Petit: the molar heat capacity of solid metals is almost the same for all of them, close to $25\un{J/(mol\,K)}$. Kinetic theory gives the reason: in a solid each atom oscillates around its position in three directions, and to each direction there correspond on average a kinetic energy and a potential energy of $\tfrac12 k_\mathrm{B}T$ each; for one mole the heat capacity is therefore $3R\simeq24.9\un{J/(mol\,K)}$. The specific heat, which is the molar capacity divided by the molar mass, instead decreases with atomic mass: one gram of lead contains far fewer atoms than one gram of aluminium. In the nineteenth century the law of Dulong and Petit was used to estimate the atomic masses of new metals from their specific heat.

::: esempio A hot block in water
A $50.0\un{g}$ block of aluminium, heated to $95.0\,^\circ\mathrm{C}$ in boiling water, is immersed in $200.0\un{g}$ of water at $20.0\,^\circ\mathrm{C}$ in an insulated vessel of negligible heat capacity. What final temperature does the system reach?

The vessel is insulated, and the heat given out by the aluminium is equal to that gained by the water. Denoting the final temperature in degrees Celsius by $T$,
$$50.0\times0.897\times(95.0-T)=200.0\times4.18\times(T-20.0).$$
Working out the products we obtain $44.85\,(95.0-T)=836\,(T-20.0)$, from which $T\simeq23.8\,^\circ\mathrm{C}$. The water warms up by less than four degrees while the aluminium cools by more than seventy: the heat capacity of the water, $836\un{J/K}$, is almost twenty times that of the block.
:::

## The work of expansion {#lavoro}

Heat is one of the two ways in which a system exchanges energy with the surroundings. The other is **work**, the energy transferred when a force displaces its own point of application. In chemical reactions the most common work is that of expansion: a gas produced by the reaction pushes away the surrounding atmosphere, or a piston.

Consider a gas enclosed in a cylinder by a piston free to move, on which a constant pressure $P_\mathrm{ext}$ acts from outside. If the gas expands and the piston of area $A$ rises by a distance $\Delta h$, the external force $P_\mathrm{ext}A$ opposes the displacement, and the gas does work $P_\mathrm{ext}A\,\Delta h=P_\mathrm{ext}\,\Delta V$ on the surroundings. For the system this work is energy given out, and we write

$$w=-P_\mathrm{ext}\,\Delta V.$$

::: figura lavoro
{"w":640,"h":270,"items":[{"t":"line","p":[60,60,60,230],"c":"ax","w":2.4},{"t":"line","p":[60,230,200,230],"c":"ax","w":2.4},{"t":"line","p":[200,60,200,230],"c":"ax","w":2.4},{"t":"rect","p":[62,120,136,14],"c":"muted","r":1},{"t":"line","p":[130,120,130,70],"c":"ax","w":2},{"t":"rect","p":[62,90,136,14],"c":"muted","r":1,"dash":true},{"t":"arrow","p":[215,127,215,97],"c":"force2","w":2,"head":7},{"t":"text","p":[222,116],"s":"Δh","c":"force2","size":13,"a":"start"},{"t":"text","p":[130,185],"s":"gas","c":"ax","size":14},{"t":"arrow","p":[100,40,100,86],"c":"force4","w":2,"head":7},{"t":"text","p":[106,40],"s":"Pₑₛₜ","c":"force4","size":13,"a":"start"},{"t":"text","p":[130,255],"s":"the piston rises against Pₑₓₜ","c":"muted","size":11},{"t":"axes","o":[320,230],"x":[300,"V"],"y":[190,"P"],"sx":28,"sy":40},{"t":"poly","pts":[[376,230],[376,130],[544,130],[544,230]],"close":true,"fill":true,"c":"muted"},{"t":"line","p":[376,130,544,130],"c":"force4","w":2.6},{"t":"text","p":[460,185],"s":"|w| = Pₑₛₜ ΔV","c":"ax","size":13},{"t":"text","p":[376,248],"s":"V₁","c":"muted","size":12},{"t":"text","p":[544,248],"s":"V₂","c":"muted","size":12},{"t":"text","p":[312,134],"s":"Pₑₛₜ","c":"force4","size":12,"a":"end"}]}
---
The work of expansion against a constant external pressure. On the left the gas pushes the piston upwards; on the right, in the pressure–volume plane, the work given to the surroundings is the area of the rectangle of height $P_\mathrm{ext}$ and base $\Delta V$.
:::

In an expansion $\Delta V>0$ and $w<0$: the system loses energy. In a compression the surroundings do work on the system, $\Delta V<0$ and $w>0$. If the volume does not change, the work of expansion is zero, and this is the reason why the constant-volume calorimeter, described further on, directly measures the change in internal energy.

The units require a little attention. With the pressure in pascals and the volume in cubic metres the work comes out in joules; with the pressure in bars and the volume in litres we obtain the product $\mathrm{L\,bar}$, and it is useful to remember that $1\un{L\,bar}=10^{-3}\un{m^3}\times10^{5}\un{Pa}=100\un{J}$.

When a reaction produces gas at constant pressure and temperature, the change in volume is derived from the equation of state of ideal gases, $P\,\Delta V=\Delta n_\mathrm{gas}\,RT$, where $\Delta n_\mathrm{gas}$ is the change in the number of moles of gas. Zinc that dissolves in hydrochloric acid, $\mathrm{Zn(s)}+2\,\mathrm{HCl(aq)}\to\mathrm{ZnCl_2(aq)}+\mathrm{H_2(g)}$, produces one mole of hydrogen per mole of zinc. At $25\,^\circ\mathrm{C}$ the hydrogen evolved pushes the atmosphere away and does work
$$w=-\Delta n_\mathrm{gas}\,RT=-1\un{mol}\times8.314\un{J\,mol^{-1}\,K^{-1}}\times298.15\un{K}\simeq-2.48\un{kJ}.$$
The work is small compared with the chemical energy at play in typical reactions, which is measured in hundreds of kilojoules per mole, though as we shall see it is not always negligible.

## The first law of thermodynamics {#primo-principio}

Heat and work are the only two ways in which the energy of a closed system can change. The **first law of thermodynamics** expresses the conservation of energy in this form:

::: legge First law of thermodynamics
The change in the internal energy of a closed system is equal to the sum of the heat received and the work done on the system:
$$\Delta U=q+w.$$
In an isolated system $q=0$ and $w=0$, so $\Delta U=0$: the energy of an isolated system is conserved.
:::

The sign convention, recommended by IUPAC, looks at everything from the point of view of the system: what enters the system is positive, what leaves it is negative.

::: figura sistema
{"w":640,"h":275,"items":[{"t":"rect","p":[40,30,560,230],"c":"muted","r":10},{"t":"text","p":[60,54],"s":"room","c":"muted","size":13,"a":"start"},{"t":"rect","p":[230,95,180,100],"c":"body","r":8,"s":"system"},{"t":"arrow","p":[110,120,226,120],"c":"force3","w":2.4,"head":9},{"t":"text","p":[150,110],"s":"q > 0","c":"force3","size":13},{"t":"arrow","p":[414,120,530,120],"c":"force4","w":2.4,"head":9},{"t":"text","p":[478,110],"s":"q < 0","c":"force4","size":13},{"t":"arrow","p":[110,172,226,172],"c":"force2","w":2.4,"head":9},{"t":"text","p":[150,192],"s":"w > 0","c":"force2","size":13},{"t":"arrow","p":[414,172,530,172],"c":"force","w":2.4,"head":9},{"t":"text","p":[478,192],"s":"w < 0","c":"force","size":13},{"t":"text","p":[320,230],"s":"ΔU = q + w","c":"ax","size":15},{"t":"text","p":[120,248],"s":"energy entering the system","c":"muted","size":11},{"t":"text","p":[490,248],"s":"energy leaving the system","c":"muted","size":11}]}
---
The sign conventions for heat and work. The heat received by the system and the work done on it increase its internal energy and are positive; the heat given out and the work done by the system on the surroundings are negative.
:::

The first law brings together two quantities that depend on the path, $q$ and $w$, and derives from them one that does not. A gas can be taken from the same initial state to the same final state by heating it a lot and letting it expand freely, or by heating it a little and compressing it: $q$ and $w$ change from one path to another, their sum stays the same. The first law also rules out the perpetual motion machine of the first kind: no device that works in a cycle, always returning to the same state, can produce work without absorbing an equivalent amount of energy.

::: esempio The balance of a gas
A gas absorbs $350\un{J}$ of heat and, on expanding, does $120\un{J}$ of work on the surroundings. By how much does its internal energy change?

The heat enters the system, $q=+350\un{J}$; the work is done by the system, $w=-120\un{J}$. So $\Delta U=350-120=+230\un{J}$. Of the energy received as heat, a part has left as work and the rest has stayed in the gas, whose temperature has increased.
:::

## Enthalpy {#entalpia}

Most chemical reactions take place in open vessels, at the constant pressure of the atmosphere. Under these conditions the heat exchanged does not coincide with $\Delta U$, because part of the energy can be spent or gained as work of expansion. It is then convenient to introduce a new state function, **enthalpy**:

$$H=U+PV.$$

Its meaning emerges at once. For a process at constant pressure, with work of expansion only, $w=-P\,\Delta V$ and the first law gives $q_P=\Delta U+P\,\Delta V$. Now $\Delta H=\Delta U+\Delta(PV)=\Delta U+P\,\Delta V$ when $P$ is constant, so

$$\Delta H=q_P.$$

The change in enthalpy is the heat exchanged at constant pressure. This is the quantity that thermochemistry tabulates, because it is the one measured in the laboratory and in industry, where almost everything takes place at atmospheric pressure.

The difference between $\Delta H$ and $\Delta U$ depends only on the term $P\,\Delta V$. For solids and liquids the changes in volume are tiny and $\Delta H\simeq\Delta U$. When gases appear in the reaction, treating them as ideal we obtain

$$\Delta H=\Delta U+\Delta n_\mathrm{gas}\,RT,$$

where $\Delta n_\mathrm{gas}$ is the difference between the moles of gas produced and those consumed. At $298\un{K}$ the product $RT$ is about $2.48\un{kJ/mol}$, and the correction is a few kilojoules for each mole of gas that appears or disappears.

::: esempio Burning hydrogen
The combustion of hydrogen with the formation of liquid water, $\mathrm{H_2(g)}+\tfrac12\,\mathrm{O_2(g)}\to\mathrm{H_2O(l)}$, has $\Delta H=-285.8\un{kJ}$ at $25\,^\circ\mathrm{C}$. What is $\Delta U$?

One and a half moles of gas disappear and none form, hence $\Delta n_\mathrm{gas}=-1.5\un{mol}$. So
$$\Delta U=\Delta H-\Delta n_\mathrm{gas}\,RT=-285.8\un{kJ}+1.5\times2.479\un{kJ}\simeq-282.1\un{kJ}.$$
At constant pressure the atmosphere, compressing the system as it contracts, gives it about $3.7\un{kJ}$ of work; the heat released is therefore a little greater than the decrease in internal energy.
:::

## Exothermic and endothermic reactions {#esotermiche}

A reaction that at constant pressure gives heat to the surroundings has $\Delta H<0$ and is called **exothermic**; one that absorbs heat has $\Delta H>0$ and is called **endothermic**. The two terms were introduced by Marcellin Berthelot in the nineteenth century, and the choice of signs follows the convention of the system: in an exothermic reaction the system loses enthalpy, which passes to the surroundings in the form of heat.

Combustions are exothermic, and so is the reaction of iron with oxygen in the hand warmer. Endothermic processes include the decomposition of calcium carbonate in lime kilns, photosynthesis, which stores the energy of light in carbohydrates, and the dissolving in water of the ammonium nitrate of the cold pack. An enthalpy diagram represents reactants and products as levels on a vertical scale of enthalpy, and $\Delta H$ as the distance between the levels.

::: figura entalpia
{"w":640,"h":275,"items":[{"t":"text","p":[160,26],"s":"exothermic reaction","c":"force4","size":13},{"t":"arrow","p":[40,240,40,40],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,46],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[70,70,250,70],"c":"ax","w":2.6},{"t":"text","p":[160,62],"s":"CH₄(g) + 2 O₂(g)","c":"ax","size":12},{"t":"line","p":[70,230.254,250,230.254],"c":"ax","w":2.6},{"t":"text","p":[160,222.254],"s":"CO₂(g) + 2 H₂O(l)","c":"ax","size":12},{"t":"arrow","p":[84,74,84,226.254],"c":"force4","w":2.4,"head":9},{"t":"text","p":[92,140],"s":"ΔH = −890 kJ","c":"force4","size":13,"a":"start"},{"t":"text","p":[470,26],"s":"endothermic process","c":"force2","size":13},{"t":"arrow","p":[350,240,350,40],"c":"muted","w":1.4,"head":7},{"t":"text","p":[356,46],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[380,225,570,225],"c":"ax","w":2.6},{"t":"text","p":[475,217],"s":"NH₄NO₃(s) in water","c":"ax","size":12},{"t":"line","p":[380,106.78000000000002,570,106.78000000000002],"c":"ax","w":2.6},{"t":"text","p":[475,98.78000000000002],"s":"NH₄NO₃(aq)","c":"ax","size":12},{"t":"arrow","p":[392,221,392,110.78000000000002],"c":"force2","w":2.4,"head":9},{"t":"text","p":[400,170.9],"s":"ΔH = +25.7 kJ","c":"force2","size":13,"a":"start"},{"t":"text","p":[320,262],"s":"the vertical scales of the two diagrams are different","c":"muted","size":11}]}
---
Enthalpy diagrams of an exothermic reaction, the combustion of methane, and of an endothermic process, the dissolving of ammonium nitrate in water. In the first case the products lie lower than the reactants and the enthalpy given out passes to the surroundings; in the second they lie higher, and the enthalpy needed is taken from the surroundings.
:::

A **thermochemical equation** is a balanced chemical equation accompanied by the value of $\Delta H$, with the physical state of every species:

$$\mathrm{CH_4(g)}+2\,\mathrm{O_2(g)}\longrightarrow\mathrm{CO_2(g)}+2\,\mathrm{H_2O(l)},\qquad\Delta H=-890.3\un{kJ}.$$

The value refers to the amounts indicated by the coefficients: one mole of methane that reacts with two moles of oxygen. Three rules follow from the fact that enthalpy is a state function and is an extensive quantity.

1. **$\Delta H$ is proportional to the amounts.** If all the coefficients are multiplied by a factor, $\Delta H$ must be multiplied by the same factor too. Burning $2.50\un{mol}$ of methane releases $2.50\times890.3\simeq2226\un{kJ}$.
2. **On reversing the reaction, $\Delta H$ changes sign.** To transform carbon dioxide and liquid water into methane and oxygen we would need $890.3\un{kJ}$ per mole.
3. **$\Delta H$ depends on the physical state.** If the water produced stays in the vapour state, the combustion releases only $802.3\un{kJ}$: the difference, $88.0\un{kJ}$, is the enthalpy that two moles of water give out on condensing at $25\,^\circ\mathrm{C}$, $44.0\un{kJ}$ each.

With these rules the enthalpy of reaction enters stoichiometry like any reactant or product. The heat released by an amount of fuel is calculated by converting the mass into moles and multiplying by $\Delta H$ referred to one mole. One cubic metre of methane at $25\,^\circ\mathrm{C}$ and $1\un{bar}$ contains about $40.3\un{mol}$, and on burning completely releases about $35.9\un{MJ}$.

::: quotidiano Hand warmers and cold packs
In the iron-powder hand warmer the overall reaction is the oxidation of the metal, $4\,\mathrm{Fe(s)}+3\,\mathrm{O_2(g)}\to2\,\mathrm{Fe_2O_3(s)}$, with $\Delta H=-1648\un{kJ}$, that is, about $7.4\un{kJ}$ per gram of iron. The same reaction slowly rusts a gate without anyone noticing; in the hand warmer the iron is a very fine powder, mixed with salt, activated carbon and a material that holds moisture, and the oxidation is fast enough to keep the pouch warm for some hours. In the cold pack, instead, the dissolving of ammonium nitrate absorbs about $25.7\un{kJ}$ per mole of salt, about $0.32\un{kJ}$ per gram. There are also disposable hot packs based on calcium chloride, which releases about $81\un{kJ/mol}$ on dissolving in water.
:::

## The constant-pressure calorimeter {#tazza}

A **calorimeter** is a device that measures the heat exchanged in a process through the change in temperature of a body of known heat capacity. The simplest version, used in all teaching laboratories, is the “coffee-cup” calorimeter: two expanded polystyrene cups fitted one inside the other, and a lid with holes for the thermometer and the stirrer. Polystyrene is an excellent insulator, and for a few minutes the exchange of heat with the surroundings stays small.

::: figura tazza
{"w":640,"h":270,"items":[{"t":"poly","pts":[[200,80],[230,250],[410,250],[440,80]],"c":"muted","w":2},{"t":"poly","pts":[[215,90],[242,238],[398,238],[425,90]],"c":"ax","w":2},{"t":"poly","pts":[[223,135],[247,225],[393,225],[417,135]],"close":true,"fill":true,"c":"body"},{"t":"rect","p":[190,64,260,18],"c":"muted","r":3},{"t":"line","p":[275,30,275,200],"c":"force4","w":3},{"t":"circle","p":[275,204,6],"c":"force4"},{"t":"line","p":[375,40,375,190],"c":"ax","w":2},{"t":"line","p":[355,190,395,190],"c":"ax","w":2.4},{"t":"text","p":[263,40],"s":"thermometer","c":"force4","size":12,"a":"end"},{"t":"text","p":[383,44],"s":"stirrer","c":"ax","size":12,"a":"start"},{"t":"text","p":[460,72],"s":"lid","c":"muted","size":12,"a":"start"},{"t":"text","p":[460,120],"s":"two polystyrene cups","c":"muted","size":12,"a":"start"},{"t":"text","p":[325,165],"s":"solution","c":"ax","size":13}]}
---
The constant-pressure calorimeter. The reaction takes place in aqueous solution inside two insulating cups; a thermometer records the temperature, a stirrer makes it uniform. The lid is not airtight, and the pressure stays atmospheric.
:::

The reaction takes place in the solution, at atmospheric pressure, and the heat it exchanges is therefore $\Delta H$. The reasoning is based on the conservation of energy. The calorimeter and its contents form to a good approximation an isolated system; the heat $q_\mathrm{rxn}$ released or absorbed by the reaction is entirely given to, or taken from, the solution and the walls:

$$q_\mathrm{rxn}=-\left(m_\mathrm{sol}\,c_\mathrm{sol}+C_\mathrm{cal}\right)\Delta T.$$

If the temperature rises, $\Delta T>0$ and $q_\mathrm{rxn}<0$: the reaction is exothermic. The term $C_\mathrm{cal}$, the heat capacity of the vessel, the thermometer and the stirrer, is small for polystyrene cups and is often neglected; when it is needed it is determined by a preliminary test.

::: metodo Measuring the calorimeter constant
1. Pour a known mass of cold water into the calorimeter and record its temperature until it stays stable.
2. Quickly add a known mass of hot water, at a measured temperature, and stir.
3. Record the final equilibrium temperature, extrapolated as explained further on.
4. The heat given out by the hot water is equal to the sum of that gained by the cold water and that gained by the calorimeter; from the difference we derive $C_\mathrm{cal}$.
:::

A real measurement does not produce a clean jump in temperature. Before the reactant is added the temperature stays constant; after mixing it changes rapidly, reaches an extreme and then starts to drift slowly towards room temperature, because the insulation is imperfect. To derive the change that would have been observed in an ideal calorimeter, the line of the drift is extended backwards to the instant of mixing.

::: figura termogramma
{"w":640,"h":290,"items":[{"t":"axes","o":[70,250],"x":[540,"time (min)"],"y":[225,"temperature (°C)"],"sx":48,"sy":19,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"]],"yt":[[2,"14"],[4,"16"],[6,"18"],[8,"20"],[10,"22"]]},{"t":"plot","o":[70,250],"sx":48,"sy":19,"pts":[[0,10],[1,10],[2,10],[2.05,8.611],[2.1,7.474],[2.15,6.544],[2.2,5.783],[2.25,5.16],[2.3,4.651],[2.35,4.235],[2.4,3.895],[2.45,3.616],[2.5,3.389],[2.55,3.204],[2.6,3.053],[2.65,2.929],[2.7,2.829],[2.75,2.747],[2.8,2.681],[2.85,2.627],[2.9,2.584],[2.95,2.549],[3,2.521],[3.05,2.498],[3.1,2.48],[3.15,2.466],[3.2,2.455],[3.25,2.447],[3.3,2.44],[3.35,2.436],[3.4,2.432],[3.45,2.43],[3.5,2.429],[3.6,2.416],[4,2.44],[5,2.5],[6,2.56],[7,2.62],[8,2.68],[9,2.74],[10,2.8]],"c":"force2","w":2.4},{"t":"plot","o":[70,250],"sx":48,"sy":19,"pts":[[2,2.3200000000000003],[4,2.4399999999999995]],"c":"force4","w":1.6,"dash":true},{"t":"line","p":[166,60,166,250],"c":"muted","w":1.2,"dash":true},{"t":"arrow","p":[156,64,156,203.92],"c":"force","w":2,"head":8},{"t":"text","p":[271.6,124.6],"s":"ΔT = −7.68 °C","c":"force","size":12,"a":"start"},{"t":"text","p":[172,41],"s":"salt added","c":"muted","size":11,"a":"start"},{"t":"text","p":[338.79999999999995,174],"s":"slow rise: heat from the surroundings","c":"muted","size":11,"a":"start"},{"t":"text","p":[196,220.5],"s":"extrapolation","c":"force4","size":11,"a":"start"}]}
---
The trend of the temperature while $10.00\un{g}$ of ammonium nitrate dissolve in $90.0\un{g}$ of water. After the rapid cooling the solution slowly warms up, absorbing heat from the surroundings; the dashed line, extrapolated to the instant of the addition, gives the change in temperature to be used in the calculations.
:::

::: esempio The enthalpy of solution of ammonium nitrate
In a coffee-cup calorimeter containing $90.0\un{g}$ of water at $22.00\,^\circ\mathrm{C}$ we dissolve $10.00\un{g}$ of ammonium nitrate, $\mathrm{NH_4NO_3}$. The extrapolated temperature falls to $14.32\,^\circ\mathrm{C}$. Assuming that the solution has a specific heat of $4.18\un{J/(g\,K)}$ and that the heat capacity of the calorimeter is negligible, calculate the enthalpy of solution per mole of salt.

The mass of the solution is $100.0\un{g}$ and $\Delta T=-7.68\un{K}$. The heat absorbed by the process is
$$q_\mathrm{sol}=-m\,c\,\Delta T=-100.0\times4.18\times(-7.68)\un{J}\simeq+3210\un{J}.$$
The moles of salt are $10.00/80.04\simeq0.1249\un{mol}$, and so
$$\Delta_\mathrm{sol}H=\frac{+3.210\un{kJ}}{0.1249\un{mol}}\simeq+25.7\un{kJ/mol}.$$
The positive value confirms that the dissolving is endothermic. The approximations on the specific heat and on the capacity of the calorimeter introduce an uncertainty of a few per cent, acceptable for a laboratory measurement.
:::

## The bomb calorimeter {#bomba}

Combustions are ill suited to the coffee-cup calorimeter, because they require oxygen, produce gases and reach high temperatures. To measure them we use the **bomb calorimeter**, introduced by Berthelot in 1881 and later perfected up to today’s instruments. The sample, weighed precisely, is placed in a crucible inside a thick-walled steel vessel, the bomb, filled with oxygen at about $30\un{bar}$. The bomb is immersed in a known mass of water, contained in an insulated, stirred vessel; a metal wire carrying a current ignites the combustion, which is complete in a few seconds.

::: figura bomba
{"w":640,"h":280,"items":[{"t":"rect","p":[150,50,340,215],"c":"muted","r":8},{"t":"rect","p":[180,80,280,170],"c":"body","r":4},{"t":"rect","p":[270,140,100,90],"c":"muted","r":12},{"t":"line","p":[300,80,300,150],"c":"ax","w":1.6},{"t":"line","p":[340,80,340,150],"c":"ax","w":1.6},{"t":"line","p":[300,180,340,180],"c":"force4","w":2},{"t":"circle","p":[320,200,7],"c":"force"},{"t":"line","p":[220,30,220,200],"c":"force4","w":3},{"t":"circle","p":[220,204,6],"c":"force4"},{"t":"line","p":[420,30,420,215],"c":"ax","w":2},{"t":"line","p":[402,215,438,215],"c":"ax","w":2.4},{"t":"text","p":[212,40],"s":"thermometer","c":"force4","size":12,"a":"end"},{"t":"text","p":[428,40],"s":"stirrer","c":"ax","size":12,"a":"start"},{"t":"text","p":[320,40],"s":"ignition wires","c":"ax","size":12},{"t":"text","p":[505,110],"s":"water","c":"force2","size":12,"a":"start"},{"t":"line","p":[460,106,500,106],"c":"force2","w":1.2},{"t":"text","p":[505,170],"s":"steel bomb","c":"muted","size":12,"a":"start"},{"t":"line","p":[370,166,500,166],"c":"muted","w":1.2},{"t":"text","p":[505,215],"s":"sample and O₂","c":"force","size":12,"a":"start"},{"t":"line","p":[330,206,500,210],"c":"force","w":1.2},{"t":"text","p":[505,255],"s":"insulating jacket","c":"muted","size":12,"a":"start"},{"t":"line","p":[490,250,500,252],"c":"muted","w":1.2}]}
---
Diagram of the bomb calorimeter. The combustion takes place in the closed steel vessel, at constant volume; the heat passes to the surrounding water, whose temperature is measured to within thousandths of a degree.
:::

Since the bomb is closed and rigid, the volume does not change, the work of expansion is zero and the heat exchanged coincides with the change in internal energy: $q_V=\Delta U$. The bomb and the water around it are treated as a single body of heat capacity $C$, which is determined by burning a reference substance. The universally adopted calibration sample is benzoic acid, $\mathrm{C_6H_5COOH}$, a stable, non-hygroscopic solid that is easy to purify; the reference material distributed by NIST, under the standard conditions of the bomb, releases $26.434\un{kJ}$ per gram.

::: esempio Calibrating the bomb and burning ethanol
On burning $1.200\un{g}$ of benzoic acid the temperature of the calorimeter rises by $3.095\un{K}$. In a second test, with the same mass of water, $0.950\un{g}$ of liquid ethanol produce an increase of $2.745\un{K}$. Calculate the internal energy and the enthalpy of combustion of ethanol per mole.

The heat capacity of the calorimeter is
$$C=\frac{1.200\times26.434\un{kJ}}{3.095\un{K}}\simeq10.25\un{kJ/K}.$$
In the second test the heat released is $10.25\times2.745\simeq28.13\un{kJ}$, that is, $29.61\un{kJ}$ per gram of ethanol. With a molar mass of $46.07\un{g/mol}$,
$$\Delta_\mathrm{c}U\simeq-29.61\times46.07\un{kJ/mol}\simeq-1364\un{kJ/mol}.$$
In the reaction $\mathrm{C_2H_5OH(l)}+3\,\mathrm{O_2(g)}\to{}$ $2\,\mathrm{CO_2(g)}+3\,\mathrm{H_2O(l)}$ the moles of gas go from three to two, $\Delta n_\mathrm{gas}=-1$, and so
$$\Delta_\mathrm{c}H=\Delta_\mathrm{c}U+\Delta n_\mathrm{gas}RT\simeq-1364-2.5\simeq-1367\un{kJ/mol},$$
in agreement with the value derived from the tabulated enthalpies of formation.
:::

::: storia The ice calorimeter
The first quantitative calorimeter was built by Antoine Lavoisier and Pierre-Simon Laplace and described in their memoir on heat of 1783. The body to be studied was placed in a chamber surrounded by ice at $0\,^\circ\mathrm{C}$; the heat released melted part of the ice, and the water collected, when weighed, measured the heat. A second layer of ice on the outside prevented the heat of the surroundings from reaching the inner one. With this apparatus Lavoisier and Laplace measured the heat released by a guinea pig in ten hours and compared it with that produced by burning the amount of carbon that generates the same carbon dioxide breathed out by the animal, and concluded that respiration is a slow combustion.
:::

::: quotidiano The energy written on food labels
The calories shown on food packaging are, in origin, energies of combustion measured with the bomb calorimeter, corrected for the part that the body is unable to use. In the European Union the energy value to be declared is calculated with factors fixed by Regulation 1169/2011: $17\un{kJ}$ per gram of carbohydrates and of proteins, $37\un{kJ}$ per gram of fats, $29\un{kJ}$ per gram of ethyl alcohol. The last factor compares well with the heat of combustion of ethanol just calculated, about $29.7\un{kJ/g}$. One food kilocalorie corresponds to $4.184\un{kJ}$.
:::

## Hess’s law {#hess}

Many enthalpies of reaction cannot be measured directly. The combustion of carbon to carbon monoxide, $\mathrm{C(graphite)}+\tfrac12\,\mathrm{O_2(g)}\to\mathrm{CO(g)}$, is a classic example: burning graphite with little oxygen always gives a mixture of carbon monoxide and carbon dioxide, and the heat measured corresponds to neither of the two pure reactions. Yet the value of $\Delta H$ is known precisely, because enthalpy is a state function.

::: legge Hess’s law
If a reaction can be written as the sum of two or more reactions, its change in enthalpy is the sum of the changes in enthalpy of those reactions.
:::

The chemist Germain Henri Hess, who worked in St Petersburg, stated the law in 1840 as an experimental result, the “law of constant heat summation”. Today we recognise it as a direct consequence of the first law: if $\Delta H$ depends only on the initial and final states, any path linking the same states must give the same change.

For carbon monoxide we use two complete combustions, both measurable with the bomb calorimeter:

$$\begin{aligned}
\mathrm{C(graphite)}+\mathrm{O_2(g)}&\longrightarrow\mathrm{CO_2(g)} &\Delta H_1&=-393.5\un{kJ}\\
\mathrm{CO(g)}+\tfrac12\,\mathrm{O_2(g)}&\longrightarrow\mathrm{CO_2(g)} &\Delta H_2&=-283.0\un{kJ}
\end{aligned}$$

Leaving the first reaction as it is and reversing the second, with the sign of $\Delta H_2$ changed, the sum of the two equations gives precisely the reaction we want: the mole of $\mathrm{CO_2}$ appears on the right in the first and on the left in the reversed second, and cancels, while half a mole of oxygen on the left cancels with half a mole on the right. So

$$\Delta H=\Delta H_1-\Delta H_2=-393.5+283.0=-110.5\un{kJ}.$$

::: figura hess
{"w":640,"h":275,"items":[{"t":"arrow","p":[40,260,40,30],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,36],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[80,50,400,50],"c":"ax","w":2.6},{"t":"text","p":[408,55],"s":"C(graphite) + O₂(g)","c":"ax","size":12,"a":"start"},{"t":"line","p":[240,107.46000000000001,400,107.46000000000001],"c":"ax","w":2.6},{"t":"text","p":[408,112.46000000000001],"s":"CO(g) + ½ O₂(g)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,254.62,400,254.62],"c":"ax","w":2.6},{"t":"text","p":[408,259.62],"s":"CO₂(g)","c":"ax","size":12,"a":"start"},{"t":"arrow","p":[120,54,120,250.62],"c":"force2","w":2.6,"head":9},{"t":"text","p":[128,152.3],"s":"−393.5 kJ","c":"force2","size":13,"a":"start"},{"t":"arrow","p":[290,54,290,103.46000000000001],"c":"force4","w":2.2,"head":8},{"t":"text","p":[298,83.7],"s":"ΔH = ?","c":"force4","size":13,"a":"start"},{"t":"arrow","p":[350,111.46000000000001,350,250.62],"c":"force3","w":2.2,"head":8},{"t":"text","p":[358,186],"s":"−283.0 kJ","c":"force3","size":13,"a":"start"}]}
---
Hess’s law for the formation of carbon monoxide. Passing from graphite to carbon dioxide in a single step, on the left, or in two steps through the monoxide, on the right, involves the same overall change in enthalpy; the first of the two steps is derived by difference.
:::

::: metodo Combining thermochemical equations
1. Write the reaction sought, balanced, with the physical states.
2. Choose from the known reactions those that contain the species of the reaction sought.
3. Reverse the reactions that have a species on the wrong side, changing the sign of $\Delta H$.
4. Multiply the reactions by the factors that make the coefficients equal, multiplying $\Delta H$ as well.
5. Add the equations, check that the intermediate species cancel and that the reaction sought is left, and add the values of $\Delta H$.
:::

## Standard enthalpies of formation {#formazione}

Hess’s law makes it possible to build a compact table from which the enthalpy of a great many reactions can be derived. We must first fix a common reference, because enthalpies depend on temperature, pressure and physical state.

The **standard state** of a substance is its pure form at a pressure of $1\un{bar}$, which IUPAC has recommended since 1982 in place of the old atmosphere; for a species in solution it is a concentration of $1\un{mol/kg}$ under ideal conditions. The temperature must be specified, and the tables almost always refer to $298.15\un{K}$. Quantities referred to standard states are marked with the symbol $^\circ$.

The **standard enthalpy of formation** $\Delta_\mathrm{f}H^\circ$ of a compound is the change in enthalpy of the reaction that forms one mole of the compound, in its standard state, from the elements in their reference form, the most stable under standard conditions: graphite for carbon, $\mathrm{O_2(g)}$ for oxygen, $\mathrm{H_2(g)}$ for hydrogen, $\mathrm{Br_2(l)}$ for bromine. For liquid ethanol, for example,

$$2\,\mathrm{C(graphite)}+3\,\mathrm{H_2(g)}+\tfrac12\,\mathrm{O_2(g)}\longrightarrow\mathrm{C_2H_5OH(l)},\qquad\Delta_\mathrm{f}H^\circ=-277.7\un{kJ/mol}.$$

By definition, the standard enthalpy of formation of an element in its reference form is zero. Diamond, which is not the reference form of carbon, has $\Delta_\mathrm{f}H^\circ=+1.90\un{kJ/mol}$: transforming graphite into diamond requires energy, and at ordinary pressure diamond is only a metastable form, which survives because the inverse transformation is extremely slow.

| Substance | $\Delta_\mathrm{f}H^\circ$ ($\mathrm{kJ/mol}$) |
|---|---|
| $\mathrm{H_2O(l)}$ | $-285.8$ |
| $\mathrm{H_2O(g)}$ | $-241.8$ |
| $\mathrm{CO_2(g)}$ | $-393.5$ |
| $\mathrm{CO(g)}$ | $-110.5$ |
| $\mathrm{NH_3(g)}$ | $-46.11$ |
| $\mathrm{Fe_2O_3(s)}$ | $-824.2$ |
| $\mathrm{Al_2O_3(s)}$ | $-1676$ |
| $\mathrm{NH_4NO_3(s)}$ | $-365.6$ |
| $\mathrm{CH_4(g)}$ | $-74.81$ |
| $\mathrm{C_2H_2(g)}$ | $+226.7$ |
| $\mathrm{C_2H_4(g)}$ | $+52.26$ |
| $\mathrm{C_3H_8(g)}$ | $-103.8$ |
| $\mathrm{CH_3OH(l)}$ | $-238.7$ |
| $\mathrm{C_2H_5OH(l)}$ | $-277.7$ |
| $\mathrm{CaCO_3(s)}$ | $-1207$ |
| $\mathrm{CaO(s)}$ | $-635.1$ |

With these values the standard enthalpy of any reaction is calculated with a single formula. Let us imagine breaking up all the reactants into the elements, which requires $-\sum\nu\,\Delta_\mathrm{f}H^\circ(\text{reactants})$, and then recombining the elements into the products, which supplies $\sum\nu\,\Delta_\mathrm{f}H^\circ(\text{products})$. By Hess’s law,

$$\Delta_\mathrm{r}H^\circ=\sum\nu_\mathrm{p}\,\Delta_\mathrm{f}H^\circ(\text{products})-\sum\nu_\mathrm{r}\,\Delta_\mathrm{f}H^\circ(\text{reactants}),$$

where the $\nu$ are the stoichiometric coefficients.

::: figura formazione
{"w":640,"h":290,"items":[{"t":"arrow","p":[40,270,40,25],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,30],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[80,60,330,60],"c":"ax","w":2.6},{"t":"text","p":[338,65],"s":"C(graphite) + 2 H₂(g) + 2 O₂(g)   (H = 0)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,76.4582,250,76.4582],"c":"ax","w":2.6},{"t":"text","p":[258,81.4582],"s":"CH₄(g) + 2 O₂(g)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,272.322,330,272.322],"c":"ax","w":2.6},{"t":"text","p":[338,277.322],"s":"CO₂(g) + 2 H₂O(l)","c":"ax","size":12,"a":"start"},{"t":"arrow","p":[200,63,200,73.4582],"c":"force2","w":2,"head":6},{"t":"text","p":[188,72],"s":"−74.8","c":"force2","size":11,"a":"end"},{"t":"arrow","p":[300,64,300,268.322],"c":"force3","w":2.4,"head":9},{"t":"text","p":[308,206.2],"s":"−393.5 + 2(−285.8) = −965.1","c":"force3","size":12,"a":"start"},{"t":"arrow","p":[140,80.4582,140,268.322],"c":"force4","w":2.4,"head":9},{"t":"text","p":[148,174.4],"s":"ΔH° = −890.3 kJ","c":"force4","size":13,"a":"start"}]}
---
Calculating the enthalpy of combustion of methane by going through the elements. The zero level is that of the elements in their reference forms; methane lies $74.8\un{kJ}$ lower, the products $965.1\un{kJ}$ lower. The difference is the enthalpy of reaction.
:::

::: esempio The combustion of methane
Calculate $\Delta_\mathrm{r}H^\circ$ for $\mathrm{CH_4(g)}+2\,\mathrm{O_2(g)}\to\mathrm{CO_2(g)}+2\,\mathrm{H_2O(l)}$.

Products: $-393.5+2\times(-285.8)=-965.1\un{kJ}$. Reactants: $-74.81+2\times0=-74.81\un{kJ}$. So
$$\Delta_\mathrm{r}H^\circ=-965.1-(-74.81)\simeq-890.3\un{kJ}.$$
Oxygen, an element in its reference form, does not contribute.
:::

The same relation is used in reverse to derive enthalpies of formation from measured enthalpies of combustion. For liquid octane, a typical component of petrol, the combustion $\mathrm{C_8H_{18}(l)}+\tfrac{25}{2}\,\mathrm{O_2(g)}\to{}$ $8\,\mathrm{CO_2(g)}+9\,\mathrm{H_2O(l)}$ has $\Delta_\mathrm{c}H^\circ=-5470\un{kJ/mol}$. Isolating the unknown,
$$\Delta_\mathrm{f}H^\circ(\mathrm{C_8H_{18}})=8\times(-393.5)+9\times(-285.8)+5470\simeq-250\un{kJ/mol}.$$
Almost all the enthalpies of formation of organic compounds have been obtained in this way.

For ions in solution an additional convention is adopted, because it is impossible to prepare a solution that contains only positive ions. The standard enthalpy of formation of the ion $\mathrm{H^+(aq)}$ is set equal to zero, and all the others are measured with respect to it. With the tabulated values for $\mathrm{Ca^{2+}(aq)}$, $-542.8\un{kJ/mol}$, and for $\mathrm{Cl^-(aq)}$, $-167.2\un{kJ/mol}$, the enthalpy of solution of solid calcium chloride, $-795.8\un{kJ/mol}$, comes out as
$$\Delta_\mathrm{sol}H^\circ=-542.8+2\times(-167.2)-(-795.8)=-81.4\un{kJ/mol}.$$
It is the same salt that is spread on icy roads: on dissolving in the water of the partly melted ice it releases heat there, besides lowering its freezing point.

## Bond enthalpies {#legami}

A chemical reaction breaks some bonds and forms others. Breaking a bond always requires energy, forming one always releases it, and the balance between the two amounts is the enthalpy of reaction. The **bond enthalpy** $D$ of a bond $\mathrm{A{-}B}$ is the change in enthalpy for the breaking of one mole of those bonds in the gas phase, with the formation of gaseous atoms or fragments.

For diatomic molecules the definition is unambiguous and is derived from the enthalpies of formation of the gaseous atoms. With $\Delta_\mathrm{f}H^\circ$ of $\mathrm{H(g)}$, $\mathrm{O(g)}$ and $\mathrm{Cl(g)}$, respectively $218.0$, $249.2$ and $121.7\un{kJ/mol}$, we obtain $D(\mathrm{H{-}H})=436.0\un{kJ/mol}$, $D(\mathrm{O{=}O})=498.4\un{kJ/mol}$ and $D(\mathrm{Cl{-}Cl})=243.4\un{kJ/mol}$, and for gaseous hydrogen chloride, with $\Delta_\mathrm{f}H^\circ=-92.31\un{kJ/mol}$,
$$D(\mathrm{H{-}Cl})=218.0+121.7-(-92.31)\simeq432.0\un{kJ/mol}.$$

In polyatomic molecules bonds of the same type are not equivalent. Tearing the first hydrogen from methane requires an energy different from tearing off the second, and a $\mathrm{C{-}H}$ bond of ethane is not identical to one of methane. We then use **average bond enthalpies**. From the complete atomisation of methane, $\mathrm{CH_4(g)}\to\mathrm{C(g)}+4\,\mathrm{H(g)}$, which requires $716.7+4\times218.0+74.81$, that is, about $1663.5\un{kJ/mol}$, we derive an average value of $415.9\un{kJ/mol}$ for the $\mathrm{C{-}H}$ bond; in the same way water gives $463.5\un{kJ/mol}$ for the $\mathrm{O{-}H}$ bond and carbon dioxide $804.3\un{kJ/mol}$ for the $\mathrm{C{=}O}$ bond.

::: figura legami
{"w":640,"h":295,"items":[{"t":"arrow","p":[40,280,40,15],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,22],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[80,55.3,380,55.3],"c":"ax","w":2.6},{"t":"text","p":[388,60.3],"s":"C(g) + 4 H(g) + 4 O(g)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,220.3,220,220.3],"c":"ax","w":2.6},{"t":"text","p":[228,225.3],"s":"CH₄ + 2 O₂","c":"ax","size":12,"a":"start"},{"t":"line","p":[240,270,380,270],"c":"ax","w":2.6},{"t":"text","p":[388,275],"s":"CO₂ + 2 H₂O(g)","c":"ax","size":12,"a":"start"},{"t":"arrow","p":[120,216.3,120,59.3],"c":"force2","w":2.4,"head":9},{"t":"text","p":[112,137.8],"s":"+2660","c":"force2","size":12,"a":"end"},{"t":"text","p":[112,153.8],"s":"bonds broken","c":"muted","size":11,"a":"end"},{"t":"arrow","p":[330,59.3,330,266],"c":"force4","w":2.4,"head":9},{"t":"text","p":[338,162.7],"s":"−3463","c":"force4","size":12,"a":"start"},{"t":"text","p":[338,178.7],"s":"bonds formed","c":"muted","size":11,"a":"start"},{"t":"arrow","p":[200,224.3,200,266],"c":"force3","w":2,"head":7},{"t":"text","p":[208,263.1],"s":"−802","c":"force3","size":12,"a":"start"}]}
---
The combustion of methane broken down into two imaginary steps: the breaking of all the bonds of the reactants, down to the gaseous atoms, and the formation of the bonds of the products. The values in kilojoules refer to the reaction with water in the vapour state.
:::

To estimate the enthalpy of a reaction in the gas phase we add the enthalpies of the bonds broken and subtract those of the bonds formed:

$$\Delta_\mathrm{r}H\simeq\sum D(\text{bonds broken})-\sum D(\text{bonds formed}).$$

The estimate is useful above all for molecules whose formation data are missing. It is best, however, to measure its reliability on a known case. From ethane we derive, by subtracting six $\mathrm{C{-}H}$ bonds of $415.9\un{kJ/mol}$, an enthalpy of the $\mathrm{C{-}C}$ bond of about $330.8\un{kJ/mol}$. With these two values, gaseous propane, which contains two $\mathrm{C{-}C}$ bonds and eight $\mathrm{C{-}H}$ bonds, would have
$$\Delta_\mathrm{f}H^\circ\simeq3\times716.7+8\times218.0-(2\times330.8+8\times415.9)\simeq-94.5\un{kJ/mol},$$
against the measured value of $-103.8\un{kJ/mol}$. The error, about $9\un{kJ/mol}$, is small compared with the atomisation energies at play, almost $4000\un{kJ/mol}$, though not negligible compared with the enthalpy of formation itself. Bond enthalpies give reasonable estimates, often within a few tens of kilojoules; for accurate calculations we need the enthalpies of formation. The relation between bond energy, length and strength is taken up in the chapter [Covalent bonding and bond energy](unit:chemistry-07).

## Fuels {#combustibili}

Most of the energy used by humanity comes from the combustion of substances that contain carbon and hydrogen. Different fuels are compared at equal mass, and the figure sums up the values calculated from the enthalpies of formation, together with the mass of carbon dioxide emitted for each megajoule of energy produced.

::: figura combustibili
{"w":640,"h":300,"items":[{"t":"text","p":[170,22],"s":"energy released (kJ/g)","c":"ax","size":13},{"t":"text","p":[480,22],"s":"CO₂ emitted (g per MJ)","c":"ax","size":13},{"t":"text","p":[64,56],"s":"H₂","c":"ax","size":12,"a":"end"},{"t":"rect","p":[72,43,219.8,20],"c":"force","r":1},{"t":"text","p":[295.8,58],"s":"141.8","c":"ax","size":11,"a":"start"},{"t":"text","p":[404,58],"s":"0","c":"ax","size":11,"a":"start"},{"t":"text","p":[64,88],"s":"CH₄","c":"ax","size":12,"a":"end"},{"t":"rect","p":[72,75,86,20],"c":"force","r":1},{"t":"text","p":[162,90],"s":"55.5","c":"ax","size":11,"a":"start"},{"t":"rect","p":[400,75,79,20],"c":"force3","r":1},{"t":"text","p":[483,90],"s":"49.4","c":"ax","size":11,"a":"start"},{"t":"text","p":[64,120],"s":"C₄H₁₀","c":"ax","size":12,"a":"end"},{"t":"rect","p":[72,107,76.7,20],"c":"force","r":1},{"t":"text","p":[152.7,122],"s":"49.5","c":"ax","size":11,"a":"start"},{"t":"rect","p":[400,107,97.9,20],"c":"force3","r":1},{"t":"text","p":[501.9,122],"s":"61.2","c":"ax","size":11,"a":"start"},{"t":"text","p":[64,152],"s":"C₈H₁₈","c":"ax","size":12,"a":"end"},{"t":"rect","p":[72,139,74.2,20],"c":"force","r":1},{"t":"text","p":[150.2,154],"s":"47.9","c":"ax","size":11,"a":"start"},{"t":"rect","p":[400,139,103,20],"c":"force3","r":1},{"t":"text","p":[507,154],"s":"64.4","c":"ax","size":11,"a":"start"},{"t":"text","p":[64,184],"s":"C","c":"ax","size":12,"a":"end"},{"t":"rect","p":[72,171,50.8,20],"c":"force","r":1},{"t":"text","p":[126.8,186],"s":"32.8","c":"ax","size":11,"a":"start"},{"t":"rect","p":[400,171,178.9,20],"c":"force3","r":1},{"t":"text","p":[582.9,186],"s":"111.8","c":"ax","size":11,"a":"start"},{"t":"text","p":[64,216],"s":"C₂H₅OH","c":"ax","size":12,"a":"end"},{"t":"rect","p":[72,203,46,20],"c":"force","r":1},{"t":"text","p":[122,218],"s":"29.7","c":"ax","size":11,"a":"start"},{"t":"rect","p":[400,203,103,20],"c":"force3","r":1},{"t":"text","p":[507,218],"s":"64.4","c":"ax","size":11,"a":"start"},{"t":"text","p":[64,248],"s":"CH₃OH","c":"ax","size":12,"a":"end"},{"t":"rect","p":[72,235,35.2,20],"c":"force","r":1},{"t":"text","p":[111.2,250],"s":"22.7","c":"ax","size":11,"a":"start"},{"t":"rect","p":[400,235,97,20],"c":"force3","r":1},{"t":"text","p":[501,250],"s":"60.6","c":"ax","size":11,"a":"start"},{"t":"line","p":[72,36,72,268],"c":"ax","w":1.4},{"t":"line","p":[400,36,400,268],"c":"ax","w":1.4},{"t":"text","p":[320,288],"s":"complete combustion at 25 °C, with liquid water among the products","c":"muted","size":11}]}
---
Energy released per gram and carbon dioxide emitted per megajoule in the complete combustion of some fuels. Octane represents petrol, pure carbon represents coal, butane represents liquefied petroleum gases.
:::

Three observations emerge from the numbers.

- **Hydrogen is the most energetic fuel per unit mass**, $141.8\un{kJ/g}$, almost three times methane, and its combustion produces only water. Per unit volume, however, it is at a disadvantage: even compressed to hundreds of bars or liquefied at $-253\,^\circ\mathrm{C}$ it takes up much more space than petrol for the same energy, and it must itself be produced at an energy cost.
- **Among hydrocarbons, more hydrogen means more energy and less carbon dioxide.** Methane, with four hydrogen atoms per carbon atom, emits $49.4\un{g}$ of $\mathrm{CO_2}$ per megajoule; octane $64.4\un{g}$; coal, almost pure carbon, $111.8\un{g}$, more than double methane.
- **Alcohols release less energy than the corresponding hydrocarbons**, because they already contain oxygen: they are partly oxidised. Ethanol releases $29.7\un{kJ/g}$, methanol $22.7\un{kJ/g}$, less than half as much as petrol.

::: nota Higher and lower heating value
The values of the figure refer to combustion with liquid water among the products, and correspond to what engineers call the higher heating value. In engines and in many boilers the water leaves the chimney as vapour, and the energy actually available is the lower heating value, calculated with gaseous water. For methane the two values are $890.3$ and $802.3\un{kJ/mol}$, that is, $55.5$ and $50.0\un{kJ/g}$. Condensing boilers cool the flue gases until their vapour condenses and recover part of that difference, which for methane is almost $10\%$ of the total.
:::

::: quotidiano Thermite
Highly exothermic reactions are not always combustions in air. A mixture of aluminium powder and iron oxide, thermite, reacts according to $2\,\mathrm{Al(s)}+\mathrm{Fe_2O_3(s)}\to\mathrm{Al_2O_3(s)}+2\,\mathrm{Fe(s)}$, releasing about $852\un{kJ}$ per mole of oxide. Per gram of mixture the energy, about $4\un{kJ/g}$, is about twelve times smaller than that of petrol; the mixture, however, already contains the oxygen it needs, reacts in a few seconds in a confined space and brings the products above the melting temperature of iron. This is why the reaction is still used to weld railway rails on site. The value of $\Delta H$ given refers to solid products at $25\,^\circ\mathrm{C}$; in the real reaction a small part of the energy released is spent on melting the iron.
:::

## Enthalpy and changes of state {#passaggi}

Melting, evaporation and sublimation also involve changes in enthalpy, because they require the attractions between the particles to be overcome. The **enthalpy of fusion** of water at $0\,^\circ\mathrm{C}$ is $6.01\un{kJ/mol}$; the **enthalpy of vaporisation** is $40.7\un{kJ/mol}$ at $100\,^\circ\mathrm{C}$ and $44.0\un{kJ/mol}$ at $25\,^\circ\mathrm{C}$. Evaporating water requires almost seven times more energy than melting it: in melting the molecules stay in contact and break only part of the hydrogen bonds, in vaporisation they separate completely.

During a change of state at constant pressure the temperature stays constant until the whole substance has changed phase, because the heat supplied serves to change the state. A heating curve shows this directly.

::: figura riscaldamento
{"w":640,"h":285,"items":[{"t":"axes","o":[70,250],"x":[560,"heat supplied (kJ)"],"y":[222,"temperature (°C)"],"sx":9,"sy":1.4,"xt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"]],"yt":[[30,"0"],[80,"50"],[130,"100"]]},{"t":"plot","o":[70,250],"sx":9,"sy":1.4,"pts":[[0,10],[0.757,30],[6.767,30],[14.299,130],[54.999,130],[55.72,150]],"c":"force4","w":2.6},{"t":"text","p":[80.8,198],"s":"melting 6.0 kJ","c":"force2","size":11,"a":"start"},{"t":"text","p":[268.7,58],"s":"boiling 40.7 kJ","c":"force2","size":11,"a":"start"},{"t":"text","p":[178.9,142],"s":"liquid 7.5 kJ","c":"ax","size":11,"a":"start"},{"t":"text","p":[84,224.8],"s":"ice","c":"muted","size":11,"a":"start"},{"t":"text","p":[559,34],"s":"vapour","c":"muted","size":11,"a":"end"}]}
---
The heating curve of one mole of water, $18.0\un{g}$, at atmospheric pressure, from ice at $-20\,^\circ\mathrm{C}$ to vapour at $120\,^\circ\mathrm{C}$. The sloping stretches correspond to the heating of a single phase, with specific heats of about $2.1$, $4.18$ and $2.0\un{J/(g\,K)}$ for ice, liquid water and vapour; the horizontal stretches to the changes of state.
:::

Boiling is by far the longest stretch: of the roughly $55.7\un{kJ}$ needed for the whole path, $40.7$ serve to vaporise the water at $100\,^\circ\mathrm{C}$, against the $7.5$ that are enough to bring it from $0$ to $100\,^\circ\mathrm{C}$. Our body uses this property to cool itself: the evaporation of one litre of sweat, about $55.5\un{mol}$ of water, takes about $2.4\un{MJ}$ from the skin.

::: approfondimento The enthalpy of reaction at different temperatures
The tabulated values refer to $298.15\un{K}$. For another temperature we build a Hess cycle: the reactants are cooled to $298.15\un{K}$, the reaction is made to take place, the products are heated to the initial temperature. If the heat capacities can be considered constant, the result is Kirchhoff’s law,
$$\Delta_\mathrm{r}H(T_2)=\Delta_\mathrm{r}H(T_1)+\Delta C_P\,(T_2-T_1),\qquad\Delta C_P=\sum\nu_\mathrm{p}C_{P,m}(\text{products})-\sum\nu_\mathrm{r}C_{P,m}(\text{reactants}).$$
For the formation of water vapour, $\mathrm{H_2(g)}+\tfrac12\,\mathrm{O_2(g)}\to\mathrm{H_2O(g)}$, with molar heat capacities of $28.8$, $29.4$ and $33.6\un{J/(mol\,K)}$, we have $\Delta C_P=33.6-28.8-14.7=-9.9\un{J/K}$. On going from $298$ to $373\un{K}$ the enthalpy of reaction changes by $-9.9\times75\un{J}\simeq-0.74\un{kJ}$, from $-241.8$ to $-242.5\un{kJ/mol}$. The correction is small over intervals of a few tens of kelvins, and becomes important only for reactions carried out at temperatures very different from room temperature.
:::

## Why reactions happen {#spontaneita}

Exothermic reactions are numerous among those that take place spontaneously, and throughout the nineteenth century Berthelot and other chemists thought that the sign of $\Delta H$ decided the direction of transformations. The cold pack of the first-aid box is enough to refute the idea: ammonium nitrate dissolves in water by itself, without any outside intervention, yet it absorbs heat. Ice melting at room temperature, water evaporating from a puddle, the sodium hydrogencarbonate of baking powder that decomposes in the oven and releases carbon dioxide are other processes that are both spontaneous and endothermic. A second criterion is needed.

This criterion is **entropy**, $S$, introduced by Rudolf Clausius in 1865. Ludwig Boltzmann gave its microscopic interpretation: entropy measures the number $W$ of different ways in which the particles of a system can arrange their positions and energies compatibly with its macroscopic state,

$$S=k_\mathrm{B}\ln W,$$

the formula engraved on his tomb in Vienna. A gas has a much greater entropy than the corresponding liquid, because its molecules have an enormous volume available; a solute dispersed in a solution generally has more entropy than the ordered crystal from which it comes. The **second law of thermodynamics** states that in every spontaneous transformation the total entropy, of the system plus the surroundings, increases.

For a system at constant temperature and pressure the balance between enthalpy and entropy is summed up in a single state function, the **Gibbs energy**, named after the American physicist Josiah Willard Gibbs who introduced it in the 1870s:

$$G=H-TS,\qquad\Delta G=\Delta H-T\,\Delta S.$$

::: legge Criterion of spontaneity
At constant temperature and pressure a transformation takes place spontaneously if $\Delta G<0$; it is at equilibrium if $\Delta G=0$; the inverse transformation is spontaneous if $\Delta G>0$.
:::

The term $-T\Delta S$ explains the cold pack. The third law of thermodynamics establishes that the entropy of a perfect crystal is zero at absolute zero, and makes it possible to tabulate absolute standard molar entropies. For ammonium nitrate they are $151.1\un{J/(mol\,K)}$ for the solid and $259.8\un{J/(mol\,K)}$ for the solution: the dissolving has $\Delta S^\circ=+108.7\un{J/K}$ per mole. At $298\un{K}$,
$$\Delta G^\circ=25.7\un{kJ}-298.15\un{K}\times0.1087\un{kJ/K}\simeq-6.7\un{kJ}.$$
The increase in entropy prevails over the absorption of heat, and the salt dissolves spontaneously while cooling the solution.

The sign of $\Delta G$ depends on the combination of the signs of $\Delta H$ and $\Delta S$, and on the temperature.

| $\Delta H$ | $\Delta S$ | behaviour |
|---|---|---|
| $<0$ | $>0$ | spontaneous at every temperature |
| $<0$ | $<0$ | spontaneous at low temperature |
| $>0$ | $>0$ | spontaneous at high temperature |
| $>0$ | $<0$ | never spontaneous |

In the two intermediate cases there is an inversion temperature, $T=\Delta H/\Delta S$, at which $\Delta G$ vanishes. Assuming that $\Delta H$ and $\Delta S$ change little with temperature, we estimate it with the data at $298\un{K}$.

::: esempio Reducing iron with carbon
Estimate the temperature above which the reaction $\mathrm{Fe_2O_3(s)}+3\,\mathrm{C(graphite)}\to{}$ $2\,\mathrm{Fe(s)}+3\,\mathrm{CO(g)}$ becomes spontaneous, with standard entropies of $87.40$, $5.74$, $27.28$ and $197.7\un{J/(mol\,K)}$ respectively for $\mathrm{Fe_2O_3}$, graphite, iron and $\mathrm{CO}$.

The enthalpy of reaction is $\Delta H^\circ=3\times(-110.5)-(-824.2)$, that is, $+492.7\un{kJ}$. The entropy of reaction is
$$\Delta S^\circ=2\times27.28+3\times197.7-87.40-3\times5.74\simeq+543.0\un{J/K},$$
positive above all because of the formation of three moles of gas. The inversion temperature is
$$T=\frac{492.7\times10^3\un{J}}{543.0\un{J/K}}\simeq907\un{K},$$
about $634\,^\circ\mathrm{C}$. At room temperature $\Delta G^\circ\simeq+331\un{kJ}$ and the ore stays stable for ever in contact with coal; at high temperature the entropic term prevails. In blast furnaces, where temperatures go far above $1000\,^\circ\mathrm{C}$, iron is obtained in precisely this way, although the main reducing agent is the carbon monoxide that forms from the coke.
:::

::: figura gibbs
{"w":640,"h":290,"items":[{"t":"line","p":[80,150,620,150],"c":"ax","w":1.4},{"t":"arrow","p":[80,280,80,15],"c":"ax","w":1.6,"head":9},{"t":"text","p":[88,22],"s":"ΔG° (kJ)","c":"ax","size":14,"a":"start"},{"t":"text","p":[618,172],"s":"T (K)","c":"ax","size":14,"a":"end"},{"t":"line","p":[206,146,206,154],"c":"ax"},{"t":"text","p":[206,170],"s":"300","c":"muted","size":12},{"t":"line","p":[332,146,332,154],"c":"ax"},{"t":"text","p":[332,170],"s":"600","c":"muted","size":12},{"t":"line","p":[458,146,458,154],"c":"ax"},{"t":"text","p":[458,170],"s":"900","c":"muted","size":12},{"t":"line","p":[76,234,80,234],"c":"ax"},{"t":"text","p":[72,238],"s":"−200","c":"muted","size":12,"a":"end"},{"t":"line","p":[76,66,80,66],"c":"ax"},{"t":"text","p":[72,70],"s":"200","c":"muted","size":12,"a":"end"},{"t":"plot","o":[80,150],"sx":0.42,"sy":0.42,"pts":[[420,264.6],[1250,-186.1]],"c":"force4","w":2.6},{"t":"circle","p":[461.1,150,5],"c":"force"},{"t":"text","p":[467.1,138],"s":"907 K","c":"force","size":13,"a":"start"},{"t":"text","p":[96.8,100],"s":"non-spontaneous","c":"muted","size":12,"a":"start"},{"t":"text","p":[500,220],"s":"spontaneous","c":"muted","size":12,"a":"start"}]}
---
The standard Gibbs energy of the reduction of iron(III) oxide with carbon, as a function of temperature, in the approximation of constant $\Delta H^\circ$ and $\Delta S^\circ$. The line has slope $-\Delta S^\circ$ and crosses zero at about $907\un{K}$.
:::

The same reasoning applies to changes of state, which at standard pressure take place precisely at the temperature at which $\Delta G^\circ=0$. For bromine, with the data at $298\un{K}$, vaporisation has $\Delta H^\circ=30.91\un{kJ/mol}$ and $\Delta S^\circ=245.5-152.2=93.3\un{J/(mol\,K)}$; the ratio gives $331\un{K}$, that is, $58\,^\circ\mathrm{C}$, less than one degree from the measured boiling temperature, $58.8\,^\circ\mathrm{C}$. The link between $\Delta G^\circ$ and the composition at equilibrium will be developed in the chapter [Chemical equilibrium](unit:chemistry-19).

## Common mistakes {#errori}

::: errore Heat and temperature
Temperature measures the state of thermal agitation of the particles; heat is energy transferred because of a difference in temperature. A litre of water and a small cup, both at $80\,^\circ\mathrm{C}$, have the same temperature, yet the litre, on cooling to room temperature, gives out much more heat. Confusing the two quantities leads us to think that the hotter body always contains more “heat”, which makes no sense.
:::

::: errore The sign in the calorimeter
In the calorimeter the temperature measured is that of the solution, which is part of the surroundings of the reaction. If the water warms up, the reaction has given out heat, and $q_\mathrm{rxn}$ is negative. Forgetting the minus sign in $q_\mathrm{rxn}=-C\,\Delta T$ turns an exothermic reaction into an endothermic one.
:::

::: errore The forgotten physical state
The enthalpies of formation of $\mathrm{H_2O(l)}$ and $\mathrm{H_2O(g)}$ differ by $44\un{kJ/mol}$. In a combustion that produces four moles of water, choosing the wrong table shifts the result by $176\un{kJ}$. Every thermochemical equation must be written with the physical state of each species, and the data must be taken for that state.
:::

::: errore The elements at zero enthalpy
The standard enthalpy of formation is zero only for the elements in their reference form. It is zero for $\mathrm{O_2(g)}$ and for graphite; it is different from zero for $\mathrm{O(g)}$, $\mathrm{O_3(g)}$, diamond and gaseous carbon. Gaseous atoms have large, positive enthalpies of formation, and it is precisely from them that the bond enthalpies are derived.
:::

::: errore Bomb and cup
The bomb calorimeter works at constant volume and measures $\Delta U$; the coffee-cup calorimeter works at constant pressure and measures $\Delta H$. For reactions in which the number of moles of gas changes, the two values differ by $\Delta n_\mathrm{gas}RT$, about $2.5\un{kJ}$ per mole of gas at room temperature. The correction is small, but in precision measurements it cannot be omitted.
:::

::: errore Exothermic means spontaneous
Many spontaneous reactions are exothermic, and many exothermic reactions are spontaneous; the two properties, however, do not coincide. Ammonium nitrate dissolves spontaneously while absorbing heat, and a mixture of hydrogen and oxygen stays unchanged indefinitely at room temperature, even though its reaction releases a lot of energy. The direction of a transformation depends on the sign of $\Delta G$; its rate, as we shall see in the chapter on kinetics, on an energy barrier that thermodynamic quantities do not describe.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- The system exchanges energy with the surroundings as heat $q$ and as work $w$; for both, what enters the system is positive.
- The heat that changes the temperature of a body is $q=mc\,\Delta T$; water has a specific heat of $4.18\un{J/(g\,K)}$, metals a much smaller one.
- The work of expansion against a constant pressure is $w=-P_\mathrm{ext}\Delta V$; for a reaction that produces gas, $w=-\Delta n_\mathrm{gas}RT$.
- First law: $\Delta U=q+w$. Internal energy and enthalpy $H=U+PV$ are state functions; at constant pressure $\Delta H=q_P$, and $\Delta H=\Delta U+\Delta n_\mathrm{gas}RT$.
- The coffee-cup calorimeter measures $\Delta H$, the bomb calorimeter measures $\Delta U$; both are based on the conservation of energy and on a known heat capacity.
- By Hess’s law enthalpies of reaction add up like the equations; with the standard enthalpies of formation the enthalpy of reaction is the sum $\sum\nu\Delta_\mathrm{f}H^\circ$ of the products minus that of the reactants.
- Average bond enthalpies give approximate estimates of the enthalpies of reaction in the gas phase.
- Spontaneity depends on $\Delta G=\Delta H-T\Delta S$: an endothermic process can be spontaneous if the increase in entropy is large enough.
:::

## Glossary {#glossario}

- **System**: portion of the universe being studied; it can be open, closed or isolated.
- **Surroundings**: everything that lies outside the system and exchanges energy with it.
- **Internal energy** ($U$): sum of the kinetic and potential energies of the particles of the system.
- **State function**: quantity whose value depends only on the state of the system; examples are $U$, $H$, $S$ and $G$.
- **Heat** ($q$): energy transferred because of a difference in temperature.
- **Work** ($w$): energy transferred by a force that displaces its point of application; in reactions it is often work of expansion, $-P_\mathrm{ext}\Delta V$.
- **Heat capacity** ($C$): heat needed to raise the temperature of a body by one kelvin.
- **Specific heat** ($c$): heat capacity per unit mass.
- **First law of thermodynamics**: $\Delta U=q+w$; the energy of an isolated system is conserved.
- **Enthalpy** ($H$): state function $U+PV$; its change is the heat exchanged at constant pressure.
- **Exothermic reaction**: reaction with $\Delta H<0$, which gives heat to the surroundings.
- **Endothermic reaction**: reaction with $\Delta H>0$, which absorbs heat from the surroundings.
- **Thermochemical equation**: balanced equation with physical states and the value of $\Delta H$.
- **Calorimeter**: instrument that measures heat through a change in temperature.
- **Bomb calorimeter**: constant-volume calorimeter for combustions, which measures $\Delta U$.
- **Hess’s law**: the enthalpy of a reaction that is the sum of other reactions is the sum of their enthalpies.
- **Standard state**: pure substance at $1\un{bar}$, or solute at $1\un{mol/kg}$ under ideal conditions, at the temperature stated.
- **Standard enthalpy of formation** ($\Delta_\mathrm{f}H^\circ$): enthalpy of the reaction that forms one mole of a compound from the elements in their reference forms, in the standard states.
- **Bond enthalpy** ($D$): enthalpy needed to break one mole of a bond in the gas phase.
- **Heating value**: energy released by the complete combustion of unit mass of a fuel.
- **Entropy** ($S$): state quantity linked to the number of microscopic configurations compatible with the state of the system.
- **Gibbs energy** ($G$): state function $H-TS$; at constant temperature and pressure a process is spontaneous if $\Delta G<0$.

## Exercises {#esercizi}

Useful data: specific heat of water $4.18\un{J/(g\,K)}$; $R=8.314\un{J\,mol^{-1}\,K^{-1}}$; $1\un{kcal}=4.184\un{kJ}$. The enthalpies of formation, entropies and heat capacities needed are found in the text; for $\mathrm{C_4H_{10}(g)}$ use $\Delta_\mathrm{f}H^\circ=-125.6\un{kJ/mol}$.

::: esercizio Water for tea [base]
How much heat is needed to warm $250\un{g}$ of water from $18.0$ to $95.0\,^\circ\mathrm{C}$?
>>> soluzione
$q=m\,c\,\Delta T=250\times4.18\times77.0\un{J}$, that is, about $80.5\un{kJ}$.
:::

::: esercizio A metal to be identified [base]
A metal sample of $120.0\un{g}$ absorbs $2.16\un{kJ}$ on warming from $20.0$ to $40.0\,^\circ\mathrm{C}$. Calculate its specific heat, estimate its molar mass with the law of Dulong and Petit and propose which metal it is.
>>> soluzione
$c=2160/(120.0\times20.0)$, that is, $0.900\un{J/(g\,K)}$. With $C_m\simeq25\un{J/(mol\,K)}$, $M\simeq25/0.900\simeq28\un{g/mol}$: the value is compatible with aluminium, $27.0\un{g/mol}$, whose specific heat is $0.897\un{J/(g\,K)}$.
:::

::: esercizio Signs of heat and work [base]
State the sign of $q$ and of $w$ for the system in the following cases: (a) a gas is compressed by a piston and meanwhile cools; (b) a candle burns in air; (c) an ice cube melts in a drink, taking the ice as the system.
>>> soluzione
(a) The work is done on the gas, $w>0$; the gas gives out heat, $q<0$. (b) The combustion gives heat to the surroundings, $q<0$; the gases produced, more numerous than the oxygen consumed and very hot, push the air, $w<0$. (c) The ice absorbs heat from the drink, $q>0$; on melting it contracts slightly and the atmosphere does a tiny amount of work on it, $w>0$, which is negligible.
:::

::: esercizio Using a thermochemical equation [base]
From the combustion of methane with $\Delta H=-890.3\un{kJ}$ per mole, calculate the heat released by $2.50\un{mol}$ of methane and by $1.00\un{g}$, and write $\Delta H$ for the inverse reaction.
>>> soluzione
$2.50\times(-890.3)\simeq-2226\un{kJ}$, that is, $2226\un{kJ}$ released. One gram corresponds to $1/16.04\un{mol}$ and releases $55.5\un{kJ}$. For the inverse reaction $\Delta H=+890.3\un{kJ}$.
:::

::: esercizio Work of expansion [base]
A gas expands from $2.00$ to $7.00\un{L}$ against a constant external pressure of $1.00\un{bar}$. Calculate the work in joules.
>>> soluzione
$w=-P_\mathrm{ext}\Delta V=-1.00\un{bar}\times5.00\un{L}$, that is, $-5.00\un{L\,bar}=-500\un{J}$.
:::

::: esercizio The first law [base]
A system gives $120\un{J}$ of heat to the surroundings while the surroundings do $50\un{J}$ of work on it. Calculate $\Delta U$.
>>> soluzione
$q=-120\un{J}$, $w=+50\un{J}$, so $\Delta U=-70\un{J}$.
:::

::: esercizio From liquid water to vapour [base]
Knowing that $\mathrm{H_2(g)}+\tfrac12\,\mathrm{O_2(g)}\to\mathrm{H_2O(l)}$ has $\Delta H^\circ=-285.8\un{kJ}$ and that $\mathrm{H_2O(l)}\to\mathrm{H_2O(g)}$ has $\Delta H^\circ=+44.0\un{kJ}$, calculate the standard enthalpy of formation of water vapour.
>>> soluzione
Adding the two equations we obtain $\mathrm{H_2(g)}+\tfrac12\,\mathrm{O_2(g)}\to\mathrm{H_2O(g)}$, with $\Delta H^\circ=-285.8+44.0=-241.8\un{kJ}$.
:::

::: esercizio Writing a formation reaction [base]
Write the equation to which the standard enthalpy of formation of liquid methanol, $-238.7\un{kJ/mol}$, refers.
>>> soluzione
$\mathrm{C(graphite)}+2\,\mathrm{H_2(g)}+\tfrac12\,\mathrm{O_2(g)}\to{}$ $\mathrm{CH_3OH(l)}$, $\Delta_\mathrm{f}H^\circ=-238.7\un{kJ/mol}$. The fractional coefficient of oxygen is necessary because a single mole of product forms.
:::

::: esercizio Copper in water [medio]
A $75.0\un{g}$ piece of copper at $100.0\,^\circ\mathrm{C}$ is immersed in $150.0\un{g}$ of water at $22.0\,^\circ\mathrm{C}$, in an insulated vessel of negligible heat capacity. Calculate the final temperature, with $c(\mathrm{Cu})=0.384\un{J/(g\,K)}$.
>>> soluzione
$75.0\times0.384\times(100.0-T)$ $=150.0\times4.18\times(T-22.0)$, that is, $28.8\,(100.0-T)=627\,(T-22.0)$, from which $T\simeq25.4\,^\circ\mathrm{C}$.
:::

::: esercizio The calorimeter constant [medio]
Into a calorimeter containing $50.0\un{g}$ of water at $20.0\,^\circ\mathrm{C}$ we pour $50.0\un{g}$ of water at $60.0\,^\circ\mathrm{C}$. The final temperature is $39.2\,^\circ\mathrm{C}$. Calculate the heat capacity of the calorimeter.
>>> soluzione
The hot water gives out $50.0\times4.18\times20.8\simeq4347\un{J}$; the cold water gains $50.0\times4.18\times19.2\simeq4013\un{J}$. The difference, $334\un{J}$, is absorbed by the calorimeter, which warms up by $19.2\un{K}$: $C_\mathrm{cal}\simeq334/19.2\simeq17.4\un{J/K}$.
:::

::: esercizio A hot pack [medio]
We dissolve $5.00\un{g}$ of calcium chloride, $\Delta_\mathrm{sol}H=-81.4\un{kJ/mol}$, in $100.0\un{g}$ of water at $20.0\,^\circ\mathrm{C}$. Estimate the final temperature, assuming a specific heat of $4.18\un{J/(g\,K)}$ for the solution and neglecting the losses.
>>> soluzione
The moles are $5.00/110.98\simeq0.0451\un{mol}$, and the heat released $0.0451\times81.4\simeq3.67\un{kJ}$. Over a mass of $105.0\un{g}$, $\Delta T\simeq3670/(105.0\times4.18)\simeq8.4\un{K}$: the final temperature is about $28.4\,^\circ\mathrm{C}$.
:::

::: esercizio Methanol, ΔH and ΔU [medio]
The combustion of liquid methanol, $\mathrm{CH_3OH(l)}+\tfrac32\,\mathrm{O_2(g)}\to{}$ $\mathrm{CO_2(g)}+2\,\mathrm{H_2O(l)}$, has $\Delta_\mathrm{c}H^\circ=-726.4\un{kJ/mol}$. Calculate $\Delta_\mathrm{c}U^\circ$ at $298\un{K}$.
>>> soluzione
$\Delta n_\mathrm{gas}=1-1.5=-0.5$. So $\Delta U=\Delta H-\Delta n_\mathrm{gas}RT$, that is, $-726.4+0.5\times2.479\simeq-725.2\un{kJ/mol}$.
:::

::: esercizio Hydrogenating acetylene [medio]
Calculate the standard enthalpy of the reaction $\mathrm{C_2H_2(g)}+2\,\mathrm{H_2(g)}\to\mathrm{C_2H_6(g)}$, knowing that $\Delta_\mathrm{f}H^\circ(\mathrm{C_2H_6})=-84.68\un{kJ/mol}$.
>>> soluzione
$\Delta_\mathrm{r}H^\circ=-84.68-226.7$, that is, about $-311.4\un{kJ}$. Acetylene, with a positive enthalpy of formation, is a compound rich in energy, and its hydrogenation is highly exothermic.
:::

::: esercizio The hand warmer [medio]
How much heat is released by $25.0\un{g}$ of iron that oxidise completely to $\mathrm{Fe_2O_3}$?
>>> soluzione
The reaction $4\,\mathrm{Fe}+3\,\mathrm{O_2}\to2\,\mathrm{Fe_2O_3}$ has $\Delta H=2\times(-824.2)=-1648.4\un{kJ}$ for $4\un{mol}$ of iron. The moles of iron are $25.0/55.845\simeq0.448\un{mol}$, and the heat released is $0.448\times1648.4/4\simeq184\un{kJ}$.
:::

::: esercizio Dissolving sodium hydroxide [medio]
When $4.00\un{g}$ of $\mathrm{NaOH}$ dissolve in $96.0\un{g}$ of water, in a coffee-cup calorimeter, the temperature rises by $10.6\un{K}$. Calculate the molar enthalpy of solution, neglecting the heat capacity of the calorimeter and taking $c=4.18\un{J/(g\,K)}$ for the solution.
>>> soluzione
$q_\mathrm{sol}=-100.0\times4.18\times10.6\un{J}\simeq-4.43\un{kJ}$. The moles are $4.00/40.00=0.100\un{mol}$, so $\Delta_\mathrm{sol}H\simeq-44.3\un{kJ/mol}$, in good agreement with the value derived from the tables, $-44.5\un{kJ/mol}$.
:::

::: esercizio Cooling down by sweating [medio]
How much water must evaporate from the skin, at $25\,^\circ\mathrm{C}$, to dissipate $600\un{kJ}$ of heat?
>>> soluzione
$600/44.0\simeq13.6\un{mol}$, that is, about $13.6\times18.02\simeq246\un{g}$ of water.
:::

::: esercizio The combustion of butane [medio]
Calculate the standard enthalpy of combustion of gaseous butane, $\mathrm{C_4H_{10}(g)}+\tfrac{13}{2}\,\mathrm{O_2(g)}\to{}$ $4\,\mathrm{CO_2(g)}+5\,\mathrm{H_2O(l)}$, per mole and per gram.
>>> soluzione
We add $4\times(-393.5)$ for carbon dioxide and $5\times(-285.8)$ for water, and subtract $-125.6$ for butane; the result is $\Delta_\mathrm{c}H^\circ=-2877.4\un{kJ/mol}$. With $M=58.12\un{g/mol}$ we obtain $49.5\un{kJ/g}$.
:::

::: esercizio The bomb and methanol [avanzato]
A bomb calorimeter warms up by $2.520\un{K}$ when $1.000\un{g}$ of benzoic acid, which releases $26.434\un{kJ/g}$, are burned in it. On burning $1.200\un{g}$ of methanol in the same calorimeter the temperature rises by $2.589\un{K}$. Calculate $\Delta_\mathrm{c}U$ and $\Delta_\mathrm{c}H$ of methanol per mole.
>>> soluzione
$C=26.434/2.520\simeq10.49\un{kJ/K}$. The methanol releases $10.49\times2.589\simeq27.16\un{kJ}$, that is, $22.63\un{kJ/g}$, and with $M=32.04\un{g/mol}$, $\Delta_\mathrm{c}U\simeq-725.2\un{kJ/mol}$. With $\Delta n_\mathrm{gas}=-0.5$, $\Delta_\mathrm{c}H\simeq-725.2-1.2\simeq-726.4\un{kJ/mol}$.
:::

::: esercizio A snack [avanzato]
A $30\un{g}$ bar contains $18\un{g}$ of carbohydrates, $4\un{g}$ of proteins and $6\un{g}$ of fats. Calculate the energy value to be declared on the label in kilojoules and in kilocalories with the European factors.
>>> soluzione
In kilojoules: $18\times17+4\times17+6\times37$, that is, $306+68+222=596\un{kJ}$. In kilocalories, with the factors $4$, $4$ and $9\un{kcal/g}$: $72+16+54=142\un{kcal}$, consistent with $596/4.184\simeq142$.
:::

::: esercizio The limit of bond enthalpies [avanzato]
With the average bond enthalpies $D(\mathrm{C{-}H})=415.9\un{kJ/mol}$ and $D(\mathrm{C{-}C})=330.8\un{kJ/mol}$, and with the enthalpies of formation of the gaseous atoms $\mathrm{C(g)}$, $716.7\un{kJ/mol}$, and $\mathrm{H(g)}$, $218.0\un{kJ/mol}$, estimate the standard enthalpy of formation of gaseous butane and compare it with the measured value.
>>> soluzione
Butane has three $\mathrm{C{-}C}$ bonds and ten $\mathrm{C{-}H}$ bonds, with an estimated enthalpy of atomisation of $3\times330.8+10\times415.9\simeq5151\un{kJ/mol}$. The atoms have enthalpy $4\times716.7+10\times218.0=5046.8\un{kJ/mol}$, and so $\Delta_\mathrm{f}H^\circ\simeq5046.8-5151\simeq-104\un{kJ/mol}$, against the measured $-125.6$. The error, about $21\un{kJ/mol}$, is larger than for propane, because the $\mathrm{C{-}H}$ bonds of the inner groups of the chain differ from those of methane.
:::

::: esercizio Baking powder in the oven [avanzato]
Sodium hydrogencarbonate decomposes according to $2\,\mathrm{NaHCO_3(s)}\to{}$ $\mathrm{Na_2CO_3(s)}+\mathrm{H_2O(g)}+\mathrm{CO_2(g)}$. With $\Delta_\mathrm{f}H^\circ$ of $-950.8$, $-1131$, $-241.8$ and $-393.5\un{kJ/mol}$ and standard entropies of $101.7$, $135.0$, $188.8$ and $213.7\un{J/(mol\,K)}$, in that order, estimate the temperature above which the reaction becomes spontaneous under standard conditions.
>>> soluzione
The products have enthalpy $-1131-241.8-393.5=-1766.3\un{kJ}$, the reactants $2\times(-950.8)=-1901.6\un{kJ}$, so $\Delta H^\circ=+135.3\un{kJ}$. The entropies of the products add up to $537.5\un{J/K}$, those of the reactants to $203.4\un{J/K}$, and $\Delta S^\circ=+334.1\un{J/K}$. The inversion temperature is $135{,}300/334.1\simeq405\un{K}$, about $132\,^\circ\mathrm{C}$: the reaction becomes favourable at the temperatures of a kitchen oven, and the gas produced makes the dough rise.
:::

::: esercizio The boiling temperature of methanol [avanzato]
With the enthalpies of formation of liquid methanol, $-238.7\un{kJ/mol}$, and gaseous methanol, $-200.7\un{kJ/mol}$, and with the standard entropies $126.8$ and $239.8\un{J/(mol\,K)}$, estimate the normal boiling temperature of methanol and compare it with the measured value of $64.7\,^\circ\mathrm{C}$.
>>> soluzione
$\Delta_\mathrm{vap}H^\circ=38.0\un{kJ/mol}$, $\Delta_\mathrm{vap}S^\circ=113.0\un{J/(mol\,K)}$; $T\simeq38{,}000/113.0\simeq336\un{K}$, about $63\,^\circ\mathrm{C}$. The estimate is good to within a couple of degrees, in spite of the assumption of constant $\Delta H$ and $\Delta S$.
:::

::: esercizio The enthalpy of vaporisation at 100 °C [avanzato]
The enthalpy of vaporisation of water is $44.0\un{kJ/mol}$ at $25\,^\circ\mathrm{C}$. With molar heat capacities of $75.3\un{J/(mol\,K)}$ for the liquid and $33.6\un{J/(mol\,K)}$ for the vapour, estimate its value at $100\,^\circ\mathrm{C}$ with Kirchhoff’s law and compare it with the measured value, $40.7\un{kJ/mol}$.
>>> soluzione
$\Delta C_P=33.6-75.3=-41.7\un{J/K}$. In $75\un{K}$ the enthalpy changes by $-41.7\times75\un{J}\simeq-3.1\un{kJ}$, and the estimate is $44.0-3.1\simeq40.9\un{kJ/mol}$, within $1\%$ of the measured value.
:::

::: esercizio The condensing boiler [avanzato]
What fraction of the energy of combustion of methane is lost if the water produced leaves the chimney as vapour instead of as liquid? Use the values $890.3$ and $802.3\un{kJ/mol}$.
>>> soluzione
The difference is $88.0\un{kJ/mol}$, that is, $88.0/890.3\simeq9.9\%$ of the total energy. This is the margin that a condensing boiler can recover, in practice only in part.
:::

::: esercizio A shower on methane [avanzato]
A shower uses $40.0\un{L}$ of water heated from $15$ to $40\,^\circ\mathrm{C}$. Assuming that all the energy of the combustion passes to the water and that the vapour produced leaves the chimney without condensing, calculate the mass of methane burned and that of carbon dioxide emitted.
>>> soluzione
The heat needed is $40{,}000\times4.18\times25\un{J}\simeq4180\un{kJ}$. With $802.3\un{kJ/mol}$ we need $5.21\un{mol}$ of methane, that is, about $83.6\un{g}$, which produce $5.21\un{mol}$ of $\mathrm{CO_2}$, about $229\un{g}$. With an ideal condensing boiler, which also recovers the heat of the vapour, about $75\un{g}$ of methane would be enough.
:::

::: esercizio The limit of the cold pack [avanzato]
For the dissolving of ammonium nitrate $\Delta H^\circ=+25.7\un{kJ/mol}$ and $\Delta S^\circ=+108.7\un{J/(mol\,K)}$. Assuming that these values are constant, below what temperature would the dissolving no longer be spontaneous under standard conditions? Why is the result only indicative?
>>> soluzione
$\Delta G^\circ=0$ for $T=25{,}700/108.7\simeq236\un{K}$, about $-37\,^\circ\mathrm{C}$. The result is indicative because $\Delta H$ and $\Delta S$ depend on temperature, because the standard conditions refer to an ideal solution of unit concentration and because at that temperature pure water would be ice.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 7-1–7-10 for thermochemistry and 13-1–13-4 for entropy and Gibbs energy. The numerical data come from the following sources.

1. Standard enthalpies of formation, standard molar entropies and molar heat capacities at $298.15\un{K}$: table D.2 in the appendix of the same textbook, which takes up the NBS collections of D. D. Wagman and co-workers, *Journal of Physical and Chemical Reference Data* 11 (1982), supplement 2.
2. NIST Chemistry WebBook, Standard Reference Database 69: enthalpy of combustion of liquid octane.
3. NIST, *Certificate of Analysis, Standard Reference Material 39j, Benzoic Acid (Calorimetric Standard)*: certified energy of combustion of benzoic acid.
4. Regulation (EU) No 1169/2011, Annex XIV: conversion factors for calculating the energy value of foods.
5. Enthalpies of fusion and vaporisation of water and specific heats of ice, water and vapour from current tables of the properties of water; normal boiling temperatures of bromine and methanol from the same collections.
6. P. J. Mohr, D. B. Newell, B. N. Taylor, E. Tiesinga, *CODATA Recommended Values of the Fundamental Physical Constants: 2022*: gas constant. CIAAW, standard atomic weights.
7. For the history, A. Lavoisier and P.-S. Laplace, *Mémoire sur la chaleur* (1783); P. L. Dulong and A. T. Petit (1819); G. H. Hess (1840); J. P. Joule, *On the Mechanical Equivalent of Heat*, Philosophical Transactions of the Royal Society 140 (1850) 61; R. Clausius (1865); M. Berthelot and the bomb calorimeter (1881); L. Boltzmann (1877); J. W. Gibbs (1876–1878).
