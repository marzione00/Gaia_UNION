---
unit: biology-09
titolo: Hydrothermal vents and early metabolism
sottotitolo: Black smokers, alkaline chimneys, hydrogen and the first reactions able to supply energy
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §8.7, 8.8, 9.4; J. R. Morris et al., Biology: How Life Works, 2nd ed., Case 1, §6.5, 7.4–7.6, 26.2, 26.5
---

## Before you start {#apertura}

In February 1977 the submersible Alvin went down to a depth of about two thousand five hundred metres along the Galápagos ridge, in the eastern Pacific. The geologists on board were looking for hot springs, predicted by the theory of plate tectonics: where the oceanic crust forms, sea water should penetrate the still hot rocks and rise again heated. They found the springs, with lukewarm water coming out of the sea floor, and they found something that nobody had foreseen: dense colonies of tube worms, clams as large as a plate, crabs and fish, in a place where the light of the Sun has not arrived for millions of years.

Those animals live on chemistry. At the base of their food chain there are microorganisms that obtain energy from reactions between the substances dissolved in the hot water, such as hydrogen sulfide and hydrogen, and the substances of sea water, such as oxygen and carbon dioxide. The discovery changed two ideas. It showed that a whole ecosystem can do without photosynthesis, and it suggested that life on Earth may have been born in a similar environment, in the dark, on the ocean floor, fed by the chemical energy that rocks give up to water.

This chapter follows that hypothesis. It describes the two great types of hydrothermal vents, the black smokers, hot and acidic, and the alkaline chimneys, lukewarm and rich in hydrogen; it calculates with the Gibbs energy how much energy a microorganism that produces methane from hydrogen can obtain, and how this energy depends on the concentrations and on the temperature; it presents the theories that place the origin of metabolism on the surfaces of iron and sulfur minerals and in the natural proton gradients of the chimneys; and it discusses the limits of these theories and their meaning for the search for life on Enceladus and Europa.

::: obiettivi
- describe black smokers and alkaline chimneys, with their temperatures, compositions and minerals;
- write the reactions of serpentinisation and explain why they produce hydrogen and alkaline fluids;
- distinguish chemoautotrophs, photoautotrophs and heterotrophs and recognise electron donors and acceptors;
- calculate the Gibbs energy of methanogenesis in non-standard conditions and the minimum hydrogen pressure that makes it useful;
- estimate the effect of temperature on how favourable a reaction is, starting from enthalpy and entropy;
- describe the hypothesis of the iron-sulfur world, the hypothesis of alkaline vents and the acetyl-CoA pathway;
- calculate the energy associated with a pH gradient and compare it with that of ATP;
- discuss the weak points of the hydrothermal origin and the alternatives proposed.
:::

The chapter uses the Gibbs energy outside standard conditions and the catalysis of the chapter [Energy, enzymes and catalysis](unit:biology-08), the redox reactions of the chapter [Oxidation, reduction and electrochemistry](unit:chemistry-23) and the pH of the chapter [Acids, bases and pH](unit:chemistry-21). Pressure in fluids is treated in the chapter [Fluids and pressure](unit:physics-14).

## The discovery of the vents {#scoperta}

Mid-ocean ridges are submarine mountain chains tens of thousands of kilometres long in all, along which the plates move apart and magma rises to form new crust. Already in the early 1970s geophysicists had noticed that the heat emitted by the young crust was less than that predicted by the models of cooling by conduction: part of the heat had to be carried away by water circulating in the fractures of the rocks. The 1977 expedition to the Galápagos, led by John Corliss and Robert Ballard, confirmed the hypothesis. The springs they found were lukewarm, with temperatures up to about twenty degrees, because the hot fluid mixed with the cold water beneath the sea floor.

Two years later, in April 1979, Alvin explored the East Pacific Rise at $21^\circ$ north, at a depth of about $2600\un{m}$. Here the fluid came out of mineral chimneys a few metres high, black as smoke, at a temperature of $380\pm30\,^\circ\mathrm C$: it was so hot that it melted the plastic probe with which they tried to measure it. These were the first **black smokers** ever observed. Around the cooler vents of the same area lived the same animals as at the Galápagos, and it became clear that hydrothermal communities are a widespread phenomenon along all the ridges.

The most conspicuous animal of these communities is the tube worm *Riftia pachyptila*, which lives in white tubes up to about two metres long, with a red plume of gills rich in haemoglobin. The adult has neither mouth nor intestine. In 1981 Colleen Cavanaugh, then a student, proposed that its nutrition depended on the bacteria that fill an internal organ, the trophosome, and that these bacteria were chemoautotrophs: they oxidise hydrogen sulfide with oxygen and use the energy to fix carbon dioxide. The worm brings the bacteria the raw materials, which its haemoglobin carries in bound form, and receives in exchange the organic molecules produced by the bacteria. It is a symbiosis that recalls the one between an alga and a fungus in a lichen, transferred into the dark.

::: storia An ecosystem without the Sun, almost
Modern hydrothermal communities depend on photosynthesis more than it seems. The oxygen with which the bacteria of the trophosome oxidise hydrogen sulfide is produced by the plants and algae of the surface, and reaches the depths with the ocean circulation. Without photosynthesis today’s aerobic chemoautotrophs would be left without an electron acceptor. On the early Earth, which had no oxygen, the useful reactions had to be different, and the most studied is the reduction of carbon dioxide with hydrogen, which does not require oxygen.
:::

## How a black smoker works {#fumarole}

Sea water penetrates the oceanic crust through the fractures, goes down for a few kilometres and approaches the magma chamber, where the rocks exceed a thousand degrees (figure 1). As it heats up, the water reacts with the basalt. It loses magnesium and sulfate, which stay in the rocks in the form of new minerals, and becomes acidic; it dissolves iron, manganese, copper and zinc, and is enriched in hydrogen sulfide, hydrogen, carbon dioxide and methane. The hot fluid is less dense than the cold water around it and rises rapidly towards the sea floor.

::: figura camini
{"w":720,"h":345,"items":[{"t":"line","p":[20,170,710,170],"c":"ax","w":2},{"t":"text","p":[30,40],"s":"ocean","c":"muted","size":11,"a":"start"},{"t":"poly","pts":[[208,170],[254,170],[244,96],[218,96]],"c":"ax","w":1.6,"close":true,"fill":true},{"t":"circle","p":[231,86,9],"c":"muted"},{"t":"circle","p":[237,70,12],"c":"muted"},{"t":"circle","p":[227,52,15],"c":"muted"},{"t":"circle","p":[239,32,18],"c":"muted"},{"t":"text","p":[100,198],"s":"black smoker","c":"force","size":12},{"t":"text","p":[100,216],"s":"350–400 °C, pH ≈ 3","c":"ax","size":11},{"t":"text","p":[100,232],"s":"metal sulfides, H₂S","c":"ax","size":11},{"t":"poly","pts":[[170,330],[345,330],[325,290],[190,290]],"c":"force","w":1.6,"close":true},{"t":"text","p":[258,318],"s":"magma","c":"force","size":11},{"t":"arrow","p":[190,180,206,280],"c":"force2","w":1.6,"head":8},{"t":"arrow","p":[300,280,248,180],"c":"force","w":1.6,"head":8},{"t":"poly","pts":[[580,170],[640,170],[628,70],[620,52],[604,58],[592,70]],"c":"force3","w":1.6,"close":true},{"t":"poly","pts":[[640,170],[670,170],[664,120],[652,116]],"c":"force3","w":1.6,"close":true},{"t":"circle","p":[612,40,3],"c":"force3"},{"t":"circle","p":[618,24,3],"c":"force3"},{"t":"circle","p":[609,10,3],"c":"force3"},{"t":"text","p":[470,198],"s":"alkaline chimney","c":"force3","size":12},{"t":"text","p":[470,216],"s":"40–90 °C, pH 9–11","c":"ax","size":11},{"t":"text","p":[470,232],"s":"carbonates, H₂, CH₄","c":"ax","size":11},{"t":"poly","pts":[[540,336],[705,336],[705,276],[540,276]],"c":"force4","w":1.4,"close":true,"dash":true},{"t":"text","p":[622,300],"s":"peridotite","c":"force4","size":11},{"t":"text","p":[622,316],"s":"serpentinisation","c":"force4","size":11},{"t":"arrow","p":[560,180,572,268],"c":"force2","w":1.6,"head":8},{"t":"arrow","p":[690,268,648,180],"c":"force3","w":1.6,"head":8}]}
---
Two types of hydrothermal vents, in schematic cross-section. On the left a black smoker: sea water goes down into the fractures, is heated near the magma, reacts with the basalt and rises again acidic and rich in metals. On the right an alkaline chimney: the water reacts at lower temperatures with the peridotite of the mantle, which serpentinisation transforms, releasing hydrogen.
:::

The fluid stays liquid even at temperatures of hundreds of degrees because it is compressed by the water above. At a depth of $2000\un{m}$ the hydrostatic pressure is

$$\begin{aligned}p=\rho g h&\simeq1025\cdot9.81\cdot2000\un{Pa}\\&\simeq2.0\times10^7\un{Pa},\end{aligned}$$

that is, about $200\un{bar}$, and at this pressure pure water boils at about $366\,^\circ\mathrm C$; the critical point of sea water is around $407\,^\circ\mathrm C$ and $298\un{bar}$. When the fluid at $350$–$400\,^\circ\mathrm C$ meets the water of the sea floor, at about $2\,^\circ\mathrm C$, it cools in a few centimetres and the dissolved metals precipitate as extremely fine sulfides: pyrite and pyrrhotite of iron, chalcopyrite of copper and iron, sphalerite of zinc. The black cloud that gives smokers their name is made of these particles. The walls of the chimneys, made of sulfides and calcium sulfate, can grow by tens of centimetres in a single day, and a chimney can reach tens of metres before collapsing.

Black smokers are extreme environments even for the most resistant microorganisms. The temperature record for the growth of an organism belongs to a methanogenic archaeon, a strain of *Methanopyrus kandleri* isolated from a smoker of the Central Indian Ridge: it multiplies up to $116\,^\circ\mathrm C$ at almost ordinary pressure and up to $122\,^\circ\mathrm C$ at a pressure of $20\un{MPa}$, similar to that of the sea floor from which it comes. The fluid that comes out of a black smoker is much hotter, and life is found in the walls of the chimneys and in the mixing zones, where the temperature drops below this limit. For the origin of life black smokers have two defects: the temperature of the fluid destroys fragile organic molecules in a few seconds, and the strong acidity and the speed of the mixing leave little time and little space for an ordered chemistry. This is why attention has shifted to a second type of vent.

## Alkaline chimneys and serpentinisation {#serpentinizzazione}

In December 2000 an expedition to the Mid-Atlantic Ridge, at about $30^\circ$ north, discovered by chance a hydrothermal field different from all those known. It lies on the Atlantis massif, more than fifteen kilometres from the axis of the ridge, far from the magma, and it was called **Lost City**. Its chimneys are white towers of calcium carbonate and magnesium hydroxide up to sixty metres high; the tallest was called Poseidon. The fluids come out at temperatures between less than $40$ and about $90\,^\circ\mathrm C$, are strongly basic, with a pH between $9$ and $11$, are poor in metals and carbon dioxide, and contain hydrogen, from $1$ to $15\un{mmol/kg}$, and methane, from $1$ to $2\un{mmol/kg}$. The field has been active for more than thirty thousand years.

The source of energy of Lost City is chemical. Beneath the massif there are outcrops of mantle rocks, the **peridotites**, made mainly of olivine, a silicate of magnesium and iron with formula $(\mathrm{Mg,Fe})_2\mathrm{SiO_4}$. In contact with water, at temperatures up to about $200\,^\circ\mathrm C$ underground, olivine turns into serpentine, a hydrated magnesium silicate that looks green and shiny like the skin of a snake. This is **serpentinisation** (figure 2). The magnesium part of the reaction, written for forsterite, the olivine of magnesium alone, produces serpentine and brucite:

$$\begin{aligned}&2\,\mathrm{Mg_2SiO_4}+3\,\mathrm{H_2O}\\&\longrightarrow\mathrm{Mg_3Si_2O_5(OH)_4}+\mathrm{Mg(OH)_2}.\end{aligned}$$

Brucite, magnesium hydroxide, makes the fluid basic. The iron part, written for fayalite, the olivine of iron alone, is a redox reaction:

$$\begin{aligned}&3\,\mathrm{Fe_2SiO_4}+2\,\mathrm{H_2O}\\&\longrightarrow2\,\mathrm{Fe_3O_4}+3\,\mathrm{SiO_2}+2\,\mathrm{H_2}.\end{aligned}$$

The iron passes partly from the oxidation state $+2$ to $+3$ in magnetite, $\mathrm{Fe_3O_4}$, and the electrons given up reduce the hydrogen of the water to molecular hydrogen. It is the same pair of processes that on Earth produces hydrogen wherever water meets mantle rocks, and that space missions look for on other worlds.

::: figura serpentinizzazione
{"w":720,"h":250,"items":[{"t":"rect","p":[20,30,150,46],"c":"body","r":4},{"t":"poly","pts":[[20,30],[170,30],[170,76],[20,76]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[95,50],"s":"sea water","c":"force2","size":11},{"t":"text","p":[95,64],"s":"pH ≈ 8, carbonates","c":"force2","size":11},{"t":"rect","p":[220,30,180,46],"c":"body","r":4},{"t":"poly","pts":[[220,30],[400,30],[400,76],[220,76]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[310,50],"s":"peridotite","c":"force4","size":11},{"t":"text","p":[310,64],"s":"olivine (Mg,Fe)₂SiO₄","c":"force4","size":11},{"t":"rect","p":[450,30,240,46],"c":"body","r":4},{"t":"poly","pts":[[450,30],[690,30],[690,76],[450,76]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[570,50],"s":"serpentine, brucite,","c":"force4","size":11},{"t":"text","p":[570,64],"s":"magnetite Fe₃O₄ + H₂","c":"force4","size":11},{"t":"arrow","p":[172,53,218,53],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[402,53,448,53],"c":"ax","w":1.6,"head":8},{"t":"text","p":[310,100],"s":"up to about 200 °C underground","c":"muted","size":11},{"t":"rect","p":[450,140,240,46],"c":"body","r":4},{"t":"poly","pts":[[450,140],[690,140],[690,186],[450,186]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[570,160],"s":"alkaline fluid, pH 9–11","c":"force3","size":11},{"t":"text","p":[570,174],"s":"H₂ 1–15 mmol/kg, CH₄","c":"force3","size":11},{"t":"arrow","p":[570,78,570,138],"c":"ax","w":1.6,"head":8},{"t":"rect","p":[220,140,180,46],"c":"body","r":4},{"t":"poly","pts":[[220,140],[400,140],[400,186],[220,186]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[310,160],"s":"mixing","c":"force2","size":11},{"t":"text","p":[310,174],"s":"with sea water","c":"force2","size":11},{"t":"arrow","p":[448,163,402,163],"c":"ax","w":1.6,"head":8},{"t":"rect","p":[20,140,150,46],"c":"body","r":4},{"t":"poly","pts":[[20,140],[170,140],[170,186],[20,186]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[95,160],"s":"chimney of","c":"force3","size":11},{"t":"text","p":[95,174],"s":"calcium carbonate","c":"force3","size":11},{"t":"arrow","p":[218,163,172,163],"c":"ax","w":1.6,"head":8},{"t":"text","p":[355,232],"s":"3 Fe₂SiO₄ + 2 H₂O → 2 Fe₃O₄ + 3 SiO₂ + 2 H₂","c":"force4","size":12}]}
---
The chain of processes of an alkaline vent such as Lost City. Sea water reacts with the olivine of the peridotite; serpentinisation produces serpentine, brucite, magnetite and hydrogen; the rising alkaline fluid mixes with sea water and deposits calcium carbonate, which builds the chimneys.
:::

When the alkaline fluid, rich in calcium ions, meets sea water, which contains carbonate and bicarbonate ions, calcium carbonate precipitates, $\mathrm{Ca^{2+}}+\mathrm{CO_3^{2-}}\longrightarrow\mathrm{CaCO_3}$. The walls of the chimneys are porous, crossed by a network of cavities and channels with sizes from micrometres to millimetres, where hot fluid and sea water meet through thin mineral walls. In the cavities of Lost City live communities of microorganisms with little diversity: in the hottest walls of the active chimneys biofilms of archaea of the Methanosarcinales group dominate, which produce or consume methane, accompanied by bacteria that oxidise hydrogen, sulfur and methane.

::: definizione Two types of hydrothermal vents
**Black smokers**: fed by magma, on the axis of the ridges; fluids at $350$–$400\,^\circ\mathrm C$, acidic, with a pH around $3$, rich in metals, hydrogen sulfide and carbon dioxide; chimneys of metal sulfides.

**Alkaline chimneys**: fed by the serpentinisation of mantle rocks, often far from the axis; fluids at $40$–$90\,^\circ\mathrm C$, basic, with a pH between $9$ and $11$, rich in hydrogen and methane, poor in metals; chimneys of carbonate and hydroxides.
:::

On the early Earth alkaline vents must have been much more widespread than today. The oceanic crust of the Hadean and the Archaean was richer in rocks similar to the mantle, because the mantle was hotter and melted in greater proportion, and the ocean was more acidic than the present one, because the atmosphere contained much more carbon dioxide: models of the geological carbon cycle estimate for the ocean of four billion years ago a pH of about $6.6$. Between a fluid at pH $10$ and an ocean at pH $6.6$ there is a difference of over three pH units, that is, a ratio of more than a thousand between the concentrations of hydrogen ions on the two sides of a mineral wall. One of the most discussed hypotheses on the origin of metabolism is based on this gradient.

## Chemical energy in the dark {#chemiosintesi}

Organisms are classified by two criteria: where they get their energy from and where they get the carbon with which they build their molecules. Plants and cyanobacteria are **photoautotrophs**: energy from light, carbon from carbon dioxide. Animals and fungi are **chemoheterotrophs**: they obtain energy and carbon from the organic molecules produced by others. The microorganisms of hydrothermal vents are largely **chemoautotrophs**: they obtain energy from reactions between inorganic substances and fix carbon dioxide. Their metabolism is also called **chemosynthesis**, by analogy with photosynthesis.

Every reaction that supplies energy to a chemoautotroph is a redox reaction. One substance, the **electron donor**, is oxidised by giving up electrons; another, the **electron acceptor**, is reduced by accepting them. The difference between the reduction potentials of the two couples establishes how much energy the reaction can supply. If $n$ moles of electrons pass from a couple with potential $E_\mathrm{donor}$ to one with potential $E_\mathrm{acceptor}$, the Gibbs energy of the reaction is

$$\Delta G=-nF\,(E_\mathrm{acceptor}-E_\mathrm{donor}),$$

where $F\simeq96{,}485\un{C/mol}$ is the Faraday constant. The higher the acceptor on the scale of potentials and the lower the donor, the more energy is released.

| Metabolism | Donor | Acceptor |
|---|---|---|
| oxidation of hydrogen | $\mathrm{H_2}$ | $\mathrm{O_2}$ |
| oxidation of sulfides | $\mathrm{H_2S}$ | $\mathrm{O_2}$, $\mathrm{NO_3^-}$ |
| oxidation of iron | $\mathrm{Fe^{2+}}$ | $\mathrm{O_2}$ |
| reduction of sulfate | $\mathrm{H_2}$ | $\mathrm{SO_4^{2-}}$ |
| methanogenesis | $\mathrm{H_2}$ | $\mathrm{CO_2}$ |
| acetogenesis | $\mathrm{H_2}$ | $\mathrm{CO_2}$ |

In today’s hydrothermal vents the most used acceptor is oxygen, which sea water carries in solution and which the plants and algae of the surface produce by photosynthesis. On the early Earth free oxygen was missing, and the possible metabolisms were those of the last rows of the table, in which the acceptor is carbon dioxide or sulfate. Among these, **methanogenesis** and **acetogenesis** are of particular interest: they use the same two gases that geology supplies in abundance, the hydrogen of serpentinisation and the carbon dioxide of volcanoes, and they produce organic molecules, methane and acetic acid, together with energy.

::: esempio Hydrogen with oxygen or with carbon dioxide
At pH $7$ the standard reduction potentials of the couples involved are about $-0.41\un{V}$ for $\mathrm{H^+/H_2}$, $-0.24\un{V}$ for $\mathrm{CO_2/CH_4}$ and $+0.82\un{V}$ for $\mathrm{O_2/H_2O}$. Methanogenesis transfers eight electrons for every molecule of methane:

$$\begin{aligned}\Delta G&\simeq-8\cdot96{,}485\cdot0.17\un{J/mol}\\&\simeq-131\un{kJ/mol}.\end{aligned}$$

The same four molecules of hydrogen oxidised by oxygen also transfer eight electrons, with a potential difference of $1.23\un{V}$: about $-950\un{kJ}$, more than seven times as much. The aerobic respiration of hydrogen yields much more, and methanogens survive only where oxygen is missing.
:::

Today’s aerobic chemoautotrophs are therefore a consequence of photosynthesis, which began to fill the atmosphere and the ocean with oxygen about $2.4$ billion years ago. Methanogens and acetogens, instead, can live in a world without light and without oxygen, with nothing more than the supply of hydrogen and carbon dioxide from the rocks. This independence is why they are considered the best candidates to resemble the first organisms, and why methanogenesis is the reference reaction when estimating the energy available in the oceans of Enceladus or Europa.

## Methanogenesis away from standard conditions {#metanogenesi}

The reaction of hydrogenotrophic methanogens is

$$\mathrm{CO_2}+4\,\mathrm{H_2}\longrightarrow\mathrm{CH_4}+2\,\mathrm{H_2O}.$$

With the standard Gibbs energies of formation, $-394.36\un{kJ/mol}$ for gaseous carbon dioxide, $-50.72\un{kJ/mol}$ for methane and $-237.13\un{kJ/mol}$ for liquid water, we obtain at $25\,^\circ\mathrm C$

$$\begin{aligned}\Delta G^\circ&=-50.72-2\cdot237.13+394.36\\&\simeq-130.6\un{kJ/mol}.\end{aligned}$$

The standard value refers to gases at a pressure of $1\un{bar}$, a condition far from that of any natural environment. In hydrothermal vents and in sediments hydrogen is scarce, and the actual Gibbs energy is calculated with the equation already seen in the chapter [Energy, enzymes and catalysis](unit:biology-08), $\Delta G=\Delta G^\circ+RT\ln Q$. For gases the reaction quotient is written with the partial pressures in bar, and the activity of liquid water is $1$:

$$Q=\frac{p_\mathrm{CH_4}}{p_\mathrm{CO_2}\,p_\mathrm{H_2}^4}.$$

For a gas dissolved in water the partial pressure to be used is that of the gas with which the solution would be in equilibrium, linked to the concentration by Henry’s law: at $25\,^\circ\mathrm C$ a litre of water in equilibrium with hydrogen at $1\un{bar}$ contains about $0.78\un{mmol}$ of it.

::: legge Gibbs energy of methanogenesis
Passing to decimal logarithms, with $\ln x=\ln10\cdot\log_{10}x$,

$$\begin{aligned}\Delta G={}&\Delta G^\circ+RT\ln10\,\log_{10}\frac{p_\mathrm{CH_4}}{p_\mathrm{CO_2}}\\&-4RT\ln10\,\log_{10}p_\mathrm{H_2}.\end{aligned}$$

At $25\,^\circ\mathrm C$ the factor $RT\ln10$ is $5.71\un{kJ/mol}$, and every reduction of the hydrogen pressure by a factor of ten makes $\Delta G$ less negative by $4\cdot5.71\simeq22.8\un{kJ/mol}$.
:::

The dependence on hydrogen is strong because four molecules of it are needed: hydrogen appears to the fourth power in the reaction quotient. With methane and carbon dioxide at the same pressure and $p_\mathrm{H_2}=10^{-4}\un{bar}$, the available energy drops to

$$\begin{aligned}\Delta G&\simeq-130.6+4\cdot5.71\cdot4\\&\simeq-39\un{kJ/mol},\end{aligned}$$

and with $10^{-5}\un{bar}$ to about $-16\un{kJ/mol}$. Below about $2\times10^{-6}\un{bar}$ the reaction is reversed, and methane tends to react with water producing hydrogen and carbon dioxide (figure 3).

::: figura metanogenesi
{"w":760,"h":330,"items":[{"t":"axes","o":[90,300],"x":[620,"log₁₀ p(H₂/bar)"],"y":[275,"ΔG (kJ/mol)"],"sx":60,"sy":1,"xt":[[0,"-8"],[1,"-7"],[2,"-6"],[3,"-5"],[4,"-4"],[5,"-3"],[6,"-2"],[7,"-1"],[8,"0"]],"yt":[[0,"−180"],[40,"−140"],[80,"−100"],[120,"−60"],[160,"−20"],[200,"20"],[240,"60"]]},{"t":"line","p":[90,120,570,120],"c":"muted","w":1.2},{"t":"text","p":[576,124],"s":"0","c":"muted","size":11,"a":"start"},{"t":"line","p":[90,140,570,140],"c":"force","w":1.2,"dash":true},{"t":"text","p":[414,134],"s":"minimum for a cell","c":"force","size":11,"a":"start"},{"t":"plot","o":[90,300],"sx":60,"sy":1,"pts":[[0.2,238.8859155],[0.3,236.6027117],[0.4,234.3195079],[0.5,232.0363041],[0.6,229.7531003],[0.7,227.4698965],[0.8,225.1866927],[0.9,222.9034889],[1,220.6202851],[1.1,218.3370813],[1.2,216.0538775],[1.3,213.7706737],[1.4,211.4874699],[1.5,209.2042661],[1.6,206.9210623],[1.7,204.6378585],[1.8,202.3546547],[1.9,200.0714509],[2,197.7882471],[2.1,195.5050433],[2.2,193.2218395],[2.3,190.9386357],[2.4,188.6554319],[2.5,186.3722281],[2.6,184.0890243],[2.7,181.8058205],[2.8,179.5226167],[2.9,177.2394129],[3,174.9562091],[3.1,172.6730053],[3.2,170.3898015],[3.3,168.1065977],[3.4,165.8233938],[3.5,163.54019],[3.6,161.2569862],[3.7,158.9737824],[3.8,156.6905786],[3.9,154.4073748],[4,152.124171],[4.1,149.8409672],[4.2,147.5577634],[4.3,145.2745596],[4.4,142.9913558],[4.5,140.708152],[4.6,138.4249482],[4.7,136.1417444],[4.8,133.8585406],[4.9,131.5753368],[5,129.292133],[5.1,127.0089292],[5.2,124.7257254],[5.3,122.4425216],[5.4,120.1593178],[5.5,117.876114],[5.6,115.5929102],[5.7,113.3097064],[5.8,111.0265026],[5.9,108.7432988],[6,106.460095],[6.1,104.1768912],[6.2,101.8936874],[6.3,99.6104836],[6.4,97.3272798],[6.5,95.044076],[6.6,92.7608722],[6.7,90.4776684],[6.8,88.1944646],[6.9,85.9112608],[7,83.628057],[7.1,81.3448532],[7.2,79.0616494],[7.3,76.7784456],[7.4,74.4952418],[7.5,72.212038],[7.6,69.9288342],[7.7,67.6456304],[7.8,65.3624266],[7.9,63.0792228],[8,60.796019]],"c":"force3","w":2.4},{"t":"text","p":[576,243.2],"s":"CH₄/CO₂ = 100","c":"force3","size":11,"a":"start"},{"t":"plot","o":[90,300],"sx":60,"sy":1,"pts":[[0,232.0363041],[0.1,229.7531003],[0.2,227.4698965],[0.3,225.1866927],[0.4,222.9034889],[0.5,220.6202851],[0.6,218.3370813],[0.7,216.0538775],[0.8,213.7706737],[0.9,211.4874699],[1,209.2042661],[1.1,206.9210623],[1.2,204.6378585],[1.3,202.3546547],[1.4,200.0714509],[1.5,197.7882471],[1.6,195.5050433],[1.7,193.2218395],[1.8,190.9386357],[1.9,188.6554319],[2,186.3722281],[2.1,184.0890243],[2.2,181.8058205],[2.3,179.5226167],[2.4,177.2394129],[2.5,174.9562091],[2.6,172.6730053],[2.7,170.3898015],[2.8,168.1065977],[2.9,165.8233938],[3,163.54019],[3.1,161.2569862],[3.2,158.9737824],[3.3,156.6905786],[3.4,154.4073748],[3.5,152.124171],[3.6,149.8409672],[3.7,147.5577634],[3.8,145.2745596],[3.9,142.9913558],[4,140.708152],[4.1,138.4249482],[4.2,136.1417444],[4.3,133.8585406],[4.4,131.5753368],[4.5,129.292133],[4.6,127.0089292],[4.7,124.7257254],[4.8,122.4425216],[4.9,120.1593178],[5,117.876114],[5.1,115.5929102],[5.2,113.3097064],[5.3,111.0265026],[5.4,108.7432988],[5.5,106.460095],[5.6,104.1768912],[5.7,101.8936874],[5.8,99.6104836],[5.9,97.3272798],[6,95.044076],[6.1,92.7608722],[6.2,90.4776684],[6.3,88.1944646],[6.4,85.9112608],[6.5,83.628057],[6.6,81.3448532],[6.7,79.0616494],[6.8,76.7784456],[6.9,74.4952418],[7,72.212038],[7.1,69.9288342],[7.2,67.6456304],[7.3,65.3624266],[7.4,63.0792228],[7.5,60.796019],[7.6,58.5128152],[7.7,56.2296114],[7.8,53.9464076],[7.9,51.6632038],[8,49.38]],"c":"force2","w":2.4},{"t":"text","p":[576,254.6],"s":"CH₄/CO₂ = 1","c":"force2","size":11,"a":"start"},{"t":"plot","o":[90,300],"sx":60,"sy":1,"pts":[[0,220.6202851],[0.1,218.3370813],[0.2,216.0538775],[0.3,213.7706737],[0.4,211.4874699],[0.5,209.2042661],[0.6,206.9210623],[0.7,204.6378585],[0.8,202.3546547],[0.9,200.0714509],[1,197.7882471],[1.1,195.5050433],[1.2,193.2218395],[1.3,190.9386357],[1.4,188.6554319],[1.5,186.3722281],[1.6,184.0890243],[1.7,181.8058205],[1.8,179.5226167],[1.9,177.2394129],[2,174.9562091],[2.1,172.6730053],[2.2,170.3898015],[2.3,168.1065977],[2.4,165.8233938],[2.5,163.54019],[2.6,161.2569862],[2.7,158.9737824],[2.8,156.6905786],[2.9,154.4073748],[3,152.124171],[3.1,149.8409672],[3.2,147.5577634],[3.3,145.2745596],[3.4,142.9913558],[3.5,140.708152],[3.6,138.4249482],[3.7,136.1417444],[3.8,133.8585406],[3.9,131.5753368],[4,129.292133],[4.1,127.0089292],[4.2,124.7257254],[4.3,122.4425216],[4.4,120.1593178],[4.5,117.876114],[4.6,115.5929102],[4.7,113.3097064],[4.8,111.0265026],[4.9,108.7432988],[5,106.460095],[5.1,104.1768912],[5.2,101.8936874],[5.3,99.6104836],[5.4,97.3272798],[5.5,95.044076],[5.6,92.7608722],[5.7,90.4776684],[5.8,88.1944646],[5.9,85.9112608],[6,83.628057],[6.1,81.3448532],[6.2,79.0616494],[6.3,76.7784456],[6.4,74.4952418],[6.5,72.212038],[6.6,69.9288342],[6.7,67.6456304],[6.8,65.3624266],[6.9,63.0792228],[7,60.796019],[7.1,58.5128152],[7.2,56.2296114],[7.3,53.9464076],[7.4,51.6632038],[7.5,49.38],[7.6,47.0967962],[7.7,44.8135924],[7.8,42.5303886],[7.9,40.2471848],[8,37.963981]],"c":"force4","w":2.4},{"t":"text","p":[576,266],"s":"CH₄/CO₂ = 0.01","c":"force4","size":11,"a":"start"},{"t":"circle","p":[330,159.3,5],"c":"force2"}]}
---
Gibbs energy of methanogenesis at $25\,^\circ\mathrm C$ as a function of the hydrogen pressure, for three ratios of the pressures of methane and carbon dioxide. Every tenfold decrease in hydrogen raises the line by about $22.8\un{kJ/mol}$. The dashed line shows the minimum energy that, according to the classic estimates, a cell manages to use; the point corresponds to $10^{-4}\un{bar}$ of hydrogen, where $\Delta G\simeq-39\un{kJ/mol}$.
:::

An exergonic reaction is useful to a cell only if it releases enough energy to be coupled to the synthesis of ATP. In cells the synthesis of ATP requires about $50$–$70\un{kJ/mol}$, and ATP synthase, the membrane enzyme that carries it out, uses the passage of three or four protons across the membrane. The minimum usable energy therefore corresponds to one proton, about a third of the energy of synthesis of one ATP: Bernhard Schink, in 1997, estimated it at about $-20\un{kJ/mol}$, and since then active organisms with even smaller values, around $-10\un{kJ/mol}$, have been observed in some sediments. With methane and carbon dioxide at the same pressure, the limit of $-20\un{kJ/mol}$ is reached for

$$\begin{aligned}\log_{10}p_\mathrm{H_2}&=\frac{-130.6+20}{22.83}\\&\simeq-4.84,\end{aligned}$$

that is, $p_\mathrm{H_2}\simeq1.4\times10^{-5}\un{bar}$, a dissolved concentration of about $11\un{nmol/L}$. In sediments where methanogenesis prevails dissolved hydrogen does indeed stay around ten nanomoles per litre. Where there is sulfate, instead, the bacteria that reduce it obtain more energy from every hydrogen molecule and lower it to one or two nanomoles per litre, below the threshold of methanogens, which for this reason thrive mainly where the sulfate is exhausted. The competition for hydrogen is a thermodynamic competition.

::: nota The quotient works for the cell
The methane produced moves away from the cell and carbon dioxide is often abundant: both make the reaction quotient small and help the reaction. The same principle allows methanogens to help other microorganisms. A bacterium that ferments fatty acids and releases hydrogen obtains energy only if hydrogen stays extremely scarce; a neighbouring methanogen, which consumes it, makes its reaction possible and obtains its own nourishment in turn. These metabolic partnerships, in which one organism makes the reaction of another possible by lowering the concentration of a product, are called **syntrophies**.
:::

## Temperature and thermodynamic favour {#temperatura}

Methanogenesis turns five molecules of gas into one molecule of gas and two of liquid, and greatly decreases the entropy of the system. With the standard enthalpies and entropies we find $\Delta H^\circ\simeq-253.0\un{kJ/mol}$ and $\Delta S^\circ\simeq-410.4\un{J/(mol\,K)}$. The term $-T\Delta S^\circ$ is positive and grows with temperature: heating the system makes the reaction less favourable. Neglecting the variation of $\Delta H^\circ$ and $\Delta S^\circ$ with temperature, at $100\,^\circ\mathrm C$

$$\begin{aligned}\Delta G^\circ&\simeq-253.0+373.15\cdot0.4104\\&\simeq-100\un{kJ/mol},\end{aligned}$$

and $\Delta G^\circ$ vanishes around $T=\Delta H^\circ/\Delta S^\circ\simeq616\un{K}$, that is, about $343\,^\circ\mathrm C$. Above this temperature, with gases at $1\un{bar}$, methane tends to react with water forming carbon dioxide and hydrogen. This is why in the hottest hydrothermal fluids carbon is found mainly as carbon dioxide, and in the cooler fluids a growing part of the carbon may be found as methane.

When the hydrogen pressure is low, the effect of temperature adds to that of the concentrations, because the term $RT\ln Q$ also grows with $T$. With methane and carbon dioxide at the same pressure and $p_\mathrm{H_2}=10^{-4}\un{bar}$,

$$\Delta G(T)\simeq\Delta H^\circ-T\Delta S^\circ+16RT\ln10,$$

which vanishes already around $80\,^\circ\mathrm C$ (figure 4). A hyperthermophilic methanogen that lives at $100\,^\circ\mathrm C$ needs much more hydrogen than a methanogen of cold sediments, and finds it only near hydrothermal fluids rich in gas.

::: figura temperatura
{"w":800,"h":300,"items":[{"t":"axes","o":[90,270],"x":[660,"temperature (°C)"],"y":[250,"ΔG (kJ/mol)"],"sx":1.5,"sy":1.2,"xt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"],[300,"300"],[350,"350"]],"yt":[[0,"−160"],[40,"−120"],[80,"−80"],[120,"−40"],[160,"0"],[200,"40"]]},{"t":"line","p":[90,78,615,78],"c":"muted","w":1.2},{"t":"plot","o":[90,270],"sx":1.5,"sy":1.2,"pts":[[0,19.1380285],[5,21.1899785],[10,23.2419285],[15,25.2938785],[20,27.3458285],[25,29.3977785],[30,31.4497285],[35,33.5016785],[40,35.5536285],[45,37.6055785],[50,39.6575285],[55,41.7094785],[60,43.7614285],[65,45.8133785],[70,47.8653285],[75,49.9172785],[80,51.9692285],[85,54.0211785],[90,56.0731285],[95,58.1250785],[100,60.1770285],[105,62.2289785],[110,64.2809285],[115,66.3328785],[120,68.3848285],[125,70.4367785],[130,72.4887285],[135,74.5406785],[140,76.5926285],[145,78.6445785],[150,80.6965285],[155,82.7484785],[160,84.8004285],[165,86.8523785],[170,88.9043285],[175,90.9562785],[180,93.0082285],[185,95.0601785],[190,97.1121285],[195,99.1640785],[200,101.2160285],[205,103.2679785],[210,105.3199285],[215,107.3718785],[220,109.4238285],[225,111.4757785],[230,113.5277285],[235,115.5796785],[240,117.6316285],[245,119.6835785],[250,121.7355285],[255,123.7874785],[260,125.8394285],[265,127.8913785],[270,129.9433285],[275,131.9952785],[280,134.0472285],[285,136.0991785],[290,138.1511285],[295,140.2030785],[300,142.2550285],[305,144.3069785],[310,146.3589285],[315,148.4108785],[320,150.4628285],[325,152.5147785],[330,154.5667285],[335,156.6186785],[340,158.6706285],[345,160.7225785],[350,162.7745285]],"c":"force3","w":2.4},{"t":"circle","p":[604.9,78,4],"c":"force3"},{"t":"text","p":[621,78.7],"s":"p(H₂) = 1 bar","c":"force3","size":11,"a":"start"},{"t":"plot","o":[90,270],"sx":1.5,"sy":1.2,"pts":[[0,60.973153],[5,63.7908933],[10,66.6086336],[15,69.4263739],[20,72.2441142],[25,75.0618545],[30,77.8795948],[35,80.6973351],[40,83.5150754],[45,86.3328157],[50,89.1505561],[55,91.9682964],[60,94.7860367],[65,97.603777],[70,100.4215173],[75,103.2392576],[80,106.0569979],[85,108.8747382],[90,111.6924785],[95,114.5102188],[100,117.3279591],[105,120.1456994],[110,122.9634397],[115,125.78118],[120,128.5989204],[125,131.4166607],[130,134.234401],[135,137.0521413],[140,139.8698816],[145,142.6876219],[150,145.5053622],[155,148.3231025],[160,151.1408428],[165,153.9585831],[170,156.7763234],[175,159.5940637],[180,162.411804],[185,165.2295444],[190,168.0472847],[195,170.865025],[200,173.6827653],[205,176.5005056],[210,179.3182459],[215,182.1359862],[220,184.9537265],[225,187.7714668],[230,190.5892071],[235,193.4069474],[240,196.2246877],[245,199.042428]],"c":"force2","w":2.4},{"t":"circle","p":[353.6,78,4],"c":"force2"},{"t":"text","p":[463.5,35.1],"s":"p(H₂) = 10⁻² bar","c":"force2","size":11,"a":"start"},{"t":"plot","o":[90,270],"sx":1.5,"sy":1.2,"pts":[[0,102.8082775],[5,106.3918081],[10,109.9753387],[15,113.5588693],[20,117.1423999],[25,120.7259305],[30,124.3094612],[35,127.8929918],[40,131.4765224],[45,135.060053],[50,138.6435836],[55,142.2271142],[60,145.8106448],[65,149.3941755],[70,152.9777061],[75,156.5612367],[80,160.1447673],[85,163.7282979],[90,167.3118285],[95,170.8953591],[100,174.4788898],[105,178.0624204],[110,181.645951],[115,185.2294816],[120,188.8130122],[125,192.3965428],[130,195.9800734],[135,199.5636041]],"c":"force","w":2.4},{"t":"circle","p":[209.7,78,4],"c":"force"},{"t":"text","p":[298.5,34.5],"s":"p(H₂) = 10⁻⁴ bar","c":"force","size":11,"a":"start"}]}
---
Gibbs energy of methanogenesis as a function of temperature, with methane and carbon dioxide at the same pressure and three hydrogen pressures, in the approximation of constant enthalpy and entropy. The points show the temperatures beyond which the reaction stops supplying energy: about $343$, $176$ and $80\,^\circ\mathrm C$.
:::

Thermodynamics and kinetics pull in opposite directions. At high temperatures reactions are fast, as the Arrhenius law teaches, while many syntheses become unfavourable and organic molecules decompose; at low temperatures syntheses are favoured, and extremely slow without catalysts. The zones where a hot, reduced fluid mixes with cold, oxidised water offer a compromise. The calculations by Thomas McCollom and Everett Shock, in 1997, showed that in these mixing zones the chemical energy available for chemoautotrophs changes with temperature: in the cooler mixtures, rich in sea water, the reactions with oxygen prevail, in the hotter ones, rich in hydrothermal fluid, methanogenesis and the reduction of sulfate. The porous walls of a chimney, crossed by gradients of temperature and composition over distances of centimetres, contain all this variety of environments in a small space.

## The iron-sulfur world {#ferrozolfo}

At the end of the 1980s a German chemist who worked as a patent attorney in Munich, Günter Wächtershäuser, proposed a radical hypothesis. Life would have begun with metabolism, before genes, in the form of autocatalytic reactions that fixed carbon on the surface of iron and sulfur minerals, in submarine volcanic vents. The source of energy would have been the formation of pyrite from iron sulfide and hydrogen sulfide:

$$\mathrm{FeS}+\mathrm{H_2S}\longrightarrow\mathrm{FeS_2}+\mathrm{H_2}.$$

With the Gibbs energies of formation, $-100.4\un{kJ/mol}$ for iron sulfide, $-166.9\un{kJ/mol}$ for pyrite and $-27.8\un{kJ/mol}$ for hydrogen sulfide in solution, the reaction has $\Delta G^\circ\simeq-38.7\un{kJ/mol}$: it is exergonic and produces hydrogen, a reducing agent able to transform carbon dioxide. In 1990 the group of Karl Stetter, with Wächtershäuser, showed that the reaction really does take place in the absence of oxygen at $100\,^\circ\mathrm C$, producing pyrite and hydrogen.

The second element of the hypothesis concerns the surface of the mineral. Pyrite has a positively charged surface, which attracts and holds molecules with negatively charged groups, such as carboxylates and phosphates. The molecules bound to the surface move in two dimensions instead of three, meet more often and escape dilution in the ocean. Already in the 1960s and 1970s Graham Cairns-Smith had proposed a similar role for the crystals of clays, able to repeat their own structure and to host organic reactions. In these hypotheses mineral surfaces carry out the task that in cells falls to membranes and enzymes.

In 1997 Claudia Huber and Wächtershäuser made carbon monoxide and methanethiol, $\mathrm{CH_3SH}$, react on a precipitate of iron and nickel sulfides at $100\,^\circ\mathrm C$, and obtained acetic acid and its thioester, an “activated” form of acetic acid, chemically similar to acetyl-coenzyme A, the molecule that in all cells distributes acetyl groups. The result is suggestive because the active centres of many ancient enzymes contain groups of iron and sulfur atoms, the **iron-sulfur clusters**, with a structure similar to that of some mineral sulfides. Ferredoxins, small proteins that carry electrons in almost all organisms, are the simplest example of them.

The hypothesis also has weak points. Carbon monoxide is scarce in hydrothermal fluids, the yields of the reactions are low, and an attempt to reduce carbon dioxide to amino acids and nitrogenous bases with the system of iron sulfide and hydrogen sulfide, made in 1995 by the group of Stanley Miller, gave a negative result. The autocatalytic cycle imagined by Wächtershäuser, a Krebs cycle run in reverse that fixes carbon instead of releasing it, requires steps that without enzymes have never been observed all together. The idea that iron and sulfur minerals catalysed the first reactions of metabolism has remained, and has passed on to a hypothesis that exploits another resource of the vents.

## Natural proton gradients {#gradienti}

In 1961 the English biochemist Peter Mitchell proposed the **chemiosmotic theory**, which earned him the Nobel Prize in 1978. The electron transport chain of mitochondria and bacteria uses the energy of redox reactions to pump protons across a membrane, and the return of the protons through an enzyme, ATP synthase, produces ATP. The energy therefore passes through an intermediate stage, a gradient of concentration and charge across the membrane. The mechanism is universal: it is used by bacteria, archaea and eukaryotes, and ATP synthase is one of the most conserved proteins in the whole of biology. It is therefore probable that the last common ancestor of all living things already had it.

This universality poses a problem. The pumps that generate the gradient are complex molecular machines, produced by many genes. How could a primitive organism, without those machines, exploit a proton gradient? Michael Russell and co-workers, from the end of the 1980s, and then William Martin and Nick Lane have proposed an answer: the first gradients were natural, ready-made in the alkaline vents. The thin mineral walls of the pores separate the fluid of the chimney, with a pH around $10$, from the primitive ocean, with a pH around $6.5$ (figure 5). The difference has the same direction as that of modern cells, which are more acidic outside than inside.

::: figura gradiente
{"w":730,"h":265,"items":[{"t":"text","p":[170,22],"s":"wall of an alkaline chimney","c":"ax","size":12},{"t":"rect","p":[160,40,22,190],"c":"force4","r":2},{"t":"poly","pts":[[160,40],[182,40],[182,230],[160,230]],"close":true,"c":"force4","w":1.4},{"t":"text","p":[171,248],"s":"FeS, NiS","c":"force4","size":11},{"t":"text","p":[80,66],"s":"fluid of the chimney","c":"force3","size":11},{"t":"text","p":[80,82],"s":"pH ≈ 10","c":"force3","size":11},{"t":"text","p":[262,66],"s":"primitive ocean","c":"force2","size":11},{"t":"text","p":[262,82],"s":"pH ≈ 6.5","c":"force2","size":11},{"t":"text","p":[80,130],"s":"H₂ → 2H⁺ + 2e⁻","c":"force3","size":11},{"t":"text","p":[262,130],"s":"CO₂ + 2H⁺ + 2e⁻","c":"force2","size":11},{"t":"text","p":[262,146],"s":"→ HCOOH","c":"force2","size":11},{"t":"arrow","p":[120,170,226,170],"c":"force","w":2,"head":9},{"t":"text","p":[132,162],"s":"e⁻","c":"force","size":11},{"t":"arrow","p":[226,206,120,206],"c":"force2","w":2,"head":9},{"t":"text","p":[244,210],"s":"H⁺","c":"force2","size":11,"a":"start"},{"t":"line","p":[360,20,360,250],"c":"muted","w":1,"dash":true},{"t":"text","p":[545,22],"s":"membrane of a cell","c":"ax","size":12},{"t":"rect","p":[530,40,30,190],"c":"force4","r":2},{"t":"poly","pts":[[530,40],[560,40],[560,230],[530,230]],"close":true,"c":"force4","w":1.4},{"t":"text","p":[545,248],"s":"membrane","c":"force4","size":11},{"t":"text","p":[445,66],"s":"outside","c":"force2","size":11},{"t":"text","p":[445,82],"s":"many H⁺","c":"force2","size":11},{"t":"text","p":[645,66],"s":"cytoplasm","c":"force3","size":11},{"t":"text","p":[645,82],"s":"few H⁺","c":"force3","size":11},{"t":"rect","p":[530,150,30,40],"c":"body","r":4},{"t":"poly","pts":[[530,150],[560,150],[560,190],[530,190]],"close":true,"c":"force","w":1.6},{"t":"arrow","p":[470,170,612,170],"c":"force2","w":2,"head":9},{"t":"text","p":[450,174],"s":"H⁺","c":"force2","size":11,"a":"end"},{"t":"text","p":[570,144],"s":"ATP synthase","c":"force","size":11,"a":"start"},{"t":"text","p":[645,206],"s":"ADP + Pᵢ → ATP","c":"force","size":11},{"t":"arrow","p":[612,110,470,110],"c":"force4","w":1.4,"head":8},{"t":"text","p":[450,114],"s":"pumps","c":"force4","size":11,"a":"end"}]}
---
On the left, the wall of a pore of an alkaline chimney: it separates the basic, hydrogen-rich fluid from the acidic ocean rich in carbon dioxide. The electrons of hydrogen could pass through the wall of sulfides, which are good conductors, and reduce the carbon dioxide on the other side. On the right, the membrane of a modern cell: the pumps carry protons outside and their return through ATP synthase produces ATP.
:::

The energy of a proton gradient is calculated like that of any difference in concentration. One mole of protons passing from a solution at $\mathrm{pH}_1$ to one at a higher $\mathrm{pH}_2$, without a difference in electric potential, releases

$$\Delta G=-RT\ln10\,(\mathrm{pH}_2-\mathrm{pH}_1),$$

that is, $5.71\un{kJ/mol}$ for every pH unit at $25\,^\circ\mathrm C$. Between pH $6.5$ and pH $10$ we obtain about $20\un{kJ/mol}$, precisely the order of magnitude of the minimum energy that a cell manages to use. In electrochemistry the gradient is preferably expressed as a voltage, the **proton-motive force**: every pH unit is equivalent to about $59\un{mV}$ at $25\,^\circ\mathrm C$, and the membranes of modern cells maintain proton-motive forces of about $150$–$200\un{mV}$, adding a pH gradient and a difference in electric potential.

The gradient of the vents would have had a second, subtler effect. The reduction potential of the couple $\mathrm{H^+/H_2}$ drops by about $59\un{mV}$ for every pH unit: at high pH hydrogen is a stronger reducing agent. At pH $7$ the potential of the couple between carbon dioxide and formate is about $-0.43\un{V}$, almost equal to that of hydrogen, $-0.41\un{V}$, and this is why at neutral pH hydrogen reduces carbon dioxide with difficulty. In the fluid at pH $10$ the potential of hydrogen drops to about $-0.59\un{V}$. If the electrons of hydrogen could pass through a conducting wall, like those of iron and nickel sulfides, and reduce the carbon dioxide on the acidic side, the reaction would become favourable. In 2020 the group of Nick Lane built a small microchannel reactor in which two fluids at different pH flow separated by a thin precipitate of iron sulfides, and observed the reduction of carbon dioxide to formate, which did not take place in the absence of the gradient.

## The acetyl-CoA pathway and the last common ancestor {#acetilcoa}

At least six biological pathways for fixing carbon dioxide are known. The best known, the Calvin cycle of plants, consumes a great deal of ATP. Only one, the **acetyl-CoA pathway**, also called the Wood-Ljungdahl pathway after the biochemists who described it, is exergonic overall when it uses hydrogen as the reducing agent: it fixes carbon and at the same time supplies energy. It is linear and short; its enzymes contain iron, nickel, cobalt and molybdenum or tungsten; and it is used both by bacteria, the acetogens, and by archaea, the methanogens. For all these reasons many biochemists consider it the most ancient pathway.

The pathway has two branches (figure 6). In the methyl branch a molecule of carbon dioxide is reduced, step by step, to formate and then to a methyl group bound to a cofactor. In the carbonyl branch another molecule is reduced to carbon monoxide by an enzyme with nickel and iron. A second enzyme with nickel joins the methyl, the carbon monoxide and coenzyme A into acetyl-CoA, from which the cell obtains acetate and ATP, in the case of acetogens, or pyruvate, the starting point for building sugars and amino acids. The overall reaction of acetogens,

$$\begin{aligned}&4\,\mathrm{H_2}+2\,\mathrm{CO_2}\\&\longrightarrow\mathrm{CH_3COO^-}+\mathrm{H^+}+2\,\mathrm{H_2O},\end{aligned}$$

has $\Delta G^{\circ\prime}\simeq-95\un{kJ/mol}$, less than methanogenesis. Acetogens therefore need more hydrogen than methanogens, and where the two groups compete methanogens usually win.

::: figura acetilcoa
{"w":730,"h":265,"items":[{"t":"rect","p":[20,30,120,40],"c":"body","r":4},{"t":"poly","pts":[[20,30],[140,30],[140,70],[20,70]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[80,54],"s":"CO₂","c":"force2","size":11},{"t":"rect","p":[20,150,120,40],"c":"body","r":4},{"t":"poly","pts":[[20,150],[140,150],[140,190],[20,190]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[80,174],"s":"CO₂","c":"force2","size":11},{"t":"rect","p":[200,30,160,40],"c":"body","r":4},{"t":"poly","pts":[[200,30],[360,30],[360,70],[200,70]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[280,54],"s":"formate → methyl","c":"force3","size":11},{"t":"rect","p":[200,150,160,40],"c":"body","r":4},{"t":"poly","pts":[[200,150],[360,150],[360,190],[200,190]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[280,174],"s":"carbon monoxide","c":"force3","size":11},{"t":"arrow","p":[142,50,198,50],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[142,170,198,170],"c":"ax","w":1.6,"head":8},{"t":"text","p":[280,22],"s":"methyl branch","c":"muted","size":11},{"t":"text","p":[280,208],"s":"carbonyl branch","c":"muted","size":11},{"t":"rect","p":[420,90,150,40],"c":"body","r":4},{"t":"poly","pts":[[420,90],[570,90],[570,130],[420,130]],"close":true,"c":"force","w":1.6},{"t":"text","p":[495,114],"s":"acetyl-CoA","c":"force","size":11},{"t":"arrow","p":[362,56,430,92],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[362,164,430,128],"c":"ax","w":1.6,"head":8},{"t":"rect","p":[600,30,110,40],"c":"body","r":4},{"t":"poly","pts":[[600,30],[710,30],[710,70],[600,70]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[655,54],"s":"acetate + ATP","c":"force4","size":11},{"t":"rect","p":[600,150,110,40],"c":"body","r":4},{"t":"poly","pts":[[600,150],[710,150],[710,190],[600,190]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[655,174],"s":"pyruvate","c":"force4","size":11},{"t":"arrow","p":[572,100,598,60],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[572,120,598,160],"c":"ax","w":1.6,"head":8},{"t":"text","p":[655,212],"s":"towards sugars","c":"muted","size":10},{"t":"text","p":[655,224],"s":"and amino acids","c":"muted","size":10},{"t":"text","p":[365,252],"s":"electrons from H₂; catalysts with Fe, Ni, Co, Mo or W","c":"force","size":11}]}
---
The acetyl-CoA pathway, simplified. Two molecules of carbon dioxide follow two branches, one that reduces them to a methyl group and one to carbon monoxide; the electrons come from hydrogen, and the catalysts contain transition metals. The acetyl-CoA that results supplies acetate and ATP or pyruvate, from which the other synthetic pathways start.
:::

In 2016 the group of William Martin in Düsseldorf searched the genomes of bacteria and archaea for the families of proteins that, from the shape of their genealogical trees, probably go back to the last universal common ancestor, called **LUCA**. Among about $286{,}000$ families it found $355$. Their functions describe an anaerobic organism, which fixed carbon dioxide with the acetyl-CoA pathway, depended on hydrogen, used many enzymes with iron, sulfur and nickel, and probably lived at high temperature: a plausible inhabitant of a hydrothermal vent. The method and the conclusions are debated, and the chapter [The universal tree and LUCA](unit:biology-15) presents the most recent estimates.

Experiments on minerals have brought chemistry and biology closer. In 2018 the group of Joseph Moran in Strasbourg showed that metallic iron, nickel and cobalt reduce carbon dioxide to acetate and pyruvate in water, at concentrations close to millimolar, and in 2020 Martina Preiner and co-workers obtained formate, acetate and pyruvate from hydrogen and carbon dioxide overnight at $100\,^\circ\mathrm C$, with three minerals present in alkaline vents: greigite $\mathrm{Fe_3S_4}$, magnetite $\mathrm{Fe_3O_4}$ and awaruite $\mathrm{Ni_3Fe}$. Without any enzyme, the minerals reproduce the main products of the acetyl-CoA pathway. The same Strasbourg group, in 2019, showed that iron ions favour a network of reactions between glyoxylic acid and pyruvic acid that produces many of the intermediates of the Krebs cycle, the central cycle of the metabolism of cells that respire.

## Soup or vent? {#confronto}

The hydrothermal origin of life has convinced supporters and equally convinced critics, and the comparison with the prebiotic soup of the chapter [Miller-Urey and prebiotic synthesis](unit:biology-07) brings out the weak points of both hypotheses.

The main problem of the vents is water. The bonds that join amino acids in proteins and nucleotides in nucleic acids form with the loss of a water molecule, and in water they tend to be hydrolysed; at the temperatures of hydrothermal fluids hydrolysis is faster, and RNA in particular degrades quickly. On the sea floor there are no cycles of dry and wet that concentrate the monomers and favour their joining, and there is no ultraviolet light to feed cyanosulfidic chemistry. The supporters answer that the pores of the chimneys concentrate the molecules: a temperature gradient across a thin crack pushes charged molecules towards the cold part, through an effect called thermophoresis, and in 2007 a group in Munich showed in the laboratory that pores with thermal gradients accumulate nucleotides and small nucleic acids by many orders of magnitude.

The main problem of the soup is energy. An ocean or a pool that receives ready-made molecules offers no continuous source of chemical energy to make them react, and life, as the chemiosmotic theory shows, seems built around gradients and redox reactions more than around the consumption of pre-existing organic molecules. An intermediate hypothesis, supported by Bruce Damer and David Deamer, places the origin of life in hydrothermal springs on land, volcanic hot pools similar to those of Yellowstone or Iceland, where cycles of dry and wet and geothermal energy coexist, and where lipid membranes form easily.

The hypotheses are not entirely mutually exclusive. The different stages of the origin of life, the synthesis of the building blocks, their accumulation, the formation of polymers and membranes, the birth of a metabolism and of a genetic system, may have taken place in different environments, connected by the circulation of water and by the geology of an active planet. Membranes and protocells are the subject of the chapter [Membranes and protocells](unit:biology-03); polymers able to copy themselves, of the chapter [The RNA world](unit:biology-10).

## Vents on other worlds {#altri-mondi}

The astrobiological interest in hydrothermal vents comes from a simple consideration. Wherever a liquid ocean is in contact with rocks rich in olivine, serpentinisation produces hydrogen and alkalinity, and carbon dioxide can become food for methanogens. Neither the light of a star nor an atmosphere is needed.

In October 2015 the Cassini probe flew at low altitude through the plumes of vapour and ice that come out of the fractures at the south pole of Enceladus, the small satellite of Saturn that hides an ocean under its crust of ice. The mass spectrometer measured in the gas of the plumes molecular hydrogen, between $0.4$ and $1.4\%$ by volume, together with carbon dioxide, between $0.3$ and $0.8\%$. In 2017 Hunter Waite and co-workers concluded that the hydrogen probably comes from reactions between the water and the rocks of the core, and that in the ocean methanogenesis would release between $50$ and $120\un{kJ}$ per mole of methane, for an ocean pH between $9$ and $11$: from two and a half times to six times the minimum energy that a methanogen on Earth manages to use. Two years earlier the analysis of tiny grains of silica collected by Cassini in Saturn’s E ring, fed by the plumes, had indicated reactions between water and rock at temperatures of at least $90\,^\circ\mathrm C$. The details are in the chapter [Enceladus and its plumes](unit:biology-29).

Under the ice of Europa too, the satellite of Jupiter, there is an ocean in contact with a rocky floor, and models predict that serpentinisation produces hydrogen there. The Europa Clipper probe, which left in October 2024, will study the crust and the ocean of Europa from 2030; the chapter [Europa and the oceans under the ice](unit:biology-28) describes its goals. Available chemical energy and habitability are different things from the presence of life: an ocean can offer everything that a methanogen needs and stay sterile, if life never began there. This is why the measurements of the chemistry of these oceans should be read as estimates of habitability, and the search for traces of life requires different indicators, discussed in the chapter [Biosignatures and false positives](unit:biology-33).

## An experiment: the chemical garden {#esperienza}

A classic experiment of school chemistry reproduces in a jar the growth of chimneys and the formation of mineral walls that separate two solutions of different pH. Crystals of a metal salt immersed in a solution of sodium silicate become covered with a membrane of silicate and hydroxide of the metal; water enters by osmosis, the membrane breaks, and the jet of acidic solution that comes out precipitates in contact with the silicate, building a tube that grows upwards. This is the so-called **chemical garden**, studied for over three centuries and used today as a laboratory model of hydrothermal chimneys.

::: metodo Mineral tubes in a jar
**Materials.** Sodium silicate in solution, also called water glass, available from hardware shops or chemical suppliers; tap water; a few crystals of calcium chloride, sold as moisture-absorbing salt, and of iron sulfate, sold as lawn fertiliser; a transparent glass jar; plastic tweezers; pH indicator papers; gloves and safety goggles.

**Procedure.** In the jar dilute one part of sodium silicate with three parts of water, stir and leave to stand until the solution is clear. With the tweezers drop a few crystals of each salt onto the bottom, spaced apart, then leave the jar still. Observe for an hour, taking a photograph every ten minutes, and then again after a day.

**Analysis.** Describe the shape, the colour and the rate of growth of the tubes of the two salts. With a straw carefully take a drop of the solution near a tube and a drop far away, and measure their pH with the papers. Explain why the external solution is strongly basic and why the liquid inside the tubes, which contains the metal salt, is more acidic. Compare with an alkaline chimney, in which the basic fluid is inside and the sea water outside.

**Safety.** Sodium silicate is strongly basic and irritates the skin and the eyes: use gloves and goggles, and wash immediately with plenty of water in case of contact. Iron sulfate is harmful if swallowed. Carry out the experiment under the supervision of a teacher or an adult, and dispose of the solutions according to the instructions on the labels.
:::

The tubes of a chemical garden are made of metal silicates and hydroxides, and their walls are porous and charged. In 2015 Laura Barge and an international group collected in a review the results on these systems, which they call chemobrionics: in the versions with iron sulfides and hydroxides the walls maintain differences in pH and electric potential between the two solutions and can generate small electric currents. They are useful systems for testing in the laboratory the hypotheses on alkaline vents.

## Common mistakes {#errori}

::: errore Thinking that all hydrothermal vents are as hot as black smokers
Black smokers exceed $350\,^\circ\mathrm C$, while alkaline chimneys such as Lost City emit fluids between less than $40$ and about $90\,^\circ\mathrm C$. It is the latter, lukewarm, basic and rich in hydrogen, that are the main candidates for the environment of the origin of life.
:::

::: errore Judging a reaction by the standard value alone
Methanogenesis has $\Delta G^\circ\simeq-131\un{kJ/mol}$, and yet, with methane and carbon dioxide at the same pressure and $2\times10^{-6}\un{bar}$ of hydrogen, it stops supplying energy. What counts is $\Delta G=\Delta G^\circ+RT\ln Q$, which depends on the fourth power of the hydrogen pressure.
:::

::: errore Believing that more heat always means more energy for life
Heat speeds up reactions; for syntheses that decrease the entropy, such as methanogenesis, it makes $\Delta G$ less negative, however, and it decomposes organic molecules. In the same conditions, at $100\,^\circ\mathrm C$ and with $10^{-4}\un{bar}$ of hydrogen, methanogenesis is already unfavourable.
:::

::: errore Considering modern chemosynthesis independent of the Sun
The bacteria of tube worms oxidise hydrogen sulfide with oxygen, produced by photosynthesis at the surface. Only metabolisms without oxygen, such as methanogenesis and acetogenesis, can work in a world without light.
:::

::: errore Thinking that a pH gradient supplies energy by itself
A gradient is dissipated as heat if the protons cross the wall without a mechanism that couples them to a reaction. In cells the coupling is ATP synthase; in the vents a conducting wall that transfers electrons between two environments at different pH is hypothesised.
:::

## Summary {#sintesi}

::: sintesi In short
- Submarine hydrothermal vents, discovered in 1977, host ecosystems based on chemosynthesis. Black smokers emit acidic fluids at $350$–$400\,^\circ\mathrm C$ rich in metals and sulfides; alkaline chimneys such as Lost City emit fluids at $40$–$90\,^\circ\mathrm C$, with a pH between $9$ and $11$, rich in hydrogen and methane.
- The serpentinisation of olivine produces serpentine, brucite, magnetite and hydrogen; in the reaction of fayalite three moles of iron silicate produce two moles of hydrogen.
- Chemoautotrophs obtain energy from redox reactions between inorganic substances; without oxygen the acceptor can be carbon dioxide, as in methanogenesis and acetogenesis.
- Methanogenesis has $\Delta G^\circ\simeq-130.6\un{kJ/mol}$ at $25\,^\circ\mathrm C$; with $Q=p_\mathrm{CH_4}/(p_\mathrm{CO_2}p_\mathrm{H_2}^4)$ every factor of ten less in hydrogen increases $\Delta G$ by about $22.8\un{kJ/mol}$. A cell uses reactions that release at least $10$–$20\un{kJ/mol}$.
- Methanogenesis decreases the entropy, and temperature makes it less favourable: with little hydrogen it stops supplying energy already below $100\,^\circ\mathrm C$.
- The hypothesis of the iron-sulfur world places the first metabolisms on the surfaces of sulfides; the hypothesis of alkaline vents exploits the natural pH gradients, worth $5.71\un{kJ/mol}$ per pH unit at $25\,^\circ\mathrm C$, like those that cells use to produce ATP.
- The acetyl-CoA pathway fixes carbon dioxide with hydrogen while releasing energy; iron and nickel minerals reproduce its products without enzymes, and the proteins attributed to LUCA suggest an anaerobic ancestor that depended on hydrogen.
- Hydrolysis and dilution remain the main problems of the hydrothermal origin; the hydrogen in the plumes of Enceladus shows that similar oceans exist elsewhere too.
:::

## Glossary {#glossario}

- **Electron acceptor**: substance that is reduced in a reaction that supplies energy, such as oxygen or carbon dioxide.
- **Acetogenesis**: production of acetic acid from hydrogen and carbon dioxide by some bacteria.
- **Alkaline chimney**: hydrothermal vent fed by serpentinisation, with lukewarm, basic, hydrogen-rich fluids.
- **Chemoautotroph**: organism that obtains energy from reactions between inorganic substances and carbon from carbon dioxide.
- **Iron-sulfur cluster**: group of iron and sulfur atoms bound to a protein, which transfers electrons or catalyses reactions.
- **Electron donor**: substance that is oxidised in a reaction that supplies energy, such as hydrogen or hydrogen sulfide.
- **Proton-motive force**: energy of a proton gradient across a membrane, expressed as a voltage.
- **Black smoker**: hydrothermal vent fed by magma, with acidic fluids at hundreds of degrees that deposit metal sulfides.
- **LUCA**: last universal common ancestor of all present-day living things.
- **Methanogenesis**: production of methane by some archaea, for example from the reduction of carbon dioxide with hydrogen.
- **Peridotite**: rock of the Earth’s mantle composed mainly of olivine.
- **Serpentinisation**: transformation of olivine into serpentine in contact with water, which releases hydrogen and makes the fluid basic.
- **Syntrophy**: metabolic partnership in which one organism makes the reaction of another possible by consuming one of its products.
- **Chemiosmotic theory**: explanation of the synthesis of ATP through a proton gradient across a membrane.
- **Thermophoresis**: movement of dissolved molecules caused by a temperature gradient.
- **Acetyl-CoA pathway**: carbon fixation pathway that produces acetyl-coenzyme A from carbon dioxide and hydrogen.

## Exercises {#esercizi}

::: esercizio Two vents compared [base]
One vent emits a fluid at $70\,^\circ\mathrm C$ with pH $10$, rich in hydrogen and poor in metals, and builds white chimneys; another emits a fluid at $360\,^\circ\mathrm C$ with pH $3$ that turns black in contact with the water. Classify the two vents and indicate for each the source of heat and the reaction that determines its chemistry.
>>> soluzione
The first is an alkaline chimney: the heat comes largely from the reactions themselves and from the rocks of the mantle, and the chemistry is dominated by the serpentinisation of olivine, which produces hydrogen and alkalinity; the chimneys are made of calcium carbonate. The second is a black smoker: the heat comes from the magma, the acidic fluid has dissolved metals from the basalt, and the black is due to the metal sulfides that precipitate when the fluid cools.
:::

::: esercizio The pressure on the sea floor [base]
Calculate the pressure at a depth of $2000\un{m}$ in sea water of density $1025\un{kg/m^3}$, adding atmospheric pressure. Knowing that at $200\un{bar}$ pure water boils at about $366\,^\circ\mathrm C$, say whether a fluid at $350\,^\circ\mathrm C$ boils on coming out of the sea floor.
>>> soluzione
The hydrostatic pressure is

$$\begin{aligned}\rho gh&=1025\cdot9.81\cdot2000\un{Pa}\\&\simeq2.01\times10^7\un{Pa};\end{aligned}$$

adding $1.0\times10^5\un{Pa}$ we obtain about $2.02\times10^7\un{Pa}$, that is, about $202\un{bar}$. The fluid at $350\,^\circ\mathrm C$ is below the boiling temperature at that pressure, and stays liquid.
:::

::: esercizio The electrons of serpentinisation [base]
Check that the reaction

$$\begin{aligned}&3\,\mathrm{Fe_2SiO_4}+2\,\mathrm{H_2O}\\&\longrightarrow2\,\mathrm{Fe_3O_4}+3\,\mathrm{SiO_2}+2\,\mathrm{H_2}\end{aligned}$$

is balanced in atoms and in electrons. In magnetite two iron atoms out of three have oxidation number $+3$.
>>> soluzione
Atoms: iron $6=6$, silicon $3=3$, oxygen $12+2=8+6$, hydrogen $4=4$. Electrons: in fayalite the six iron atoms are $\mathrm{Fe^{2+}}$; in the two units of magnetite four become $\mathrm{Fe^{3+}}$ and two remain $\mathrm{Fe^{2+}}$. The iron therefore gives up four electrons, which reduce four hydrogen ions of the water to two molecules of $\mathrm{H_2}$.
:::

::: esercizio Who gives and who receives [base]
Indicate the electron donor and acceptor in the following reactions:

$$\begin{aligned}&\mathrm{H_2S}+2\,\mathrm{O_2}\longrightarrow\mathrm{SO_4^{2-}}+2\,\mathrm{H^+},\\&\mathrm{CO_2}+4\,\mathrm{H_2}\longrightarrow\mathrm{CH_4}+2\,\mathrm{H_2O},\\&4\,\mathrm{Fe^{2+}}+\mathrm{O_2}+4\,\mathrm{H^+}\\&\quad\longrightarrow4\,\mathrm{Fe^{3+}}+2\,\mathrm{H_2O}.\end{aligned}$$

Which of the three can take place in a world without oxygen?
>>> soluzione
In the first the donor is hydrogen sulfide, whose sulfur passes from $-2$ to $+6$, and the acceptor is oxygen. In the second the donor is hydrogen and the acceptor carbon dioxide, whose carbon passes from $+4$ to $-4$. In the third the donor is ferrous iron and the acceptor oxygen. Only the second, methanogenesis, can take place without oxygen.
:::

::: esercizio A factor of ten in hydrogen [base]
Calculate $RT\ln10$ at $25\,^\circ\mathrm C$ and by how much the Gibbs energy of methanogenesis changes if the hydrogen pressure decreases tenfold, the other pressures being equal.
>>> soluzione
The factor is

$$\begin{aligned}RT\ln10&=8.314\cdot298.15\cdot2.303\un{J/mol}\\&\simeq5.71\un{kJ/mol}.\end{aligned}$$

Hydrogen appears to the fourth power in the denominator of $Q$, and $\Delta G$ increases by $4\cdot5.71\simeq22.8\un{kJ/mol}$, becoming less negative.
:::

::: esercizio The energy of a gradient [base]
Between two solutions there is a difference of three pH units, without a difference in electric potential. How much energy is released by one mole of protons passing from the acidic side to the basic one at $25\,^\circ\mathrm C$? To what voltage does it correspond?
>>> soluzione
There are released $3\cdot5.71\simeq17.1\un{kJ/mol}$. Divided by the Faraday constant, the energy corresponds to about $0.18\un{V}$, that is, $59\un{mV}$ per pH unit.
:::

::: esercizio From enthalpies and entropies [medio]
For methanogenesis $\mathrm{CO_2}+4\,\mathrm{H_2}\longrightarrow\mathrm{CH_4}+2\,\mathrm{H_2O(l)}$ use the standard data: $\Delta_fH^\circ$ in kJ/mol, $-393.5$ for $\mathrm{CO_2}$, $-74.8$ for $\mathrm{CH_4}$, $-285.8$ for water; $S^\circ$ in J/(mol·K), $213.7$ for $\mathrm{CO_2}$, $130.7$ for $\mathrm{H_2}$, $186.3$ for $\mathrm{CH_4}$, $69.9$ for water. Calculate $\Delta H^\circ$, $\Delta S^\circ$ and $\Delta G^\circ$ at $25\,^\circ\mathrm C$.
>>> soluzione
The enthalpy of reaction is

$$\begin{aligned}\Delta H^\circ&=-74.8-571.6+393.5\\&=-252.9\un{kJ/mol},\end{aligned}$$

and the entropy decreases:

$$\begin{aligned}\Delta S^\circ&=186.3+139.8-213.7-522.8\\&=-410.4\un{J/(mol\,K)}.\end{aligned}$$

Hence

$$\begin{aligned}\Delta G^\circ&=-252.9+298.15\cdot0.4104\\&\simeq-130.5\un{kJ/mol},\end{aligned}$$

in agreement, within the rounding of the data, with the value $-130.6\un{kJ/mol}$ obtained from the Gibbs energies of formation.
:::

::: esercizio The hydrogen threshold [medio]
At $25\,^\circ\mathrm C$, for what hydrogen pressure does methanogenesis release exactly $20\un{kJ/mol}$, if methane and carbon dioxide have the same pressure? And if methane has a pressure a hundred times lower than that of carbon dioxide?
>>> soluzione
In the first case

$$\begin{aligned}\log_{10}p_\mathrm{H_2}&=\frac{-130.6+20}{22.83}\\&\simeq-4.84,\end{aligned}$$

that is, about $1.4\times10^{-5}\un{bar}$. In the second case the term in the ratio is $5.71\cdot(-2)=-11.4\un{kJ/mol}$, and

$$\begin{aligned}\log_{10}p_\mathrm{H_2}&=\frac{-130.6-11.4+20}{22.83}\\&\simeq-5.34,\end{aligned}$$

that is, about $4.5\times10^{-6}\un{bar}$: removing the product lowers the threshold.
:::

::: esercizio Dissolved hydrogen [medio]
A fluid contains $1.5\un{mmol}$ of hydrogen per litre. Using Henry’s law with $0.78\un{mmol/(L\,bar)}$, find the equivalent hydrogen pressure and the Gibbs energy of methanogenesis at $25\,^\circ\mathrm C$, with methane and carbon dioxide at the same pressure.
>>> soluzione
The equivalent pressure is $1.5/0.78\simeq1.9\un{bar}$, with $\log_{10}1.92\simeq0.28$. Then

$$\begin{aligned}\Delta G&\simeq-130.6-22.83\cdot0.28\\&\simeq-137\un{kJ/mol}.\end{aligned}$$

A fluid like those of Lost City offers methanogens more energy than standard conditions. The calculation neglects the actual temperature and pressure of the fluid, which change both the solubility and $\Delta G^\circ$.
:::

::: esercizio Pyrite as a source of energy [medio]
Calculate $\Delta G^\circ$ of the reaction $\mathrm{FeS}+\mathrm{H_2S}\longrightarrow\mathrm{FeS_2}+\mathrm{H_2}$ with the Gibbs energies of formation $-100.4$, $-27.8$ and $-166.9\un{kJ/mol}$ for iron sulfide, dissolved hydrogen sulfide and pyrite. How many grams of hydrogen can $1\un{kg}$ of iron sulfide produce?
>>> soluzione
The Gibbs energy of reaction is

$$\begin{aligned}\Delta G^\circ&=-166.9-(-100.4-27.8)\\&=-38.7\un{kJ/mol}.\end{aligned}$$

The molar mass of iron sulfide is $55.85+32.06=87.91\un{g/mol}$: one kilogram contains $11.4\un{mol}$, which produce as many moles of hydrogen, that is,

$$11.4\cdot2.016\un{g}\simeq22.9\un{g}.$$
:::

::: esercizio Hydrogen from a stone [medio]
How much hydrogen is produced, according to the reaction of fayalite, by the complete serpentinisation of $1\un{kg}$ of fayalite, $\mathrm{Fe_2SiO_4}$? Express the result in moles, in grams and in litres at $0\,^\circ\mathrm C$ and $1\un{bar}$, where one mole of gas occupies $22.7\un{L}$.
>>> soluzione
The molar mass of fayalite is

$$\begin{aligned}M&=2\cdot55.85+28.09+4\cdot16.00\\&\simeq203.8\un{g/mol},\end{aligned}$$

and one kilogram contains $4.91\un{mol}$. For every three moles of fayalite two moles of hydrogen form: $4.91\cdot2/3\simeq3.27\un{mol}$, that is, about $6.6\un{g}$ and $3.27\cdot22.7\simeq74\un{L}$.
:::

::: esercizio Protons for one ATP [medio]
A gradient between pH $6.5$ and pH $10$ and, alternatively, a proton-motive force of $180\un{mV}$: how much energy does one mole of protons supply in each case, at $25\,^\circ\mathrm C$? How many protons are needed at the least to synthesise one mole of ATP, if the synthesis requires $50\un{kJ/mol}$?
>>> soluzione
In the first case $3.5\cdot5.71\simeq20.0\un{kJ/mol}$; in the second $96{,}485\cdot0.180\un{J/mol}\simeq17.4\un{kJ/mol}$. The moles of protons needed are respectively $50/20.0=2.5$ and $50/17.4\simeq2.9$, so at least three protons for every ATP, in agreement with the way ATP synthase works.
:::

::: esercizio The inversion temperature [avanzato]
With $\Delta H^\circ=-253.0\un{kJ/mol}$ and $\Delta S^\circ=-410.4\un{J/(mol\,K)}$, assumed constant, find the temperature at which methanogenesis stops supplying energy with all the gases at $1\un{bar}$, and that with $p_\mathrm{H_2}=10^{-2}\un{bar}$ and methane and carbon dioxide at the same pressure.
>>> soluzione
With the gases at $1\un{bar}$

$$T=\frac{\Delta H^\circ}{\Delta S^\circ}=\frac{253{,}000}{410.4}\simeq616\un{K},$$

about $343\,^\circ\mathrm C$. With $p_\mathrm{H_2}=10^{-2}\un{bar}$ the term $8RT\ln10$ is added:

$$\begin{aligned}0&=\Delta H^\circ-T\,(\Delta S^\circ-8R\ln10),\\T&=\frac{253{,}000}{410.4+153.2}\simeq449\un{K},\end{aligned}$$

about $176\,^\circ\mathrm C$.
:::

::: esercizio A methanogen at a hundred degrees [avanzato]
At $100\,^\circ\mathrm C$, with the data of the previous exercise and methane and carbon dioxide at the same pressure, calculate $\Delta G$ of methanogenesis for $p_\mathrm{H_2}=10^{-4}\un{bar}$ and the hydrogen pressure needed to obtain $-20\un{kJ/mol}$. Compare with the value at $25\,^\circ\mathrm C$, about $1.4\times10^{-5}\un{bar}$.
>>> soluzione
At $373.15\un{K}$ we have $\Delta G^\circ\simeq-99.9\un{kJ/mol}$ and $RT\ln10\simeq7.14\un{kJ/mol}$. With $10^{-4}\un{bar}$:

$$\begin{aligned}\Delta G&\simeq-99.9+16\cdot7.14\\&\simeq+14.4\un{kJ/mol},\end{aligned}$$

and the reaction is unfavourable. For $-20\un{kJ/mol}$ we need

$$\begin{aligned}\log_{10}p_\mathrm{H_2}&=\frac{-99.9+20}{4\cdot7.14}\\&\simeq-2.79,\end{aligned}$$

that is, about $1.6\times10^{-3}\un{bar}$, more than a hundred times the threshold at $25\,^\circ\mathrm C$.
:::

::: esercizio Acetogens against methanogens [avanzato]
Acetogenesis

$$\begin{aligned}&4\,\mathrm{H_2}+2\,\mathrm{CO_2}\\&\longrightarrow\mathrm{CH_3COO^-}+\mathrm{H^+}+2\,\mathrm{H_2O}\end{aligned}$$

has $\Delta G^{\circ\prime}\simeq-95\un{kJ/mol}$ at $25\,^\circ\mathrm C$. Keeping the other substances in the standard state, calculate $\Delta G$ for $p_\mathrm{H_2}=10^{-4}\un{bar}$ and the hydrogen pressure at which acetogenesis releases $20\un{kJ/mol}$. Who wins the competition for hydrogen?
>>> soluzione
Here too hydrogen appears to the fourth power: $\Delta G\simeq-95+16\cdot5.71\simeq-3.7\un{kJ/mol}$, almost zero. The threshold is

$$\begin{aligned}\log_{10}p_\mathrm{H_2}&=\frac{-95+20}{22.83}\\&\simeq-3.28,\end{aligned}$$

that is, about $5\times10^{-4}\un{bar}$, about thirty-six times the threshold of methanogens. Methanogens can lower hydrogen below the level useful to acetogens, and they win the competition.
:::

::: esercizio The quotient works for another [avanzato]
Fermentation

$$\begin{aligned}&\mathrm{C_2H_5OH}+\mathrm{H_2O}\\&\longrightarrow\mathrm{CH_3COO^-}+\mathrm{H^+}+2\,\mathrm{H_2}\end{aligned}$$

has $\Delta G^{\circ\prime}\simeq+9.6\un{kJ/mol}$. Calculate $\Delta G$ at $25\,^\circ\mathrm C$ when a neighbouring methanogen maintains $p_\mathrm{H_2}=10^{-4}\un{bar}$, with the other substances in the standard state, and explain the meaning of the result.
>>> soluzione
Hydrogen is a product and appears squared in the numerator of $Q$:

$$\begin{aligned}\Delta G&\simeq9.6+2\cdot5.71\cdot(-4)\\&\simeq-36\un{kJ/mol}.\end{aligned}$$

On its own the fermentation is unfavourable; with the methanogen consuming the hydrogen it releases enough energy to sustain the bacterium that carries it out. It is a syntrophy: each of the two organisms lives thanks to the other.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §8.7 (surface metabolism), §8.8 (geothermal vents) and §9.4 (energy sources of autotrophs), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, Case 1 (the first cell), §6.5 (metals and prebiotic catalysis), §7.4–7.6 (Krebs cycle, transport chain and proton gradient, anaerobic metabolism and first cells), §26.2 (chemoautotrophy and hydrothermal vents) and §26.5 (methanogenic and hyperthermophilic archaea). Some data in the two textbooks have been corrected with the primary sources: the first vents were discovered in 1977, magnetite has the formula $\mathrm{Fe_3O_4}$, and the strain of *Methanopyrus kandleri* grown at $122\,^\circ\mathrm C$ comes from the Central Indian Ridge.

1. J. B. Corliss and co-workers, *Science* 203, 1073 (1979): the Galápagos vents; F. N. Spiess and co-workers, *Science* 207, 1421 (1980): the black smokers at $21^\circ$ north.
2. C. M. Cavanaugh and co-workers, *Science* 213, 340 (1981): the chemoautotrophic symbionts of *Riftia pachyptila*.
3. D. S. Kelley and co-workers, *Nature* 412, 145 (2001) and *Science* 307, 1428 (2005): the Lost City hydrothermal field.
4. K. Takai and co-workers, *PNAS* 105, 10949 (2008): growth of *Methanopyrus kandleri* at $122\,^\circ\mathrm C$.
5. J. L. Bischoff, R. J. Rosenbauer, *Geochimica et Cosmochimica Acta* 52, 2121 (1988): critical point of sea water; boiling temperature of water from the IAPWS-IF97 tables.
6. J. Krissansen-Totton, G. N. Arney, D. C. Catling, *PNAS* 115, 4105 (2018): pH of the primitive ocean.
7. D. D. Wagman and co-workers, *Journal of Physical and Chemical Reference Data* 11, suppl. 2 (1982): standard thermodynamic quantities; R. Sander, *Atmospheric Chemistry and Physics* 15, 4399 (2015): Henry’s constants.
8. R. K. Thauer, K. Jungermann, K. Decker, *Bacteriological Reviews* 41, 100 (1977): energetics of anaerobic chemoautotrophs, reduction potentials, methanogenesis, acetogenesis and ethanol fermentation.
9. B. Schink, *Microbiology and Molecular Biology Reviews* 61, 262 (1997): minimum energy and syntrophies; T. M. Hoehler and co-workers, *FEMS Microbiology Ecology* 38, 33 (2001): minimum energies observed in sediments.
10. D. R. Lovley, S. Goodwin, *Geochimica et Cosmochimica Acta* 52, 2993 (1988): hydrogen concentrations in sediments.
11. T. M. McCollom, E. L. Shock, *Geochimica et Cosmochimica Acta* 61, 4375 (1997): energy for chemoautotrophs in the mixing zones.
12. G. Wächtershäuser, *Systematic and Applied Microbiology* 10, 207 (1988); E. Drobner and co-workers, *Nature* 346, 742 (1990); C. Huber, G. Wächtershäuser, *Science* 276, 245 (1997): the iron-sulfur world.
13. A. G. Cairns-Smith, *Genetic Takeover and the Mineral Origins of Life*, Cambridge University Press, 1982.
14. A. D. Keefe, S. L. Miller, G. McDonald, J. Bada, *PNAS* 92, 11904 (1995): negative test of the reduction of carbon dioxide with iron sulfide.
15. P. Mitchell, *Nature* 191, 144 (1961): the chemiosmotic theory.
16. M. J. Russell, A. J. Hall, *Journal of the Geological Society* 154, 377 (1997); W. Martin, M. J. Russell, *Philosophical Transactions of the Royal Society B* 362, 1887 (2007); N. Lane, W. F. Martin, *Cell* 151, 1406 (2012): the hypothesis of alkaline vents and natural gradients.
17. R. Hudson and co-workers, *PNAS* 117, 22873 (2020): reduction of carbon dioxide driven by a pH gradient.
18. M. C. Weiss and co-workers, *Nature Microbiology* 1, 16116 (2016): physiology and environment of LUCA.
19. S. J. Varma and co-workers, *Nature Ecology & Evolution* 2, 1019 (2018); M. Preiner and co-workers, *Nature Ecology & Evolution* 4, 534 (2020); K. B. Muchowska and co-workers, *Nature* 569, 104 (2019): carbon fixation and metabolic networks on metals and minerals.
20. P. Baaske and co-workers, *PNAS* 104, 9346 (2007): accumulation of nucleotides by thermophoresis in pores.
21. B. Damer, D. Deamer, *Astrobiology* 20, 429 (2020): the hypothesis of hot springs on land.
22. J. H. Waite and co-workers, *Science* 356, 155 (2017): hydrogen in the plumes of Enceladus; H.-W. Hsu and co-workers, *Nature* 519, 207 (2015): hydrothermal activity in the core of Enceladus.
23. L. M. Barge and co-workers, *Chemical Reviews* 115, 8652 (2015): chemical gardens and chemobrionics.
24. Constants: $R$ and $F$ from the CODATA 2022 values.
