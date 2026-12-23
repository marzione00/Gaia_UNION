---
unit: biology-08
titolo: Energy, enzymes and catalysis
sottotitolo: Thermodynamics of living things, coupling, enzymes and the first mineral catalysts
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §8.2, 8.3; J. R. Morris et al., Biology: How Life Works, 2nd ed., §6.1–6.5
---

## Before you start {#apertura}

In every cell that produces the nucleotides of RNA, an enzyme called orotidine monophosphate decarboxylase detaches a molecule of carbon dioxide from a precursor of uracil. In water, at room temperature and without catalysts, the same reaction is so slow that half of the molecules would react in about seventy-eight million years. With the enzyme, each of its molecules transforms about forty precursor molecules per second. The ratio between the two rates is about a hundred million billion, $10^{17}$: in one second of work the enzyme does what water on its own would do in more than four billion years.

This number sums up one of the central problems of the origin of life. Life is chemistry, and the chemistry it needs is often possible in terms of energy while being extremely slow. Modern cells solve the problem with enzymes, catalysts made of proteins and sometimes of RNA, produced by genes that evolution has selected for billions of years. Before genes and proteins, what could speed up prebiotic reactions?

This chapter carefully distinguishes two questions that are often confused: whether a reaction can take place, which is a question of thermodynamics, and how fast it takes place, which is a question of kinetics. It shows how cells use the energy of one reaction to drive another, how enzymes speed up reactions without changing their energy balance, and which catalysts, among minerals and metal ions, could play their role on the early Earth.

::: obiettivi
- classify organisms by their sources of energy and carbon and describe metabolism;
- apply the first and second laws of thermodynamics to living systems;
- calculate the change in Gibbs energy of a reaction in non-standard conditions and its equilibrium constant;
- explain the coupling of an unfavourable reaction with the hydrolysis of ATP;
- describe how a catalyst lowers the activation energy and calculate the acceleration factor;
- use the Michaelis-Menten model and discuss the effect of temperature, pH and inhibitors;
- discuss the role of metals and minerals as the first catalysts.
:::

The chapter uses the Gibbs energy of the chapter [Thermochemistry and calorimetry](unit:chemistry-16), the chemical equilibrium of the chapter [Chemical equilibrium](unit:chemistry-19) and the Arrhenius law of the chapter [Temperature and activation](unit:chemistry-18). The slow prebiotic reactions discussed are those of the chapter [Miller-Urey and prebiotic synthesis](unit:biology-07).

## Metabolism and energy {#metabolismo}

The set of the chemical reactions of a cell is called **metabolism**. Some of the reactions break down complex molecules and obtain energy from them, **catabolism**; others build complex molecules by consuming energy, **anabolism**. The two parts are linked by a few molecules that carry energy, such as ATP, and electrons, such as NADH.

Organisms are classified by their source of energy and of carbon. **Phototrophs** obtain energy from light, **chemotrophs** from chemical reactions. **Autotrophs** build their molecules from carbon dioxide, **heterotrophs** use ready-made organic molecules. Plants are photoautotrophs, animals chemoheterotrophs. Among microorganisms all the combinations exist, and chemoautotrophs, which obtain energy from reactions between inorganic substances such as hydrogen and carbon dioxide, are the most quoted candidates for the first organisms, as we see in the chapter [Hydrothermal vents and early metabolism](unit:biology-09).

For an astrobiologist the classification has a practical meaning. On a world without light, such as the ocean under the ice of Europa, only chemotrophs could live, and the amount of life possible would be limited by the available sources of chemical energy. The question “how much energy is available?” becomes one of the first questions to ask of every habitable environment.

## The laws of thermodynamics in living things {#termodinamica}

The **first law** states that energy is conserved: it changes from one form to another, while its total amount does not change. A cell is unable to create energy, and it takes it from the environment, in the form of light or of energy-rich molecules, and transforms it into chemical, mechanical and electrical work, giving off heat.

The **second law** states that in every spontaneous transformation the total **entropy** of the universe increases. Entropy measures the number of microscopic ways in which a system can realise the same macroscopic state: a gas spread through a room has more entropy than the same gas enclosed in a corner. An organism is a highly ordered system, and its growth seems to contradict the second law. The contradiction disappears when the environment is considered: an organism is an open system, which decreases its own entropy by increasing even more that of the environment, to which it gives heat and simple molecules. Erwin Schrödinger, in 1944, described living things as systems that feed on order, an idea already met in the chapter [What life is](unit:biology-01).

::: esempio The heat of a person
An adult at rest consumes about $8400\un{kJ}$ a day of chemical energy from food. Divided by the $86{,}400$ seconds of a day, this is a power of about $97\un{W}$, that of an incandescent light bulb. Almost all that energy ends up as heat given to the environment, and with it the entropy that the organism produces while maintaining its own order.
:::

## Gibbs energy {#gibbs}

To know whether a reaction can take place spontaneously at constant temperature and pressure, chemists use the **Gibbs energy**, $G=H-TS$, which combines the enthalpy $H$ and the entropy $S$. A reaction is spontaneous if its Gibbs energy decreases:

$$\Delta G=\Delta H-T\,\Delta S<0.$$

A reaction with $\Delta G<0$ is called **exergonic** and can supply work; one with $\Delta G>0$ is called **endergonic** and requires work. At equilibrium $\Delta G=0$.

The change in Gibbs energy depends on the concentrations of the reactants and products. If $\Delta G^\circ$ is the value in standard conditions, with all the species at a concentration of $1\un{mol/L}$, in any conditions it is

::: legge Gibbs energy in non-standard conditions
$$\Delta G=\Delta G^\circ+RT\ln Q$$
where $Q$ is the reaction quotient, the ratio between the product of the concentrations of the products and that of the reactants, each raised to its coefficient. At equilibrium $Q=K$ and $\Delta G=0$, so $K=\mathrm e^{-\Delta G^\circ/(RT)}$.
:::

Biochemistry uses a different convention for the standard state, with pH 7 instead of a hydrogen ion concentration of $1\un{mol/L}$, and the corresponding value is denoted by $\Delta G^{\circ\prime}$. The hydrolysis of ATP to ADP and phosphate has $\Delta G^{\circ\prime}=-30.5\un{kJ/mol}$. In cells the concentrations are very far from the standard ones: with about $5\un{mmol/L}$ of ATP and of phosphate and $0.5\un{mmol/L}$ of ADP, at $37\,^\circ\mathrm C$, the actual change is

$$\begin{aligned}Q&=\frac{0.5\times10^{-3}\cdot5\times10^{-3}}{5\times10^{-3}}\\&=5\times10^{-4},\\\Delta G&=-30.5\un{kJ/mol}+RT\ln Q\\&\simeq-50\un{kJ/mol}.\end{aligned}$$

The cell keeps the ratio of ATP to ADP extremely far from equilibrium, and precisely this distance from equilibrium is the reserve of energy that it uses to work.

::: nota Life far from equilibrium
A system at equilibrium cannot supply work. A living cell keeps many reactions far from equilibrium: ratios of concentration between ATP and ADP, gradients of ions across membranes, electric potentials. When the cell dies, these disequilibria are dissipated. For an astrobiologist the presence of a lasting chemical disequilibrium in an environment, such as that between oxygen and methane in the Earth’s atmosphere, can be a clue of life, as we see in the chapter [Biosignatures and false positives](unit:biology-33).
:::

## Coupling reactions {#accoppiamento}

Many reactions useful to the cell are endergonic. The synthesis of the amino acid glutamine from glutamic acid and ammonium, for example, has $\Delta G^{\circ\prime}=+14.2\un{kJ/mol}$: at equilibrium, at $25\,^\circ\mathrm C$, the ratio of products to reactants would be about $\mathrm e^{-14{,}200/(RT)}\simeq3\times10^{-3}$, and glutamine would stay extremely rare. The cell produces it by **coupling** the reaction to the hydrolysis of ATP: the enzyme glutamine synthetase first transfers a phosphate group from ATP to glutamic acid, forming an activated intermediate, then replaces it with ammonium. The net result is the sum of the two reactions (figure 1):

$$\Delta G^{\circ\prime}_\mathrm{tot}=+14.2-30.5=-16.3\un{kJ/mol}.$$

The coupled reaction is exergonic, with an equilibrium constant of about $700$: almost all the glutamic acid can become glutamine.

::: figura accoppiamento
{"w":660,"h":320,"items":[{"t":"line","p":[70,130,620,130],"c":"muted","w":1.2},{"t":"text","p":[70,124],"s":"0","c":"muted","size":11,"a":"end"},{"t":"rect","p":[140,81.7,70,48.3],"c":"force3","r":3},{"t":"text","p":[175,73.7],"s":"+14.2 kJ/mol","c":"force3","size":12},{"t":"text","p":[175,300],"s":"glutamate + NH₄⁺ → glutamine","c":"ax","size":11},{"t":"rect","p":[310,130,70,103.7],"c":"force2","r":3},{"t":"text","p":[345,251.7],"s":"−30.5 kJ/mol","c":"force2","size":12},{"t":"text","p":[345,300],"s":"ATP → ADP + Pᵢ","c":"ax","size":11},{"t":"rect","p":[480,130,70,55.4],"c":"force","r":3},{"t":"text","p":[515,203.4],"s":"−16.3 kJ/mol","c":"force","size":12},{"t":"text","p":[515,300],"s":"coupled reaction","c":"ax","size":11},{"t":"text","p":[345,24],"s":"ΔG°′ a pH 7","c":"ax","size":13}]}
---
Energy coupling. The synthesis of glutamine, on its own, requires energy; the hydrolysis of ATP releases more. An enzyme that links the two reactions through a common intermediate makes the sum exergonic.
:::

Coupling goes beyond an algebraic sum done on paper, because it requires a chemical mechanism that really links the two reactions, usually a common intermediate, such as the transferred phosphate group. An enzyme that hydrolysed ATP and, separately, joined ammonium to glutamic acid would waste the energy as heat. This is one of the problems of prebiotic chemistry: to form bonds that are unfavourable in water, such as those between amino acids in peptides and between nucleotides in nucleic acids, “activated” molecules are needed, which carry the necessary energy with them and give it up in the reaction itself. The activated forms of nucleotides, with an imidazole group bonded to the phosphate, are those used in the experiments on the copying of RNA without enzymes, described in the chapter [The RNA world](unit:biology-10).

## Rate and activation energy {#velocita}

That a reaction is spontaneous says nothing about its rate. Glucose and oxygen react releasing about $2870\un{kJ}$ per mole, and yet the sugar in the sugar bowl lasts for years without burning. Between the reactants and the products there is a barrier, the **activation energy** $E_a$: to react, the molecules must pass through a high-energy intermediate configuration, the **transition state**, in which the old bonds are breaking and the new ones are forming (figure 2).

::: figura profilo
{"w":640,"h":310,"items":[{"t":"poly","pts":[[80,140],[84.8,140],[89.6,140],[94.4,140],[99.2,140],[104,140],[108.8,140],[113.6,140],[118.4,140],[123.2,140],[128,140],[132.8,140],[137.6,140],[142.4,140],[147.2,140],[152,140],[156.8,139.9],[161.6,139.9],[166.4,139.8],[171.2,139.7],[176,139.6],[180.8,139.3],[185.6,139.1],[190.4,138.7],[195.2,138.2],[200,137.5],[204.8,136.6],[209.6,135.5],[214.4,134.1],[219.2,132.3],[224,130.2],[228.8,127.6],[233.6,124.5],[238.4,120.9],[243.2,116.7],[248,112],[252.8,106.8],[257.6,101.1],[262.4,94.9],[267.2,88.4],[272,81.6],[276.8,74.8],[281.6,68.1],[286.4,61.7],[291.2,55.8],[296,50.7],[300.8,46.4],[305.6,43.3],[310.4,41.4],[315.2,40.9],[320,41.9],[324.8,44.4],[329.6,48.5],[334.4,53.9],[339.2,60.8],[344,68.9],[348.8,78],[353.6,88],[358.4,98.6],[363.2,109.6],[368,120.9],[372.8,132.1],[377.6,143.1],[382.4,153.7],[387.2,163.8],[392,173.2],[396.8,181.9],[401.6,189.8],[406.4,196.9],[411.2,203.3],[416,208.8],[420.8,213.7],[425.6,217.8],[430.4,221.4],[435.2,224.4],[440,227],[444.8,229.1],[449.6,230.9],[454.4,232.4],[459.2,233.7],[464,234.7],[468.8,235.6],[473.6,236.3],[478.4,236.9],[483.2,237.4],[488,237.8],[492.8,238.1],[497.6,238.4],[502.4,238.7],[507.2,238.9],[512,239.1],[516.8,239.2],[521.6,239.3],[526.4,239.4],[531.2,239.5],[536,239.6],[540.8,239.7],[545.6,239.7],[550.4,239.8],[555.2,239.8],[560,239.8]],"c":"force2","w":2.6},{"t":"poly","pts":[[80,140],[84.8,140],[89.6,140],[94.4,140],[99.2,140],[104,140],[108.8,140],[113.6,140],[118.4,140],[123.2,140],[128,140],[132.8,140],[137.6,140],[142.4,140],[147.2,140],[152,140],[156.8,140],[161.6,140],[166.4,140],[171.2,139.9],[176,139.9],[180.8,139.8],[185.6,139.7],[190.4,139.5],[195.2,139.4],[200,139.1],[204.8,138.8],[209.6,138.3],[214.4,137.8],[219.2,137.1],[224,136.3],[228.8,135.3],[233.6,134.1],[238.4,132.7],[243.2,131],[248,129.2],[252.8,127.2],[257.6,125],[262.4,122.6],[267.2,120.1],[272,117.6],[276.8,115.1],[281.6,112.6],[286.4,110.4],[291.2,108.4],[296,106.7],[300.8,105.6],[305.6,104.9],[310.4,104.9],[315.2,105.5],[320,106.9],[324.8,109],[329.6,111.9],[334.4,115.6],[339.2,119.9],[344,124.9],[348.8,130.5],[353.6,136.6],[358.4,143.1],[363.2,149.9],[368,156.8],[372.8,163.9],[377.6,170.8],[382.4,177.6],[387.2,184.1],[392,190.4],[396.8,196.2],[401.6,201.6],[406.4,206.5],[411.2,210.9],[416,214.9],[420.8,218.4],[425.6,221.5],[430.4,224.2],[435.2,226.6],[440,228.6],[444.8,230.3],[449.6,231.8],[454.4,233.1],[459.2,234.1],[464,235],[468.8,235.8],[473.6,236.5],[478.4,237],[483.2,237.5],[488,237.9],[492.8,238.2],[497.6,238.5],[502.4,238.7],[507.2,238.9],[512,239.1],[516.8,239.2],[521.6,239.3],[526.4,239.4],[531.2,239.5],[536,239.6],[540.8,239.7],[545.6,239.7],[550.4,239.8],[555.2,239.8],[560,239.8]],"c":"force","w":2.6,"dash":true},{"t":"line","p":[60,140,140,140],"c":"muted","w":1,"dash":true},{"t":"text","p":[60,132],"s":"reactants","c":"ax","size":11,"a":"start"},{"t":"line","p":[500,240,600,240],"c":"muted","w":1,"dash":true},{"t":"text","p":[600,232],"s":"products","c":"ax","size":11,"a":"end"},{"t":"arrow","p":[323.2,140,323.2,42.9],"c":"force2","w":1.6,"head":8},{"t":"text","p":[331.2,70.9],"s":"Eₐ without catalyst","c":"force2","size":11,"a":"start"},{"t":"arrow","p":[300.4,140,300.4,106.9],"c":"force","w":1.6,"head":8},{"t":"text","p":[296.4,160],"s":"Eₐ with","c":"force","size":11,"a":"end"},{"t":"text","p":[296.4,174],"s":"catalyst","c":"force","size":11,"a":"end"},{"t":"arrow","p":[540,140,540,240],"c":"ax","w":1.6,"head":8},{"t":"text","p":[548,196],"s":"ΔG","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,140,560,140],"c":"muted","w":0.6,"dash":true},{"t":"arrow","p":[80,280,580,280],"c":"ax","w":1.4,"head":8},{"t":"text","p":[580,298],"s":"reaction coordinate","c":"ax","size":11,"a":"end"},{"t":"arrow","p":[50,280,50,20],"c":"ax","w":1.4,"head":8},{"t":"text","p":[58,24],"s":"Gibbs energy","c":"ax","size":11,"a":"start"}]}
---
Energy profile of an exergonic reaction, with and without a catalyst. The catalyst offers a route with a lower transition state; the Gibbs energy of the reactants and products, and therefore $\Delta G$, stays the same.
:::

The Arrhenius law, already used in the chapter [Elements and molecules of life in space](unit:biology-04), links the rate constant to the activation energy, $k=A\,\mathrm e^{-E_a/(RT)}$. Two consequences are important. The rate grows quickly with temperature: with $E_a=50\un{kJ/mol}$, going from $25$ to $35\,^\circ\mathrm C$ almost doubles it. And a small reduction of the barrier produces an enormous acceleration: lowering the activation energy by $\Delta E_a$ multiplies the rate by

$$\frac{k_\mathrm{cat}}{k}=\mathrm e^{\Delta E_a/(RT)}.$$

At $25\,^\circ\mathrm C$ a reduction of $10\un{kJ/mol}$ speeds up the reaction by about $56$ times, one of $50\un{kJ/mol}$ by almost six hundred million times. The acceleration by $10^{17}$ of the decarboxylase described at the beginning of the chapter corresponds to a reduction of the barrier by about $98\un{kJ/mol}$ (figure 3).

::: figura accelerazione
{"w":720,"h":300,"items":[{"t":"axes","o":[90,270],"x":[600,"reduction of Eₐ (kJ/mol)"],"y":[240,"acceleration factor"],"sx":4.6,"sy":13,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[0,"10⁰"],[3,"10³"],[6,"10⁶"],[9,"10⁹"],[12,"10¹²"],[15,"10¹⁵"],[18,"10¹⁸"]]},{"t":"plot","o":[90,270],"sx":4.6,"sy":13,"pts":[[0,0],[2,0.3503848],[4,0.7007697],[6,1.0511545],[8,1.4015394],[10,1.7519242],[12,2.102309],[14,2.4526939],[16,2.8030787],[18,3.1534636],[20,3.5038484],[22,3.8542332],[24,4.2046181],[26,4.5550029],[28,4.9053878],[30,5.2557726],[32,5.6061575],[34,5.9565423],[36,6.3069271],[38,6.657312],[40,7.0076968],[42,7.3580817],[44,7.7084665],[46,8.0588513],[48,8.4092362],[50,8.759621],[52,9.1100059],[54,9.4603907],[56,9.8107755],[58,10.1611604],[60,10.5115452],[62,10.8619301],[64,11.2123149],[66,11.5626997],[68,11.9130846],[70,12.2634694],[72,12.6138543],[74,12.9642391],[76,13.3146239],[78,13.6650088],[80,14.0153936],[82,14.3657785],[84,14.7161633],[86,15.0665481],[88,15.416933],[90,15.7673178],[92,16.1177027],[94,16.4680875],[96,16.8184724],[98,17.1688572],[100,17.519242],[102,17.8696269],[104,18.2200117]],"c":"force2","w":2.4},{"t":"circle","p":[136,247.2,5],"c":"force"},{"t":"text","p":[128,239.2],"s":"56","c":"force","size":11,"a":"end"},{"t":"circle","p":[320,156.1,5],"c":"force"},{"t":"text","p":[312,148.1],"s":"5.7 · 10⁸","c":"force","size":11,"a":"end"},{"t":"circle","p":[540.8,46.8,5],"c":"force"},{"t":"text","p":[532.8,38.8],"s":"1.4 · 10¹⁷","c":"force","size":11,"a":"end"}]}
---
Acceleration factor $\mathrm e^{\Delta E_a/(RT)}$ as a function of the reduction in activation energy, at $25\,^\circ\mathrm C$, with the vertical axis on a logarithmic scale. Every $5.7\un{kJ/mol}$ less multiplies the rate by ten.
:::

## Catalysts {#catalizzatori}

A **catalyst** is a substance that speeds up a reaction without being consumed. It does so by offering a different path, with a lower transition state: it binds the reactants in a favourable position, stabilises the charges that form during the reaction, gives up and takes back protons or electrons. At the end of the reaction the catalyst returns to what it was and can begin again.

A catalyst changes the rate and leaves the point of arrival where it was. Since it lowers the barrier in the same way in both directions, it speeds up the forward and the reverse reaction equally, and leaves the equilibrium constant unchanged. A catalyst cannot make an endergonic reaction spontaneous; it can only make the reaction reach faster the equilibrium that it would reach anyway. To shift the equilibrium energy is needed, supplied for example by coupling.

Catalysts are divided into **homogeneous** ones, dissolved in the same phase as the reactants, such as metal ions in solution and enzymes, and **heterogeneous** ones, in a different phase, such as the surfaces of metals and minerals on which the molecules of a gas or of a solution are adsorbed and react. The catalytic converter of cars and the iron used in the industrial synthesis of ammonia are heterogeneous catalysts; on the early Earth, the surfaces of minerals may have had a similar role.

## Enzymes {#enzimi}

**Enzymes** are the catalysts of life. Almost all are proteins; some, the **ribozymes**, are molecules of RNA, among them the catalytic heart of the ribosome. An enzyme is much larger than the molecules on which it acts, the **substrates**, and binds them in a small pocket of its surface, the **active site**, where the side chains of some amino acids and sometimes a metal ion or a small molecule, the **cofactor**, take part in the reaction (figure 4).

::: figura enzima
{"w":730,"h":245,"items":[{"t":"poly","pts":[[114,161.6],[119.2,158.1],[123.9,153.9],[128.1,149.2],[131.6,144],[134.3,138.4],[136.4,132.4],[137.6,126.3],[138,120],[137.6,113.7],[136.4,107.6],[134.3,101.6],[131.6,96],[128.1,90.8],[123.9,86.1],[119.2,81.9],[114,78.4],[108.4,75.7],[102.4,73.6],[96.3,72.4],[90,72],[83.7,72.4],[77.6,73.6],[71.6,75.7],[66,78.4],[60.8,81.9],[56.1,86.1],[51.9,90.8],[48.4,96],[45.7,101.6],[43.6,107.6],[42.4,113.7],[42,120],[42.4,126.3],[43.6,132.4],[45.7,138.4],[48.4,144],[51.9,149.2],[56.1,153.9],[60.8,158.1],[66,161.6],[106,92],[106,148]],"c":"force2","w":2.2,"close":true},{"t":"poly","pts":[[160,106],[178,120],[160,134]],"c":"force3","w":2,"close":true},{"t":"text","p":[100,190],"s":"enzyme + substrate","c":"ax","size":11},{"t":"arrow","p":[185,120,225,120],"c":"ax","w":1.6,"head":8},{"t":"poly","pts":[[314,161.6],[319.2,158.1],[323.9,153.9],[328.1,149.2],[331.6,144],[334.3,138.4],[336.4,132.4],[337.6,126.3],[338,120],[337.6,113.7],[336.4,107.6],[334.3,101.6],[331.6,96],[328.1,90.8],[323.9,86.1],[319.2,81.9],[314,78.4],[308.4,75.7],[302.4,73.6],[296.3,72.4],[290,72],[283.7,72.4],[277.6,73.6],[271.6,75.7],[266,78.4],[260.8,81.9],[256.1,86.1],[251.9,90.8],[248.4,96],[245.7,101.6],[243.6,107.6],[242.4,113.7],[242,120],[242.4,126.3],[243.6,132.4],[245.7,138.4],[248.4,144],[251.9,149.2],[256.1,153.9],[260.8,158.1],[266,161.6],[306,92],[306,148]],"c":"force2","w":2.2,"close":true},{"t":"poly","pts":[[306,106],[324,120],[306,134]],"c":"force3","w":2,"close":true},{"t":"text","p":[290,190],"s":"ES complex","c":"ax","size":11},{"t":"arrow","p":[355,120,395,120],"c":"ax","w":1.6,"head":8},{"t":"poly","pts":[[484,161.6],[489.2,158.1],[493.9,153.9],[498.1,149.2],[501.6,144],[504.3,138.4],[506.4,132.4],[507.6,126.3],[508,120],[507.6,113.7],[506.4,107.6],[504.3,101.6],[501.6,96],[498.1,90.8],[493.9,86.1],[489.2,81.9],[484,78.4],[478.4,75.7],[472.4,73.6],[466.3,72.4],[460,72],[453.7,72.4],[447.6,73.6],[441.6,75.7],[436,78.4],[430.8,81.9],[426.1,86.1],[421.9,90.8],[418.4,96],[415.7,101.6],[413.6,107.6],[412.4,113.7],[412,120],[412.4,126.3],[413.6,132.4],[415.7,138.4],[418.4,144],[421.9,149.2],[426.1,153.9],[430.8,158.1],[436,161.6],[476,92],[476,148]],"c":"force","w":2.2,"close":true},{"t":"poly","pts":[[476,106],[494,114],[476,134]],"c":"force","w":2,"close":true},{"t":"text","p":[460,190],"s":"transition state","c":"force","size":11},{"t":"arrow","p":[525,120,565,120],"c":"ax","w":1.6,"head":8},{"t":"poly","pts":[[654,161.6],[659.2,158.1],[663.9,153.9],[668.1,149.2],[671.6,144],[674.3,138.4],[676.4,132.4],[677.6,126.3],[678,120],[677.6,113.7],[676.4,107.6],[674.3,101.6],[671.6,96],[668.1,90.8],[663.9,86.1],[659.2,81.9],[654,78.4],[648.4,75.7],[642.4,73.6],[636.3,72.4],[630,72],[623.7,72.4],[617.6,73.6],[611.6,75.7],[606,78.4],[600.8,81.9],[596.1,86.1],[591.9,90.8],[588.4,96],[585.7,101.6],[583.6,107.6],[582.4,113.7],[582,120],[582.4,126.3],[583.6,132.4],[585.7,138.4],[588.4,144],[591.9,149.2],[596.1,153.9],[600.8,158.1],[606,161.6],[646,92],[646,148]],"c":"force2","w":2.2,"close":true},{"t":"circle","p":[690,108,8],"c":"force4"},{"t":"circle","p":[690,134,8],"c":"force4"},{"t":"text","p":[650,190],"s":"enzyme + products","c":"ax","size":11},{"t":"arrow","p":[630,210,90,210],"c":"muted","w":1.4,"head":8},{"t":"text","p":[360,228],"s":"the enzyme becomes free again and starts over","c":"muted","size":11},{"t":"text","p":[290,48],"s":"active site","c":"force2","size":11},{"t":"line","p":[290,54,300,96],"c":"muted","w":0.8}]}
---
Cycle of an enzyme. The substrate binds to the active site, the enzyme-substrate complex turns into the transition state and then into the complex with the product, the product detaches and the enzyme is ready for a new cycle.
:::

Enzymes have three remarkable properties. They are **efficient**: they speed up reactions by factors that go from millions to a hundred million billion, and the fastest, such as catalase, which decomposes hydrogen peroxide, or carbonic anhydrase, which turns carbon dioxide into bicarbonate, carry out from a million to tens of millions of reactions per second. They are **specific**: they recognise the shape and the charges of their substrate, including its chirality, and distinguish between almost identical molecules. They are **adjustable**: their activity changes with the concentration of other molecules that bind at other points of the protein, and the cell can switch them on and off as needed.

The active site is not a rigid lock into which the substrate enters like a key, the image proposed by Emil Fischer in 1894. Many enzymes change shape when they bind the substrate, wrapping around it in an **induced fit**, and they bind the transition state more strongly than the substrate itself: it is precisely this preference for the transition state, emphasised by Linus Pauling in 1946, that lowers the barrier.

## The kinetics of Michaelis and Menten {#michaelis}

In 1913 the Canadian biochemist Maud Menten and the German chemist Leonor Michaelis, in Berlin, measured the rate at which the enzyme invertase splits sucrose, at different concentrations of the substrate. At low concentrations the rate grew almost in proportion to the concentration; at high concentrations it grew less and less, until it reached a maximum value. They explained the behaviour with a simple model: the enzyme E binds the substrate S forming a complex ES, which can come apart again or turn into the product P releasing the enzyme,

$$\mathrm{E+S}\rightleftharpoons\mathrm{ES}\longrightarrow\mathrm{E+P}.$$

When all the enzymes are occupied, adding more substrate becomes useless, because the enzyme is **saturated**, and the rate reaches the maximum value $V_\mathrm{max}$. Assuming that the concentration of the complex stays constant during the measurement, we obtain the relation

::: legge Michaelis-Menten equation
$$v=\frac{V_\mathrm{max}\,[\mathrm S]}{K_m+[\mathrm S]}$$
where $v$ is the initial rate, $[\mathrm S]$ the concentration of the substrate, $V_\mathrm{max}$ the maximum rate and $K_m$ the **Michaelis constant**. For $[\mathrm S]=K_m$ the rate is $V_\mathrm{max}/2$.
:::

The Michaelis constant has the dimensions of a concentration and is the substrate concentration at which the enzyme works at half of its maximum rate: a small value indicates an enzyme that is saturated already at low concentrations. The maximum rate is proportional to the amount of enzyme, $V_\mathrm{max}=k_\mathrm{cat}[\mathrm E]_\mathrm{tot}$, where $k_\mathrm{cat}$, the **turnover number**, is the number of substrate molecules that each enzyme molecule transforms in a second when it is saturated.

The interactive model of this unit draws the Michaelis-Menten curve for substrate concentrations from $0$ to $10\un{mmol/L}$, with the maximum rate adjustable from $5$ to $30\un{\mu mol/min}$ and the Michaelis constant from $0.5$ to $5\un{mmol/L}$ (figure 5).

::: figura michaelis
{"w":720,"h":290,"items":[{"t":"axes","o":[80,260],"x":[610,"[S] (mmol/L)"],"y":[225,"v (μmol/min)"],"sx":48,"sy":20,"xt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]]},{"t":"plot","o":[80,260],"sx":48,"sy":20,"pts":[[0,0],[0.1,0.4761905],[0.2,0.9090909],[0.3,1.3043478],[0.4,1.6666667],[0.5,2],[0.6,2.3076923],[0.7,2.5925926],[0.8,2.8571429],[0.9,3.1034483],[1,3.3333333],[1.1,3.5483871],[1.2,3.75],[1.3,3.9393939],[1.4,4.1176471],[1.5,4.2857143],[1.6,4.4444444],[1.7,4.5945946],[1.8,4.7368421],[1.9,4.8717949],[2,5],[2.1,5.1219512],[2.2,5.2380952],[2.3,5.3488372],[2.4,5.4545455],[2.5,5.5555556],[2.6,5.6521739],[2.7,5.7446809],[2.8,5.8333333],[2.9,5.9183673],[3,6],[3.1,6.0784314],[3.2,6.1538462],[3.3,6.2264151],[3.4,6.2962963],[3.5,6.3636364],[3.6,6.4285714],[3.7,6.4912281],[3.8,6.5517241],[3.9,6.6101695],[4,6.6666667],[4.1,6.7213115],[4.2,6.7741935],[4.3,6.8253968],[4.4,6.875],[4.5,6.9230769],[4.6,6.969697],[4.7,7.0149254],[4.8,7.0588235],[4.9,7.1014493],[5,7.1428571],[5.1,7.1830986],[5.2,7.2222222],[5.3,7.260274],[5.4,7.2972973],[5.5,7.3333333],[5.6,7.3684211],[5.7,7.4025974],[5.8,7.4358974],[5.9,7.4683544],[6,7.5],[6.1,7.5308642],[6.2,7.5609756],[6.3,7.5903614],[6.4,7.6190476],[6.5,7.6470588],[6.6,7.6744186],[6.7,7.7011494],[6.8,7.7272727],[6.9,7.752809],[7,7.7777778],[7.1,7.8021978],[7.2,7.826087],[7.3,7.8494624],[7.4,7.8723404],[7.5,7.8947368],[7.6,7.9166667],[7.7,7.9381443],[7.8,7.9591837],[7.9,7.979798],[8,8],[8.1,8.019802],[8.2,8.0392157],[8.3,8.0582524],[8.4,8.0769231],[8.5,8.0952381],[8.6,8.1132075],[8.7,8.1308411],[8.8,8.1481481],[8.9,8.1651376],[9,8.1818182],[9.1,8.1981982],[9.2,8.2142857],[9.3,8.2300885],[9.4,8.245614],[9.5,8.2608696],[9.6,8.2758621],[9.7,8.2905983],[9.8,8.3050847],[9.9,8.3193277],[10,8.3333333]],"c":"force2","w":2.6},{"t":"line","p":[80,60,560,60],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[566,64],"s":"Vmax","c":"muted","size":11,"a":"start"},{"t":"line","p":[80,160,176,160],"c":"force","w":1.2,"dash":true},{"t":"line","p":[176,260,176,160],"c":"force","w":1.2,"dash":true},{"t":"circle","p":[176,160,5],"c":"force"},{"t":"text","p":[184,176],"s":"Km: v = Vmax/2","c":"force","size":11,"a":"start"}]}
---
Michaelis-Menten curve with $V_\mathrm{max}=10\un{\mu mol/min}$ and $K_m=2\un{mmol/L}$. The rate grows almost linearly at low concentrations and tends to $V_\mathrm{max}$ at high concentrations; for $[\mathrm S]=K_m$ it is half of the maximum.
:::

::: esempio An enzyme half full and almost full
With $V_\mathrm{max}=10\un{\mu mol/min}$ and $K_m=2\un{mmol/L}$: for $[\mathrm S]=2\un{mmol/L}$ the rate is $10\cdot2/4=5\un{\mu mol/min}$; for $[\mathrm S]=10\un{mmol/L}$ it is $10\cdot10/12\simeq8.3\un{\mu mol/min}$. To reach $90\%$ of $V_\mathrm{max}$ we need $[\mathrm S]=9K_m=18\un{mmol/L}$: the approach to saturation is slow.
:::

For concentrations much smaller than $K_m$ the equation becomes $v\simeq(V_\mathrm{max}/K_m)[\mathrm S]$, and the reaction behaves like a first-order reaction in the substrate. The ratio $k_\mathrm{cat}/K_m$, the **catalytic efficiency**, measures how rapidly the enzyme transforms the substrate when it is scarce. For some enzymes, such as triose phosphate isomerase, it reaches $10^8$–$10^9\un{L/(mol\,s)}$, the limit imposed by the rate at which the substrate arrives at the active site by diffusion: enzymes of this type are “perfect”, in the sense that almost every encounter with the substrate produces a reaction.

## Temperature, pH and inhibitors {#fattori}

The activity of an enzyme depends on the conditions. As temperature rises the rate increases, as the Arrhenius law predicts, until thermal agitation begins to break the weak bonds that keep the protein folded: the enzyme is **denatured** and loses its activity. The optimum temperature of human enzymes is close to $37\,^\circ\mathrm C$; that of the enzymes of the microorganisms of hot springs exceeds $80$ or $100\,^\circ\mathrm C$, as we see in the chapter [Extremophiles](unit:biology-18). In the same way the activity depends on the pH, which changes the charge of the side chains of the active site: the pepsin of the stomach works best at a pH close to $2$, the trypsin of the intestine at a pH close to $8$.

Molecules that reduce the activity of an enzyme are called **inhibitors** (figure 6). A **competitive inhibitor** resembles the substrate and occupies the active site: the maximum rate stays the same, because at high concentrations the substrate wins the competition, while more substrate is needed to reach it, and the apparent Michaelis constant increases. A **non-competitive inhibitor** binds elsewhere and reduces the fraction of active enzymes; the maximum rate decreases, while the Michaelis constant stays the same. Many medicines, antibiotics and poisons are enzyme inhibitors.

::: figura inibitori
{"w":720,"h":290,"items":[{"t":"axes","o":[80,260],"x":[610,"[S] (mmol/L)"],"y":[225,"v (μmol/min)"],"sx":48,"sy":20,"xt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]],"yt":[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"]]},{"t":"plot","o":[80,260],"sx":48,"sy":20,"pts":[[0,0],[0.1,0.4761905],[0.2,0.9090909],[0.3,1.3043478],[0.4,1.6666667],[0.5,2],[0.6,2.3076923],[0.7,2.5925926],[0.8,2.8571429],[0.9,3.1034483],[1,3.3333333],[1.1,3.5483871],[1.2,3.75],[1.3,3.9393939],[1.4,4.1176471],[1.5,4.2857143],[1.6,4.4444444],[1.7,4.5945946],[1.8,4.7368421],[1.9,4.8717949],[2,5],[2.1,5.1219512],[2.2,5.2380952],[2.3,5.3488372],[2.4,5.4545455],[2.5,5.5555556],[2.6,5.6521739],[2.7,5.7446809],[2.8,5.8333333],[2.9,5.9183673],[3,6],[3.1,6.0784314],[3.2,6.1538462],[3.3,6.2264151],[3.4,6.2962963],[3.5,6.3636364],[3.6,6.4285714],[3.7,6.4912281],[3.8,6.5517241],[3.9,6.6101695],[4,6.6666667],[4.1,6.7213115],[4.2,6.7741935],[4.3,6.8253968],[4.4,6.875],[4.5,6.9230769],[4.6,6.969697],[4.7,7.0149254],[4.8,7.0588235],[4.9,7.1014493],[5,7.1428571],[5.1,7.1830986],[5.2,7.2222222],[5.3,7.260274],[5.4,7.2972973],[5.5,7.3333333],[5.6,7.3684211],[5.7,7.4025974],[5.8,7.4358974],[5.9,7.4683544],[6,7.5],[6.1,7.5308642],[6.2,7.5609756],[6.3,7.5903614],[6.4,7.6190476],[6.5,7.6470588],[6.6,7.6744186],[6.7,7.7011494],[6.8,7.7272727],[6.9,7.752809],[7,7.7777778],[7.1,7.8021978],[7.2,7.826087],[7.3,7.8494624],[7.4,7.8723404],[7.5,7.8947368],[7.6,7.9166667],[7.7,7.9381443],[7.8,7.9591837],[7.9,7.979798],[8,8],[8.1,8.019802],[8.2,8.0392157],[8.3,8.0582524],[8.4,8.0769231],[8.5,8.0952381],[8.6,8.1132075],[8.7,8.1308411],[8.8,8.1481481],[8.9,8.1651376],[9,8.1818182],[9.1,8.1981982],[9.2,8.2142857],[9.3,8.2300885],[9.4,8.245614],[9.5,8.2608696],[9.6,8.2758621],[9.7,8.2905983],[9.8,8.3050847],[9.9,8.3193277],[10,8.3333333]],"c":"force2","w":2.4},{"t":"text","p":[566,97.3],"s":"without inhibitor","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,260],"sx":48,"sy":20,"pts":[[0,0],[0.1,0.1639344],[0.2,0.3225806],[0.3,0.4761905],[0.4,0.625],[0.5,0.7692308],[0.6,0.9090909],[0.7,1.0447761],[0.8,1.1764706],[0.9,1.3043478],[1,1.4285714],[1.1,1.5492958],[1.2,1.6666667],[1.3,1.7808219],[1.4,1.8918919],[1.5,2],[1.6,2.1052632],[1.7,2.2077922],[1.8,2.3076923],[1.9,2.4050633],[2,2.5],[2.1,2.5925926],[2.2,2.6829268],[2.3,2.7710843],[2.4,2.8571429],[2.5,2.9411765],[2.6,3.0232558],[2.7,3.1034483],[2.8,3.1818182],[2.9,3.258427],[3,3.3333333],[3.1,3.4065934],[3.2,3.4782609],[3.3,3.5483871],[3.4,3.6170213],[3.5,3.6842105],[3.6,3.75],[3.7,3.814433],[3.8,3.877551],[3.9,3.9393939],[4,4],[4.1,4.0594059],[4.2,4.1176471],[4.3,4.1747573],[4.4,4.2307692],[4.5,4.2857143],[4.6,4.3396226],[4.7,4.3925234],[4.8,4.4444444],[4.9,4.4954128],[5,4.5454545],[5.1,4.5945946],[5.2,4.6428571],[5.3,4.6902655],[5.4,4.7368421],[5.5,4.7826087],[5.6,4.8275862],[5.7,4.8717949],[5.8,4.9152542],[5.9,4.9579832],[6,5],[6.1,5.0413223],[6.2,5.0819672],[6.3,5.1219512],[6.4,5.1612903],[6.5,5.2],[6.6,5.2380952],[6.7,5.2755906],[6.8,5.3125],[6.9,5.3488372],[7,5.3846154],[7.1,5.4198473],[7.2,5.4545455],[7.3,5.4887218],[7.4,5.5223881],[7.5,5.5555556],[7.6,5.5882353],[7.7,5.620438],[7.8,5.6521739],[7.9,5.6834532],[8,5.7142857],[8.1,5.7446809],[8.2,5.7746479],[8.3,5.8041958],[8.4,5.8333333],[8.5,5.862069],[8.6,5.890411],[8.7,5.9183673],[8.8,5.9459459],[8.9,5.9731544],[9,6],[9.1,6.0264901],[9.2,6.0526316],[9.3,6.0784314],[9.4,6.1038961],[9.5,6.1290323],[9.6,6.1538462],[9.7,6.1783439],[9.8,6.2025316],[9.9,6.2264151],[10,6.25]],"c":"force3","w":2.4},{"t":"text","p":[566,139],"s":"competitive","c":"force3","size":11,"a":"start"},{"t":"plot","o":[80,260],"sx":48,"sy":20,"pts":[[0,0],[0.1,0.2380952],[0.2,0.4545455],[0.3,0.6521739],[0.4,0.8333333],[0.5,1],[0.6,1.1538462],[0.7,1.2962963],[0.8,1.4285714],[0.9,1.5517241],[1,1.6666667],[1.1,1.7741935],[1.2,1.875],[1.3,1.969697],[1.4,2.0588235],[1.5,2.1428571],[1.6,2.2222222],[1.7,2.2972973],[1.8,2.3684211],[1.9,2.4358974],[2,2.5],[2.1,2.5609756],[2.2,2.6190476],[2.3,2.6744186],[2.4,2.7272727],[2.5,2.7777778],[2.6,2.826087],[2.7,2.8723404],[2.8,2.9166667],[2.9,2.9591837],[3,3],[3.1,3.0392157],[3.2,3.0769231],[3.3,3.1132075],[3.4,3.1481481],[3.5,3.1818182],[3.6,3.2142857],[3.7,3.245614],[3.8,3.2758621],[3.9,3.3050847],[4,3.3333333],[4.1,3.3606557],[4.2,3.3870968],[4.3,3.4126984],[4.4,3.4375],[4.5,3.4615385],[4.6,3.4848485],[4.7,3.5074627],[4.8,3.5294118],[4.9,3.5507246],[5,3.5714286],[5.1,3.5915493],[5.2,3.6111111],[5.3,3.630137],[5.4,3.6486486],[5.5,3.6666667],[5.6,3.6842105],[5.7,3.7012987],[5.8,3.7179487],[5.9,3.7341772],[6,3.75],[6.1,3.7654321],[6.2,3.7804878],[6.3,3.7951807],[6.4,3.8095238],[6.5,3.8235294],[6.6,3.8372093],[6.7,3.8505747],[6.8,3.8636364],[6.9,3.8764045],[7,3.8888889],[7.1,3.9010989],[7.2,3.9130435],[7.3,3.9247312],[7.4,3.9361702],[7.5,3.9473684],[7.6,3.9583333],[7.7,3.9690722],[7.8,3.9795918],[7.9,3.989899],[8,4],[8.1,4.009901],[8.2,4.0196078],[8.3,4.0291262],[8.4,4.0384615],[8.5,4.047619],[8.6,4.0566038],[8.7,4.0654206],[8.8,4.0740741],[8.9,4.0825688],[9,4.0909091],[9.1,4.0990991],[9.2,4.1071429],[9.3,4.1150442],[9.4,4.122807],[9.5,4.1304348],[9.6,4.137931],[9.7,4.1452991],[9.8,4.1525424],[9.9,4.1596639],[10,4.1666667]],"c":"force","w":2.4},{"t":"text","p":[566,180.7],"s":"non-competitive","c":"force","size":11,"a":"start"}]}
---
Effect of inhibitors on the Michaelis-Menten curve. A competitive inhibitor, here with a threefold apparent Michaelis constant, shifts the curve to the right without changing the maximum rate; a non-competitive inhibitor, here with the maximum rate halved, lowers the curve.
:::

## The first catalysts {#primi}

Enzymes are produced by genes, and genes are copied by enzymes: which came first? Before the proteins encoded by genes, the reactions of prebiotic chemistry had to be sped up by simpler catalysts. Four candidates are the most discussed.

**Metal ions**. Almost half of the known enzymes contain a metal ion, or need one, and often the metal is precisely the part that does the chemical work: magnesium in the reactions of phosphates and nucleic acids, zinc in carbonic anhydrase, iron and nickel in the enzymes that transfer electrons and that use hydrogen, molybdenum in the enzymes that fix nitrogen. Many of these ions, on their own in solution, already catalyse the same reactions, though much more slowly. The central role of metals in the most ancient enzymes suggests that biological catalysis began with metals, and that proteins later wrapped and perfected them.

**Mineral surfaces**. The iron and nickel sulfides of hydrothermal vents resemble the iron-sulfur groups found at the heart of many ancient enzymes, such as ferredoxins. In 2020 a group in Düsseldorf showed that natural alloys of nickel and iron and some iron oxides and sulfides, in the presence of hydrogen and carbon dioxide at $100\,^\circ\mathrm C$, produce formate, acetate and pyruvate, the same molecules as the metabolic pathway with which some microorganisms fix carbon. Clays such as montmorillonite, as we have seen, favour the formation of RNA chains.

**Cofactors**. Many enzymes work with small organic molecules, the cofactors, such as NAD, FAD and coenzyme A, which carry electrons or chemical groups. In 1976 Harold White observed that many of these cofactors contain a nucleotide, often without the nucleotide having a chemical role in the reaction. He proposed that they were molecular fossils of an age in which catalysts were made of RNA, and nucleotides served to attach them to RNA molecules.

**Ribozymes**. The discovery, in the 1980s, that molecules of RNA can catalyse reactions, and that the ribosome itself is a ribozyme, suggested that in the first forms of life RNA played together the role of genes and that of enzymes. This is the hypothesis of the RNA world, the subject of the chapter [The RNA world](unit:biology-10).

## An experiment: the catalase of the potato {#esperienza}

Catalase is an enzyme present in almost all organisms that breathe oxygen; it decomposes hydrogen peroxide, a toxic by-product of metabolism, into water and oxygen. It is found in abundance in raw potato.

::: metodo Bubbles of oxygen
**Materials.** A raw potato, $3\%$ hydrogen peroxide from the pharmacy, four narrow transparent glasses, a ruler, a grater, a teaspoon, a small pan of boiling water, ice, safety goggles.

**Procedure.** Grate the potato and prepare four equal portions of a teaspoon each: one at room temperature, one kept for a quarter of an hour in ice, one lukewarm at about $40\,^\circ\mathrm C$, one boiled for five minutes and then cooled. Put each portion in a glass, pour into each the same amount of hydrogen peroxide, about two fingers, and measure the height of the foam after one minute. Repeat with half a portion and with a double portion of potato at room temperature.

**Analysis.** The foam is made of oxygen bubbles, and its height after one minute is proportional, to a first approximation, to the rate of the reaction. Compare the four temperatures and explain the result for the boiled potato with the denaturation of the enzyme. Check that doubling the amount of potato, that is, of enzyme, doubles the rate, as predicted by $V_\mathrm{max}=k_\mathrm{cat}[\mathrm E]_\mathrm{tot}$.

**Safety.** $3\%$ hydrogen peroxide irritates the eyes: use the goggles and wash immediately with water in case of splashes. Take care with the boiling water.
:::

The reaction catalysed is $2\,\mathrm{H_2O_2}\longrightarrow2\,\mathrm{H_2O}+\mathrm{O_2}$, with a change in Gibbs energy of about $-100\un{kJ}$ per mole of peroxide in solution. Without the enzyme the hydrogen peroxide from the pharmacy keeps for months, because the barrier is high; with catalase the same reaction is almost instantaneous. This is the difference between thermodynamics and kinetics, visible in a glass.

## Common mistakes {#errori}

::: errore Thinking that a catalyst shifts the equilibrium
A catalyst speeds up the forward and the reverse reaction equally. The equilibrium constant, and therefore the final composition, stays the same; only the time needed to reach it changes.
:::

::: errore Confusing spontaneity and rate
$\Delta G<0$ says that a reaction can take place, and nothing about how fast. Glucose and oxygen react with a very negative $\Delta G$, and yet without catalysts or without a flame the reaction is extremely slow.
:::

::: errore Believing that enzymes supply energy to reactions
An enzyme lowers the activation barrier, without adding energy to the system. To make an endergonic reaction take place, coupling with an exergonic reaction is needed, such as the hydrolysis of ATP.
:::

::: errore Reading $K_m$ as the saturation concentration
$K_m$ is the concentration at which the rate is half of the maximum. To reach $90\%$ of $V_\mathrm{max}$ a concentration nine times greater is needed.
:::

::: errore Using $\Delta G^\circ$ instead of $\Delta G$
The standard change holds for concentrations of $1\un{mol/L}$. In cells the concentrations are different, and the actual change, $\Delta G^\circ+RT\ln Q$, can differ by tens of kilojoules per mole.
:::

## Summary {#sintesi}

::: sintesi In short
- Metabolism includes catabolism and anabolism; organisms are classified as phototrophs or chemotrophs and as autotrophs or heterotrophs by their sources of energy and carbon.
- Living things obey the first and second laws: they are open systems that maintain their own order by increasing the entropy of the environment.
- A reaction is spontaneous if $\Delta G=\Delta H-T\Delta S<0$; in any conditions $\Delta G=\Delta G^\circ+RT\ln Q$, and the equilibrium constant is $K=\mathrm e^{-\Delta G^\circ/(RT)}$.
- The hydrolysis of ATP has $\Delta G^{\circ\prime}=-30.5\un{kJ/mol}$ and about $-50\un{kJ/mol}$ in cells. Coupled to an endergonic reaction through a common intermediate, it makes it possible.
- The rate depends on the activation energy; a catalyst lowers it and speeds up the reaction by $\mathrm e^{\Delta E_a/(RT)}$, without changing either $\Delta G$ or the equilibrium constant.
- Enzymes are efficient, specific and adjustable catalysts; they bind the transition state more than the substrate.
- The initial rate follows $v=V_\mathrm{max}[\mathrm S]/(K_m+[\mathrm S])$; $K_m$ is the concentration at which $v=V_\mathrm{max}/2$. Temperature, pH and inhibitors change the activity.
- The first catalysts were probably metal ions, mineral surfaces, cofactors and molecules of RNA.
:::

## Glossary {#glossario}

- **Energy coupling**: joining of an endergonic reaction with an exergonic one through a common intermediate.
- **Anabolism**: the set of reactions that build complex molecules by consuming energy.
- **Autotroph**: organism that builds its molecules from carbon dioxide.
- **Catabolism**: the set of reactions that break down complex molecules, releasing energy.
- **Catalyst**: substance that speeds up a reaction without being consumed and without changing its equilibrium.
- **Cofactor**: metal ion or small organic molecule necessary for the activity of an enzyme.
- **Michaelis constant**: substrate concentration at which an enzyme works at half of its maximum rate.
- **Gibbs energy**: function $G=H-TS$ whose decrease indicates a spontaneous transformation at constant temperature and pressure.
- **Enzyme**: biological catalyst, usually a protein, sometimes a molecule of RNA.
- **Exergonic**: reaction with $\Delta G<0$, which can supply work.
- **Competitive inhibitor**: molecule that occupies the active site and increases the apparent Michaelis constant.
- **Turnover number**: number of substrate molecules transformed per second by one molecule of saturated enzyme.
- **Active site**: region of the enzyme in which the substrate binds and reacts.
- **Transition state**: configuration of maximum energy along the path of a reaction.

## Exercises {#esercizi}

::: esercizio Who eats what [base]
Classify by source of energy and of carbon: an oak, a fungus that decomposes wood, a bacterium that obtains energy by oxidising hydrogen with carbon dioxide and builds its molecules from the latter, a cyanobacterium.
>>> soluzione
The oak and the cyanobacterium are photoautotrophs: energy from light, carbon from carbon dioxide. The fungus is a chemoheterotroph: energy and carbon from the organic molecules of wood. The bacterium is a chemoautotroph: energy from a chemical reaction between inorganic substances, carbon from carbon dioxide.
:::

::: esercizio Two points on the curve [base]
An enzyme has $V_\mathrm{max}=10\un{\mu mol/min}$ and $K_m=2\un{mmol/L}$. Calculate the initial rate for $[\mathrm S]=2$ and for $[\mathrm S]=10\un{mmol/L}$.
>>> soluzione
For $[\mathrm S]=2\un{mmol/L}$: $v=10\cdot2/(2+2)=5\un{\mu mol/min}$, half of the maximum. For $[\mathrm S]=10\un{mmol/L}$: $v=10\cdot10/12\simeq8.3\un{\mu mol/min}$.
:::

::: esercizio An unfavourable reaction [base]
The synthesis of glutamine has $\Delta G^{\circ\prime}=+14.2\un{kJ/mol}$. Calculate the equilibrium constant at $25\,^\circ\mathrm C$.
>>> soluzione

$$\begin{aligned}K&=\mathrm e^{-14{,}200/(8.314\cdot298.15)}\\&=\mathrm e^{-5.73}\\&\simeq3.3\times10^{-3}.\end{aligned}$$

At equilibrium the products are about three hundred times less abundant than the reactants.
:::

::: esercizio The power of a person [base]
An adult at rest consumes about $8400\un{kJ}$ a day. To what average power does this correspond?
>>> soluzione
$P=8{,}400{,}000\un{J}/86{,}400\un{s}\simeq97\un{W}$, about that of a hundred-watt incandescent light bulb.
:::

::: esercizio The sum of two reactions [base]
Calculate the standard change in Gibbs energy of the synthesis of glutamine coupled to the hydrolysis of ATP, with $\Delta G^{\circ\prime}=+14.2$ and $-30.5\un{kJ/mol}$, and the equilibrium constant of the coupled reaction at $25\,^\circ\mathrm C$.
>>> soluzione

$$\begin{aligned}\Delta G^{\circ\prime}_\mathrm{tot}&=+14.2-30.5\\&=-16.3\un{kJ/mol}.\end{aligned}$$

The constant is $\mathrm e^{16{,}300/(8.314\cdot298.15)}\simeq720$: the coupled reaction proceeds almost completely towards glutamine.
:::

::: esercizio A catalyst and equilibrium [base]
A reaction has equilibrium constant $K=10^{-3}$. A catalyst that speeds it up a thousand times is added. What is the equilibrium constant with the catalyst? What changes?
>>> soluzione
The constant remains $10^{-3}$, because the catalyst speeds up the forward and the reverse reaction equally. Only the time needed to reach equilibrium changes, and it is a thousand times shorter.
:::

::: esercizio ATP in the cell [medio]
In a cell at $37\,^\circ\mathrm C$ the concentrations are $[\mathrm{ATP}]=5\un{mmol/L}$, $[\mathrm{ADP}]=0.5\un{mmol/L}$ and $[\mathrm P_i]=5\un{mmol/L}$. With $\Delta G^{\circ\prime}=-30.5\un{kJ/mol}$, calculate the actual change in Gibbs energy of the hydrolysis.
>>> soluzione
The reaction quotient is

$$\begin{aligned}Q&=\frac{0.5\times10^{-3}\cdot5\times10^{-3}}{5\times10^{-3}}\\&=5\times10^{-4}.\end{aligned}$$

With $RT\simeq2.58\un{kJ/mol}$ at $310\un{K}$:

$$\begin{aligned}\Delta G&\simeq-30.5+2.58\ln(5\times10^{-4})\\&\simeq-30.5-19.6\\&\simeq-50\un{kJ/mol}.\end{aligned}$$
:::

::: esercizio Twenty kilojoules less [medio]
A catalyst lowers the activation energy by $20\un{kJ/mol}$. By how much does it speed up the reaction at $25\,^\circ\mathrm C$? What reduction would be needed for an acceleration of a million times?
>>> soluzione
The acceleration factor is

$$\begin{aligned}\mathrm e^{20{,}000/(8.314\cdot298.15)}&=\mathrm e^{8.07}\\&\simeq3.2\times10^3.\end{aligned}$$

For a factor of $10^6$ we need

$$\begin{aligned}\Delta E_a&=RT\ln10^6\\&\simeq2.48\cdot13.8\\&\simeq34\un{kJ/mol}.\end{aligned}$$
:::

::: esercizio Approaching saturation [medio]
What substrate concentration, in multiples of $K_m$, is needed for an enzyme to work at $90\%$ and at $99\%$ of the maximum rate?
>>> soluzione
From $v/V_\mathrm{max}=[\mathrm S]/(K_m+[\mathrm S])$ we obtain $[\mathrm S]=K_m\,f/(1-f)$, with $f$ the fraction sought. For $f=0.9$: $[\mathrm S]=9K_m$. For $f=0.99$: $[\mathrm S]=99K_m$.
:::

::: esercizio Ten degrees more [medio]
A reaction has activation energy $50\un{kJ/mol}$. By how much does its rate grow on going from $25$ to $35\,^\circ\mathrm C$?
>>> soluzione
The ratio is

$$\begin{aligned}\mathrm e^{(E_a/R)(1/298.15-1/308.15)}&=\mathrm e^{6014\cdot1.088\times10^{-4}}\\&\simeq\mathrm e^{0.65}\\&\simeq1.9.\end{aligned}$$

The rate almost doubles.
:::

::: esercizio A competitive inhibitor [medio]
A competitive inhibitor triples the apparent Michaelis constant of an enzyme with $V_\mathrm{max}=10\un{\mu mol/min}$ and $K_m=2\un{mmol/L}$. Calculate the rate for $[\mathrm S]=2\un{mmol/L}$ with and without the inhibitor, and the value to which the rate tends at extremely high concentrations.
>>> soluzione
Without the inhibitor $v=5\un{\mu mol/min}$. With the inhibitor $K_m'=6\un{mmol/L}$ and $v=10\cdot2/8=2.5\un{\mu mol/min}$, half. At extremely high concentrations the rate still tends to $10\un{\mu mol/min}$, because the substrate wins the competition.
:::

::: esercizio The turnover number [medio]
A solution contains $1\un{nmol}$ of enzyme, and the maximum rate measured is $10\un{\mu mol/min}$. What is the turnover number $k_\mathrm{cat}$?
>>> soluzione

$$\begin{aligned}V_\mathrm{max}&=10\times10^{-6}\un{mol}/60\un{s}\\&\simeq1.67\times10^{-7}\un{mol/s}.\end{aligned}$$

Divided by $10^{-9}\un{mol}$ of enzyme: $k_\mathrm{cat}\simeq167\un{s^{-1}}$, that is, each molecule transforms about a hundred and seventy molecules of substrate per second.
:::

::: esercizio Seventy-eight million years [avanzato]
Without the enzyme the decarboxylation of orotidine monophosphate has rate constant $2.8\times10^{-16}\un{s^{-1}}$; with the enzyme, $k_\mathrm{cat}=39\un{s^{-1}}$. Calculate the half-life without the enzyme, the acceleration factor and the reduction in activation energy at $25\,^\circ\mathrm C$.
>>> soluzione
The half-life is

$$\begin{aligned}\ln2/k&=0.693/2.8\times10^{-16}\un{s}\\&\simeq2.5\times10^{15}\un{s}.\end{aligned}$$

This is about $78$ million years. The acceleration factor is $39/2.8\times10^{-16}\simeq1.4\times10^{17}$, and it corresponds to a reduction of the barrier by

$$\begin{aligned}RT\ln(1.4\times10^{17})&\simeq2.48\cdot39.5\\&\simeq98\un{kJ/mol}.\end{aligned}$$
:::

::: esercizio How much ATP in a day [avanzato]
Suppose that $40\%$ of the $8400\un{kJ}$ consumed in a day are conserved in ATP, at about $50\un{kJ/mol}$, and that the molar mass of ATP is $507\un{g/mol}$. How many moles and how many kilograms of ATP are produced and consumed in a day? Why does the body contain only a few tens of grams of it at any moment?
>>> soluzione
There are conserved $0.4\cdot8400=3360\un{kJ}$, that is, $3360/50\simeq67\un{mol}$ of ATP, about $34\un{kg}$. The body contains very little of it because every molecule of ATP is regenerated from ADP thousands of times a day: ATP is a currency in circulation rather than a store.
:::

::: esercizio The graph of the reciprocals [avanzato]
From the Michaelis-Menten equation we obtain $1/v=(K_m/V_\mathrm{max})(1/[\mathrm S])+1/V_\mathrm{max}$. Two measurements give $v=3.33\un{\mu mol/min}$ for $[\mathrm S]=1\un{mmol/L}$ and $v=6.67\un{\mu mol/min}$ for $[\mathrm S]=4\un{mmol/L}$. Find $V_\mathrm{max}$ and $K_m$.
>>> soluzione
The reciprocals are $1/v=0.30$ and $0.15\un{min/\mu mol}$ for $1/[\mathrm S]=1$ and $0.25\un{L/mmol}$. The slope is $(0.30-0.15)/(1-0.25)=0.20$, and the intercept $0.30-0.20=0.10$. So $V_\mathrm{max}=1/0.10=10\un{\mu mol/min}$ and $K_m=0.20\cdot10=2\un{mmol/L}$.
:::

::: esercizio The advantage of hot springs [avanzato]
A prebiotic reaction catalysed by a mineral has activation energy $80\un{kJ/mol}$. By how much is it faster at $100\,^\circ\mathrm C$ than at $25\,^\circ\mathrm C$? What disadvantage of high temperatures must be considered at the same time?
>>> soluzione
The ratio is

$$\begin{aligned}\mathrm e^{(80{,}000/8.314)(1/298.15-1/373.15)}&=\mathrm e^{6.49}\\&\simeq660.\end{aligned}$$

The disadvantage is that the decomposition reactions of the products speed up too, often more: ribose, for example, has a half-life of little more than an hour at $100\,^\circ\mathrm C$.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §8.2 (spontaneous reactions and Gibbs energy) and §8.3 (reaction rates), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §6.1 (overview of metabolism), §6.2 (kinetic and potential energy, ATP), §6.3 (laws of thermodynamics), §6.4 (chemical reactions, hydrolysis of ATP and coupling) and §6.5 (enzymes and reaction rates). Data and experiments come from the following primary sources.

1. A. Radzicka, R. Wolfenden, *Science* 267, 90 (1995): rate of the decarboxylation of orotidine monophosphate without enzyme and acceleration factor.
2. L. Michaelis, M. L. Menten, *Biochemische Zeitschrift* 49, 333 (1913): kinetics of invertase.
3. E. Fischer, *Berichte der deutschen chemischen Gesellschaft* 27, 2985 (1894): the lock and key model; D. E. Koshland, *PNAS* 44, 98 (1958): induced fit; L. Pauling, *Chemical and Engineering News* 24, 1375 (1946): preferential binding of the transition state.
4. W. J. Albery, J. R. Knowles, *Biochemistry* 15, 5631 (1976): catalytic efficiency of triose phosphate isomerase.
5. K. J. Waldron, J. C. Rutherford, D. Ford, N. J. Robinson, *Nature* 460, 823 (2009): how common metal ions are in enzymes.
6. M. Preiner and co-workers, *Nature Ecology & Evolution* 4, 534 (2020): reduction of carbon dioxide to formate, acetate and pyruvate on nickel and iron minerals.
7. H. B. White, *Journal of Molecular Evolution* 7, 101 (1976): cofactors as fossils of an RNA metabolism.
8. E. Schrödinger, *What Is Life?*, Cambridge University Press, 1944.
9. Standard Gibbs energies of the hydrolysis of ATP and of the synthesis of glutamine: D. L. Nelson, M. M. Cox, *Lehninger Principles of Biochemistry*, 8th edition, Macmillan, 2021.
10. Constants: R from the CODATA 2022 value.
