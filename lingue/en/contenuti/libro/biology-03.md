---
unit: biology-03
titolo: Membranes and protocells
sottotitolo: How lifeless molecules build a boundary, and how that boundary becomes a cell
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §9.1, 9.2; J. R. Morris et al., Biology: How Life Works, 2nd ed., §5.1, 5.2, 26.1
---

## Before you start {#apertura}

A drop of oil poured into a glass of water stays separate and floats. A few drops of washing-up liquid change the scene: the oil divides into tiny droplets, the water turns cloudy and, on shaking, a foam of very thin bubbles appears. In a pool left by the tide, on the bank of a hot spring or in a sealed bag of soap, molecules that nobody has designed arrange themselves into films, spheres and little sacs. The phenomenon is so common that we usually take no notice of it.

For biology, and above all for astrobiology, that phenomenon is one of the starting points. Every known organism is made of cells, and every cell is bounded by a **membrane**, a film a few nanometres thick that separates a chemically organised inside from an indifferent outside. Before the proteins that make modern cells work, before the genes that describe them, something had to hold together the molecules that would give rise to life. This chapter follows the story of that boundary: how it forms by itself, what it is made of, what it lets through and what it holds back, how a fatty acid vesicle can grow and divide, and what a vesicle lacks to become a cell.

::: obiettivi
- explain why amphiphilic molecules aggregate spontaneously in water and predict, from their shape, whether they form micelles or bilayers;
- use the concept of critical aggregation concentration and its link with the length of the chains;
- describe the structure of the modern membrane, its fluidity and the differences between the membranes of bacteria and those of archaea;
- calculate fluxes and crossing times through a membrane with Fick’s law and the permeability coefficients;
- calculate osmotic pressures, equilibrium potentials and changes in Gibbs energy for the transport of ions;
- describe the experiments on fatty acid vesicles as models of protocells: formation, growth, division, competition;
- discuss in which environments of the early Earth, and of other bodies of the solar system, the first membranes could form.
:::

The chapter assumes the ideas of polarity and intermolecular forces from the chapter [Intermolecular forces](unit:chemistry-09), the molar concentration of the chapter [Solutions and concentration](unit:chemistry-12) and the Gibbs energy of the chapter [Thermochemistry and calorimetry](unit:chemistry-16). The sizes of cells and the ratio between surface and volume are treated in [Cells, scale and surface](unit:biology-02); the question of what distinguishes a living system from an inert one is the subject of [What life is](unit:biology-01). The molecules that a protocell should contain and copy are the topic of [The RNA world](unit:biology-10).

## Why life needs a boundary {#confine}

In 1665 Robert Hooke looked at thin slices of cork under the microscope and recognised a pattern of small cavities, which he called *cells*. Almost two centuries later Matthias Schleiden, Theodor Schwann and Rudolf Virchow turned those observations into the **cell theory**: all organisms are made of cells, the cell is the fundamental unit of life, every cell arises from a pre-existing cell. The last statement poses an evident problem at the origin of life. If every cell comes from another cell, the first must have arisen in another way, from matter that was not a cell.

The boundary serves at least three purposes, and each explains why life, as we know it, cannot do without one.

The first is **concentration**. Chemical reactions go faster when the reactants are concentrated, and a useful molecule produced in an ocean is dispersed in an enormous volume. Inside a closed compartment the molecules produced stay close to those that produced them, and the following reactions can take place.

The second is **identity**. A set of molecules able to copy itself, if it is free in solution, shares its products with all its neighbours, including those that contribute nothing. When the system is enclosed in a compartment, the advantages of a better molecule stay with its owner. This is the condition for natural selection to act on distinct individuals instead of on an indistinct soup.

The third is **disequilibrium**. A living cell maintains inside itself concentrations different from those outside, a difference in electric potential, gradients of protons. These differences are reserves of energy, and the membrane is what prevents them from being dissipated.

::: definizione Protocell
A **protocell** is a compartment bounded by a membrane, formed spontaneously by simple molecules, which contains or can acquire molecules able to store information and to catalyse reactions. The term denotes a laboratory model or a hypothetical ancestor of the first cells, rather than a living organism.
:::

The idea that life began with small compartments is an old one. In the 1920s Aleksandr Oparin proposed that organic substances dissolved in the primitive sea separated into droplets, the **coacervates**, able to concentrate other molecules. Coacervates are drops without a membrane, held together by attractions between molecules of opposite charge, and they have come back into view with the studies on drops of peptides and nucleotides. The model that dominates experimental research today is another one: the vesicle closed by a bilayer of amphiphilic molecules, the same architecture as modern membranes, built with simpler molecules. In 2001 Jack Szostak, David Bartel and Pier Luigi Luisi formulated the programme that followed from it: a minimal protocell requires a genome able to replicate, a membrane able to grow and divide, and a coupling between the two, so that more efficient replication translates into faster growth of the compartment.

## Molecules with two souls: amphiphiles {#anfifili}

Water is a very special liquid. Every molecule forms hydrogen bonds with its neighbours, and the liquid is a network that breaks and rebuilds itself continually. A non-polar molecule dissolved in water, for example a hydrocarbon chain, does not take part in this network. The water molecules that surround it arrange themselves around it in a more ordered configuration than normal, and this order has a cost in entropy. When several non-polar molecules come close to each other, the surface in contact with water decreases, part of the ordered water becomes free again and the entropy of the system increases. This tendency of non-polar substances to gather away from water is called the **hydrophobic effect**. It is not due to a particularly strong attraction between the non-polar chains; it comes mainly from the behaviour of the water that surrounds them.

::: definizione Amphiphilic molecule
An **amphiphilic** (or amphipathic) molecule contains in the same structure a **hydrophilic** part, polar or charged, which interacts favourably with water, and a **hydrophobic** part, non-polar, usually one or more hydrocarbon chains.
:::

The two main examples are **fatty acids** and **phospholipids** (figure 1). A fatty acid is a chain of carbon atoms ending in a carboxyl group, $\mathrm{{-}COOH}$; at a pH close to neutrality the group partly loses its proton and becomes carboxylate, $\mathrm{{-}COO^-}$, with a negative charge. Decanoic acid has ten carbon atoms, oleic acid eighteen, with a double bond halfway along the chain. A phospholipid is more elaborate: a glycerol molecule binds two fatty acid chains and a phosphate group, to which a small polar molecule is joined, for example choline. It therefore has two hydrophobic tails and a bulky head.

::: figura anfifili
{"w":620,"h":245,"items":[{"t":"line","p":[110,72,110,134],"c":"force3","w":2},{"t":"circle","p":[110,60,12],"c":"force2"},{"t":"text","p":[150,64],"s":"hydrophilic head","c":"force2","size":11,"a":"start"},{"t":"text","p":[150,120],"s":"hydrophobic tail","c":"force3","size":11,"a":"start"},{"t":"text","p":[110,190],"s":"fatty acid","c":"ax","size":13},{"t":"text","p":[110,208],"s":"one chain, small head","c":"muted","size":11},{"t":"poly","pts":[[92,44],[128,44],[116,140],[104,140]],"c":"muted","w":1.2,"close":true,"dash":true},{"t":"line","p":[424,72,424,134],"c":"force3","w":2},{"t":"line","p":[416,72,416,134],"c":"force3","w":2},{"t":"circle","p":[420,60,12],"c":"force2"},{"t":"text","p":[460,64],"s":"hydrophilic head","c":"force2","size":11,"a":"start"},{"t":"text","p":[460,120],"s":"hydrophobic tail","c":"force3","size":11,"a":"start"},{"t":"text","p":[420,190],"s":"phospholipid","c":"ax","size":13},{"t":"text","p":[420,208],"s":"two chains, large head","c":"muted","size":11},{"t":"poly","pts":[[398,44],[442,44],[442,140],[398,140]],"c":"muted","w":1.2,"close":true,"dash":true},{"t":"text","p":[110,232],"s":"cone shape: micelles","c":"muted","size":11},{"t":"text","p":[420,232],"s":"cylinder shape: bilayers","c":"muted","size":11}]}
---
Two amphiphilic molecules. The fatty acid has a single chain and a small head, with an overall shape like a cone; the phospholipid has two chains and a wider head, with a shape close to a cylinder. The shape decides the type of aggregate that the molecules form in water.
:::

In water amphiphilic molecules cannot satisfy both parts while staying isolated. At very low concentrations they remain dispersed as single molecules, the **monomers**, and some gather at the surface of the liquid with their tails turned towards the air: this is why soaps and detergents lower the surface tension. Above a certain concentration another solution pays: the molecules gather in aggregates in which the tails are sheltered from the water and the heads stay in contact with it.

::: approfondimento The packing parameter
In 1976 Jacob Israelachvili, John Mitchell and Barry Ninham summarised the relation between molecular shape and aggregate in a single number, the **packing parameter**
$$p=\frac{v}{a_0\,l_c},$$
where $v$ is the volume of the hydrophobic part, $l_c$ its maximum length and $a_0$ the area that the head occupies on the surface of the aggregate. When $p<1/3$ the molecules are narrow cones and form spherical micelles; between $1/3$ and $1/2$ they form elongated, cylindrical micelles; between $1/2$ and $1$ they form bilayers, and therefore vesicles; for $p>1$ inverted structures form, with the heads inside. For a saturated chain of $n$ carbon atoms Charles Tanford proposed the estimates
$$\begin{aligned}v&\simeq(27.4+26.9\,n)\un{Å^3},\\ l_c&\simeq(1.5+1.265\,n)\un{Å}.\end{aligned}$$
The formulas show a simple fact: doubling the number of chains doubles the hydrophobic volume without lengthening it, and pushes $p$ towards the value of bilayers.
:::

::: esempio One tail or two
Compare a molecule with a single chain of sixteen carbon atoms and a phospholipid with two equal chains, assuming for both a head that occupies $a_0=64\un{Å^2}$, the area measured per molecule in a phospholipid membrane.

For one chain: $v=27.4+26.9\cdot16\simeq458\un{Å^3}$ and $l_c=1.5+1.265\cdot16\simeq21.7\un{Å}$, so
$$p_1=\frac{458}{64\cdot21.7}\simeq0.33.$$
With two chains the volume doubles, while the length stays the same:
$$p_2=\frac{2\cdot458}{64\cdot21.7}\simeq0.66.$$
The one-tailed molecule is on the border between spherical and cylindrical micelles, and this is the behaviour of detergents and lysophospholipids; the two-tailed one falls in the range of bilayers. The estimates are rough, because $a_0$ depends on the charge of the head, on the salt and on the temperature, while the difference by a factor of two is robust.
:::

## Micelles, bilayers and vesicles {#aggregati}

There are three main aggregates (figure 2). The **micelle** is a small sphere, a few nanometres in diameter, with the tails inside and the heads on the surface; its interior is a tiny volume of hydrocarbon, without water. The **bilayer** is a film formed of two layers of molecules facing each other with their tails, so that both the exposed surfaces are made of heads. A flat bilayer has a defect, however: along the edge the tails remain exposed to water. The film eliminates the edge by closing on itself and forms a **vesicle**, a hollow sphere with water inside and outside. Vesicles made of phospholipids are also called **liposomes**.

::: figura aggregati
{"w":620,"h":220,"items":[{"t":"line","p":[152,110,122,110],"c":"force3","w":2},{"t":"circle","p":[158,110,6],"c":"force2"},{"t":"line","p":[148.8,126.1,121.1,114.6],"c":"force3","w":2},{"t":"circle","p":[154.3,128.4,6],"c":"force2"},{"t":"line","p":[139.7,139.7,118.5,118.5],"c":"force3","w":2},{"t":"circle","p":[143.9,143.9,6],"c":"force2"},{"t":"line","p":[126.1,148.8,114.6,121.1],"c":"force3","w":2},{"t":"circle","p":[128.4,154.3,6],"c":"force2"},{"t":"line","p":[110,152,110,122],"c":"force3","w":2},{"t":"circle","p":[110,158,6],"c":"force2"},{"t":"line","p":[93.9,148.8,105.4,121.1],"c":"force3","w":2},{"t":"circle","p":[91.6,154.3,6],"c":"force2"},{"t":"line","p":[80.3,139.7,101.5,118.5],"c":"force3","w":2},{"t":"circle","p":[76.1,143.9,6],"c":"force2"},{"t":"line","p":[71.2,126.1,98.9,114.6],"c":"force3","w":2},{"t":"circle","p":[65.7,128.4,6],"c":"force2"},{"t":"line","p":[68,110,98,110],"c":"force3","w":2},{"t":"circle","p":[62,110,6],"c":"force2"},{"t":"line","p":[71.2,93.9,98.9,105.4],"c":"force3","w":2},{"t":"circle","p":[65.7,91.6,6],"c":"force2"},{"t":"line","p":[80.3,80.3,101.5,101.5],"c":"force3","w":2},{"t":"circle","p":[76.1,76.1,6],"c":"force2"},{"t":"line","p":[93.9,71.2,105.4,98.9],"c":"force3","w":2},{"t":"circle","p":[91.6,65.7,6],"c":"force2"},{"t":"line","p":[110,68,110,98],"c":"force3","w":2},{"t":"circle","p":[110,62,6],"c":"force2"},{"t":"line","p":[126.1,71.2,114.6,98.9],"c":"force3","w":2},{"t":"circle","p":[128.4,65.7,6],"c":"force2"},{"t":"line","p":[139.7,80.3,118.5,101.5],"c":"force3","w":2},{"t":"circle","p":[143.9,76.1,6],"c":"force2"},{"t":"line","p":[148.8,93.9,121.1,105.4],"c":"force3","w":2},{"t":"circle","p":[154.3,91.6,6],"c":"force2"},{"t":"text","p":[110,190],"s":"micelle","c":"ax","size":13},{"t":"text","p":[110,207],"s":"interior without water","c":"muted","size":11},{"t":"line","p":[232.5,68,232.5,96],"c":"force3","w":2},{"t":"line","p":[227.5,68,227.5,96],"c":"force3","w":2},{"t":"circle","p":[230,62,6],"c":"force2"},{"t":"line","p":[227.5,136,227.5,108],"c":"force3","w":2},{"t":"line","p":[232.5,136,232.5,108],"c":"force3","w":2},{"t":"circle","p":[230,142,6],"c":"force2"},{"t":"line","p":[252.5,68,252.5,96],"c":"force3","w":2},{"t":"line","p":[247.5,68,247.5,96],"c":"force3","w":2},{"t":"circle","p":[250,62,6],"c":"force2"},{"t":"line","p":[247.5,136,247.5,108],"c":"force3","w":2},{"t":"line","p":[252.5,136,252.5,108],"c":"force3","w":2},{"t":"circle","p":[250,142,6],"c":"force2"},{"t":"line","p":[272.5,68,272.5,96],"c":"force3","w":2},{"t":"line","p":[267.5,68,267.5,96],"c":"force3","w":2},{"t":"circle","p":[270,62,6],"c":"force2"},{"t":"line","p":[267.5,136,267.5,108],"c":"force3","w":2},{"t":"line","p":[272.5,136,272.5,108],"c":"force3","w":2},{"t":"circle","p":[270,142,6],"c":"force2"},{"t":"line","p":[292.5,68,292.5,96],"c":"force3","w":2},{"t":"line","p":[287.5,68,287.5,96],"c":"force3","w":2},{"t":"circle","p":[290,62,6],"c":"force2"},{"t":"line","p":[287.5,136,287.5,108],"c":"force3","w":2},{"t":"line","p":[292.5,136,292.5,108],"c":"force3","w":2},{"t":"circle","p":[290,142,6],"c":"force2"},{"t":"line","p":[312.5,68,312.5,96],"c":"force3","w":2},{"t":"line","p":[307.5,68,307.5,96],"c":"force3","w":2},{"t":"circle","p":[310,62,6],"c":"force2"},{"t":"line","p":[307.5,136,307.5,108],"c":"force3","w":2},{"t":"line","p":[312.5,136,312.5,108],"c":"force3","w":2},{"t":"circle","p":[310,142,6],"c":"force2"},{"t":"line","p":[332.5,68,332.5,96],"c":"force3","w":2},{"t":"line","p":[327.5,68,327.5,96],"c":"force3","w":2},{"t":"circle","p":[330,62,6],"c":"force2"},{"t":"line","p":[327.5,136,327.5,108],"c":"force3","w":2},{"t":"line","p":[332.5,136,332.5,108],"c":"force3","w":2},{"t":"circle","p":[330,142,6],"c":"force2"},{"t":"line","p":[352.5,68,352.5,96],"c":"force3","w":2},{"t":"line","p":[347.5,68,347.5,96],"c":"force3","w":2},{"t":"circle","p":[350,62,6],"c":"force2"},{"t":"line","p":[347.5,136,347.5,108],"c":"force3","w":2},{"t":"line","p":[352.5,136,352.5,108],"c":"force3","w":2},{"t":"circle","p":[350,142,6],"c":"force2"},{"t":"text","p":[290,190],"s":"bilayer","c":"ax","size":13},{"t":"text","p":[290,207],"s":"tails facing each other","c":"muted","size":11},{"t":"line","p":[557,110,544,110],"c":"force3","w":2},{"t":"circle","p":[562,110,5],"c":"force2"},{"t":"line","p":[554.7,126.1,542.2,122.4],"c":"force3","w":2},{"t":"circle","p":[559.5,127.5,5],"c":"force2"},{"t":"line","p":[548,140.8,537,133.8],"c":"force3","w":2},{"t":"circle","p":[552.2,143.5,5],"c":"force2"},{"t":"line","p":[537.3,153.1,528.8,143.3],"c":"force3","w":2},{"t":"circle","p":[540.6,156.9,5],"c":"force2"},{"t":"line","p":[523.7,161.8,518.3,150],"c":"force3","w":2},{"t":"circle","p":[525.8,166.4,5],"c":"force2"},{"t":"line","p":[508.1,166.4,506.3,153.6],"c":"force3","w":2},{"t":"circle","p":[508.8,171.4,5],"c":"force2"},{"t":"line","p":[491.9,166.4,493.7,153.6],"c":"force3","w":2},{"t":"circle","p":[491.2,171.4,5],"c":"force2"},{"t":"line","p":[476.3,161.8,481.7,150],"c":"force3","w":2},{"t":"circle","p":[474.2,166.4,5],"c":"force2"},{"t":"line","p":[462.7,153.1,471.2,143.3],"c":"force3","w":2},{"t":"circle","p":[459.4,156.9,5],"c":"force2"},{"t":"line","p":[452,140.8,463,133.8],"c":"force3","w":2},{"t":"circle","p":[447.8,143.5,5],"c":"force2"},{"t":"line","p":[445.3,126.1,457.8,122.4],"c":"force3","w":2},{"t":"circle","p":[440.5,127.5,5],"c":"force2"},{"t":"line","p":[443,110,456,110],"c":"force3","w":2},{"t":"circle","p":[438,110,5],"c":"force2"},{"t":"line","p":[445.3,93.9,457.8,97.6],"c":"force3","w":2},{"t":"circle","p":[440.5,92.5,5],"c":"force2"},{"t":"line","p":[452,79.2,463,86.2],"c":"force3","w":2},{"t":"circle","p":[447.8,76.5,5],"c":"force2"},{"t":"line","p":[462.7,66.9,471.2,76.7],"c":"force3","w":2},{"t":"circle","p":[459.4,63.1,5],"c":"force2"},{"t":"line","p":[476.3,58.2,481.7,70],"c":"force3","w":2},{"t":"circle","p":[474.2,53.6,5],"c":"force2"},{"t":"line","p":[491.9,53.6,493.7,66.4],"c":"force3","w":2},{"t":"circle","p":[491.2,48.6,5],"c":"force2"},{"t":"line","p":[508.1,53.6,506.3,66.4],"c":"force3","w":2},{"t":"circle","p":[508.8,48.6,5],"c":"force2"},{"t":"line","p":[523.7,58.2,518.3,70],"c":"force3","w":2},{"t":"circle","p":[525.8,53.6,5],"c":"force2"},{"t":"line","p":[537.3,66.9,528.8,76.7],"c":"force3","w":2},{"t":"circle","p":[540.6,63.1,5],"c":"force2"},{"t":"line","p":[548,79.2,537,86.2],"c":"force3","w":2},{"t":"circle","p":[552.2,76.5,5],"c":"force2"},{"t":"line","p":[554.7,93.9,542.2,97.6],"c":"force3","w":2},{"t":"circle","p":[559.5,92.5,5],"c":"force2"},{"t":"line","p":[534.1,117.8,546.8,120.7],"c":"force3","w":2},{"t":"circle","p":[529.2,116.7,5],"c":"force2"},{"t":"line","p":[527.4,131.8,537.5,139.9],"c":"force3","w":2},{"t":"circle","p":[523.5,128.7,5],"c":"force2"},{"t":"line","p":[515.2,141.5,520.8,153.2],"c":"force3","w":2},{"t":"circle","p":[513,137,5],"c":"force2"},{"t":"line","p":[500,145,500,158],"c":"force3","w":2},{"t":"circle","p":[500,140,5],"c":"force2"},{"t":"line","p":[484.8,141.5,479.2,153.2],"c":"force3","w":2},{"t":"circle","p":[487,137,5],"c":"force2"},{"t":"line","p":[472.6,131.8,462.5,139.9],"c":"force3","w":2},{"t":"circle","p":[476.5,128.7,5],"c":"force2"},{"t":"line","p":[465.9,117.8,453.2,120.7],"c":"force3","w":2},{"t":"circle","p":[470.8,116.7,5],"c":"force2"},{"t":"line","p":[465.9,102.2,453.2,99.3],"c":"force3","w":2},{"t":"circle","p":[470.8,103.3,5],"c":"force2"},{"t":"line","p":[472.6,88.2,462.5,80.1],"c":"force3","w":2},{"t":"circle","p":[476.5,91.3,5],"c":"force2"},{"t":"line","p":[484.8,78.5,479.2,66.8],"c":"force3","w":2},{"t":"circle","p":[487,83,5],"c":"force2"},{"t":"line","p":[500,75,500,62],"c":"force3","w":2},{"t":"circle","p":[500,80,5],"c":"force2"},{"t":"line","p":[515.2,78.5,520.8,66.8],"c":"force3","w":2},{"t":"circle","p":[513,83,5],"c":"force2"},{"t":"line","p":[527.4,88.2,537.5,80.1],"c":"force3","w":2},{"t":"circle","p":[523.5,91.3,5],"c":"force2"},{"t":"line","p":[534.1,102.2,546.8,99.3],"c":"force3","w":2},{"t":"circle","p":[529.2,103.3,5],"c":"force2"},{"t":"text","p":[500,190],"s":"vesicle","c":"ax","size":13},{"t":"text","p":[500,207],"s":"water inside and outside","c":"muted","size":11}]}
---
Cross-sections of the three main aggregates. The micelle has an interior of chains only; the bilayer exposes heads on both faces; the vesicle is a closed bilayer that encloses a volume of water. Only the vesicle separates two aqueous solutions, and this is why it is the model of cell membranes.
:::

The distinction is important for the story of the origins, and some texts overlook it. A micelle can dissolve non-polar molecules in its interior, while it contains no water and so cannot host the polar molecules of life, such as sugars, nucleotides or RNA. A vesicle, instead, encloses an aqueous volume in which these molecules can remain dissolved. The compartment of protocells is the vesicle.

::: storia From soap bubbles to liposomes
In 1899 Charles Overton noticed that substances soluble in fats enter cells more easily than those soluble in water, and deduced that the surface of the cell was lipid in nature. In 1925 Evert Gorter and François Grendel extracted the lipids from red blood cells, spread them on a water surface and found that they occupied an area about twice the surface of the cells: the membrane had to be formed of two layers of molecules. In the 1960s Alec Bangham and his co-workers observed under the electron microscope that phospholipids dispersed in water spontaneously form closed multilayered sacs, later called liposomes, able to hold ions inside. In 1972 Seymour Jonathan Singer and Garth Nicolson proposed the **fluid mosaic** model, still the basis of the description of membranes today.
:::

### The critical concentration {#critica}

The formation of aggregates begins abruptly above a concentration called the **critical aggregation concentration**: we speak of critical micelle concentration (CMC) for micelles and of critical vesicle concentration for bilayers. Below the threshold almost all the molecules are monomers; above it, the concentration of the monomers stays practically constant and all the added molecules enter the aggregates (figure 3).

::: figura aggregazione
{"w":580,"h":305,"items":[{"t":"axes","o":[70,270],"x":[480,"total (mM)"],"y":[250,"concentration (mM)"],"sx":5.6,"sy":5.6,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"]],"yt":[[0,"0"],[20,"20"],[40,"40"]]},{"t":"plot","o":[70,270],"sx":5.6,"sy":5.6,"pts":[[0,0],[20,20],[65,20]],"c":"force2","w":2.4},{"t":"plot","o":[70,270],"sx":5.6,"sy":5.6,"pts":[[0,0],[20,0],[65,45]],"c":"force3","w":2.4},{"t":"text","p":[361.2,140.8],"s":"free monomers","c":"force2","size":12},{"t":"text","p":[375.6,68.4],"s":"in vesicles","c":"force3","size":12,"a":"end"},{"t":"line","p":[182,270,182,79.6],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[188,102],"s":"concentration","c":"muted","size":11,"a":"start"},{"t":"text","p":[188,118],"s":"critical","c":"muted","size":11,"a":"start"}]}
---
Simplified model of aggregation for an amphiphile with a critical concentration of $20\un{mM}$. Up to the threshold the molecules stay free; beyond the threshold the concentration of the monomers stays fixed and the excess enters the vesicles. If the solution is diluted below the threshold, the vesicles dissolve.
:::

::: legge Balance of aggregation
If $c$ is the total concentration of the amphiphile and $c_{\mathrm{cr}}$ the critical concentration, in the simplified model the concentration of the free monomers is $c_{\mathrm{mono}}=\min(c,\,c_{\mathrm{cr}})$ and that of the molecules in the aggregates is
$$c_{\mathrm{agg}}=\max(0,\;c-c_{\mathrm{cr}}).$$
:::

The threshold depends strongly on the length of the chains. Figure 4 shows the values measured for a family of phospholipids, the phosphatidylcholines with two equal chains: on going from six to sixteen carbon atoms per chain, the critical micelle concentration drops from $15\un{mM}$ to less than a nanomolar, over seven orders of magnitude. Every additional $\mathrm{CH_2}$ group removes another stretch of non-polar surface from the water and makes the aggregate more stable, and the threshold drops accordingly.

::: figura cmc
{"w":580,"h":300,"items":[{"t":"axes","o":[80,270],"x":[475,"carbons per chain"],"y":[240,"log₁₀(CMC / mol L⁻¹)"],"sx":26,"sy":22,"xt":[[2,"6"],[4,"8"],[6,"10"],[8,"12"],[10,"14"],[12,"16"]],"yt":[[0,"−10"],[2,"−8"],[4,"−6"],[6,"−4"],[8,"−2"]]},{"t":"plot","o":[80,270],"sx":26,"sy":22,"pts":[[2,8.1760913],[4,6.4313638],[6,4.69897],[8,2.9542425],[10,1.7781513],[12,0.6627578]],"c":"force2","w":2},{"t":"circle","p":[132,90.1,4],"c":"force"},{"t":"circle","p":[184,128.5,4],"c":"force"},{"t":"circle","p":[236,166.6,4],"c":"force"},{"t":"circle","p":[288,205,4],"c":"force"},{"t":"circle","p":[340,230.9,4],"c":"force"},{"t":"circle","p":[392,255.4,4],"c":"force"},{"t":"text","p":[140,82.1],"s":"15 mM","c":"ax","size":11,"a":"start"},{"t":"text","p":[192,120.5],"s":"0.27 mM","c":"ax","size":11,"a":"start"},{"t":"text","p":[244,158.6],"s":"5 µM","c":"ax","size":11,"a":"start"},{"t":"text","p":[296,197],"s":"90 nM","c":"ax","size":11,"a":"start"},{"t":"text","p":[348,222.9],"s":"6 nM","c":"ax","size":11,"a":"start"},{"t":"text","p":[400,247.4],"s":"0.46 nM","c":"ax","size":11,"a":"start"},{"t":"text","p":[360,40],"s":"phosphatidylcholines with two equal chains","c":"muted","size":11}]}
---
Critical micelle concentration of phosphatidylcholines with two equal saturated chains, as a function of the length of the chains (data from Avanti Polar Lipids). On a logarithmic scale the points lie almost on a straight line: every two carbon atoms per chain the threshold drops by a factor between about 13 and 56.
:::

For protocells this fact is decisive. Modern phospholipids have chains of sixteen or eighteen carbon atoms and an aggregation threshold of the order of a nanomolar: once formed, their bilayers are extremely stable. The amphiphilic molecules that prebiotic chemistry produces most easily are instead fatty acids with a single chain, often short. For octanoic acid, with eight carbon atoms, concentrations above $150\un{mM}$ are needed to obtain vesicles; nonanoic acid forms stable vesicles at $85\un{mM}$ and pH 7. In decanoic acid, at pH 7, about $20\un{mM}$ remain in solution as monomers and only the excess forms vesicles. Concentrations this high are not found dispersed in an ocean; they require environments in which organic matter accumulates, by evaporation, by adsorption on minerals or through temperature gradients.

::: esempio Rain on the pool
A pool contains decanoic acid at a total concentration of $50\un{mM}$, at pH 7, where the critical concentration is about $20\un{mM}$. What fraction of the molecules is in the vesicles? What happens if a storm doubles the volume of water, and if it triples it?

At the beginning
$$\frac{c_{\mathrm{agg}}}{c}=\frac{50-20}{50}=0.60,$$
that is, $60\%$ of the molecules are in the vesicles. If the volume doubles the total concentration drops to $25\un{mM}$ and the fraction in the aggregates becomes $5/25=0.20$. If the volume triples the concentration drops to about $16.7\un{mM}$, below the threshold, and the vesicles dissolve. Fatty acid protocells are structures that are fragile with respect to dilution.
:::

### The role of pH {#ph}

Fatty acids add a complication that phospholipids do not have. Their head can be neutral, $\mathrm{{-}COOH}$, or charged, $\mathrm{{-}COO^-}$, depending on the pH (chapter [Acids, bases and pH](unit:chemistry-21)). When almost all the heads are charged, at alkaline pH, they repel each other, occupy a large surface and the molecules form micelles. When almost all are neutral, at acidic pH, the fatty acid separates as oil. Vesicles form in an intermediate range, close to the apparent pK of the carboxyl group in the membrane, where about half of the heads are charged and half neutral and the two forms are linked by hydrogen bonds. For decanoic acid the measured range goes from pH 6.8 to 7.8. Adding long-chain alcohols, such as decanol, or monoglycerides, widens the range and makes the vesicles more robust.

## The membrane of modern cells {#membrana-moderna}

The membranes of present-day cells are phospholipid bilayers in which many proteins are embedded or on which they rest. The overall thickness is about $4$–$5\un{nm}$, of which about $3\un{nm}$ make up the hydrophobic interior; in a membrane of palmitoyl-oleoyl-phosphatidylcholine (POPC), one of the most common phospholipids in animal cells, every molecule occupies about $0.64\un{nm^2}$ on the surface (figure 5).

::: figura doppio-strato
{"w":560,"h":250,"items":[{"t":"line","p":[63,58,63,102],"c":"force3","w":2},{"t":"line","p":[57,58,57,102],"c":"force3","w":2},{"t":"circle","p":[60,50,8],"c":"force2"},{"t":"line","p":[57,162,57,118],"c":"force3","w":2},{"t":"line","p":[63,162,63,118],"c":"force3","w":2},{"t":"circle","p":[60,170,8],"c":"force2"},{"t":"line","p":[89,58,89,102],"c":"force3","w":2},{"t":"line","p":[83,58,83,102],"c":"force3","w":2},{"t":"circle","p":[86,50,8],"c":"force2"},{"t":"line","p":[83,162,83,118],"c":"force3","w":2},{"t":"line","p":[89,162,89,118],"c":"force3","w":2},{"t":"circle","p":[86,170,8],"c":"force2"},{"t":"line","p":[115,58,115,102],"c":"force3","w":2},{"t":"line","p":[109,58,109,102],"c":"force3","w":2},{"t":"circle","p":[112,50,8],"c":"force2"},{"t":"line","p":[109,162,109,118],"c":"force3","w":2},{"t":"line","p":[115,162,115,118],"c":"force3","w":2},{"t":"circle","p":[112,170,8],"c":"force2"},{"t":"line","p":[141,58,141,102],"c":"force3","w":2},{"t":"line","p":[135,58,135,102],"c":"force3","w":2},{"t":"circle","p":[138,50,8],"c":"force2"},{"t":"line","p":[135,162,135,118],"c":"force3","w":2},{"t":"line","p":[141,162,141,118],"c":"force3","w":2},{"t":"circle","p":[138,170,8],"c":"force2"},{"t":"line","p":[167,58,167,102],"c":"force3","w":2},{"t":"line","p":[161,58,161,102],"c":"force3","w":2},{"t":"circle","p":[164,50,8],"c":"force2"},{"t":"line","p":[161,162,161,118],"c":"force3","w":2},{"t":"line","p":[167,162,167,118],"c":"force3","w":2},{"t":"circle","p":[164,170,8],"c":"force2"},{"t":"line","p":[193,58,193,102],"c":"force3","w":2},{"t":"line","p":[187,58,187,102],"c":"force3","w":2},{"t":"circle","p":[190,50,8],"c":"force2"},{"t":"line","p":[187,162,187,118],"c":"force3","w":2},{"t":"line","p":[193,162,193,118],"c":"force3","w":2},{"t":"circle","p":[190,170,8],"c":"force2"},{"t":"line","p":[219,58,219,102],"c":"force3","w":2},{"t":"line","p":[213,58,213,102],"c":"force3","w":2},{"t":"circle","p":[216,50,8],"c":"force2"},{"t":"line","p":[213,162,213,118],"c":"force3","w":2},{"t":"line","p":[219,162,219,118],"c":"force3","w":2},{"t":"circle","p":[216,170,8],"c":"force2"},{"t":"line","p":[245,58,245,102],"c":"force3","w":2},{"t":"line","p":[239,58,239,102],"c":"force3","w":2},{"t":"circle","p":[242,50,8],"c":"force2"},{"t":"line","p":[239,162,239,118],"c":"force3","w":2},{"t":"line","p":[245,162,245,118],"c":"force3","w":2},{"t":"circle","p":[242,170,8],"c":"force2"},{"t":"line","p":[271,58,271,102],"c":"force3","w":2},{"t":"line","p":[265,58,265,102],"c":"force3","w":2},{"t":"circle","p":[268,50,8],"c":"force2"},{"t":"line","p":[265,162,265,118],"c":"force3","w":2},{"t":"line","p":[271,162,271,118],"c":"force3","w":2},{"t":"circle","p":[268,170,8],"c":"force2"},{"t":"line","p":[297,58,297,102],"c":"force3","w":2},{"t":"line","p":[291,58,291,102],"c":"force3","w":2},{"t":"circle","p":[294,50,8],"c":"force2"},{"t":"line","p":[291,162,291,118],"c":"force3","w":2},{"t":"line","p":[297,162,297,118],"c":"force3","w":2},{"t":"circle","p":[294,170,8],"c":"force2"},{"t":"line","p":[323,58,323,102],"c":"force3","w":2},{"t":"line","p":[317,58,317,102],"c":"force3","w":2},{"t":"circle","p":[320,50,8],"c":"force2"},{"t":"line","p":[317,162,317,118],"c":"force3","w":2},{"t":"line","p":[323,162,323,118],"c":"force3","w":2},{"t":"circle","p":[320,170,8],"c":"force2"},{"t":"line","p":[349,58,349,102],"c":"force3","w":2},{"t":"line","p":[343,58,343,102],"c":"force3","w":2},{"t":"circle","p":[346,50,8],"c":"force2"},{"t":"line","p":[343,162,343,118],"c":"force3","w":2},{"t":"line","p":[349,162,349,118],"c":"force3","w":2},{"t":"circle","p":[346,170,8],"c":"force2"},{"t":"rect","p":[420,70,24,80],"c":"body","r":3},{"t":"text","p":[432,64],"s":"protein","c":"muted","size":11},{"t":"arrow","p":[480,110,480,44],"c":"ax","w":1.4,"head":7},{"t":"arrow","p":[480,110,480,176],"c":"ax","w":1.4,"head":7},{"t":"text","p":[490,114],"s":"4–5 nm","c":"ax","size":12,"a":"start"},{"t":"line","p":[30,62,40,62],"c":"muted","w":1},{"t":"line","p":[30,158,40,158],"c":"muted","w":1},{"t":"arrow","p":[36,110,36,64],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[36,110,36,156],"c":"muted","w":1.2,"head":6},{"t":"text","p":[26,114],"s":"3 nm","c":"muted","size":11,"a":"end"},{"t":"text","p":[260,214],"s":"hydrophobic interior between the two rows of heads","c":"muted","size":11},{"t":"text","p":[260,236],"s":"area per molecule of POPC: about 0.64 nm²","c":"muted","size":11}]}
---
Schematic cross-section of a phospholipid bilayer with a transmembrane protein. The hydrophobic interior, about $3\un{nm}$ thick, is the real barrier for polar molecules and for ions.
:::

::: esempio How many molecules in a membrane
How many phospholipids are needed to build a vesicle $100\un{nm}$ in diameter, if every molecule occupies $0.64\un{nm^2}$ and the bilayer is about $4\un{nm}$ thick?

The outer layer has radius $50\un{nm}$, the inner one about $46\un{nm}$:
$$\begin{aligned}A_{\mathrm{ext}}&=4\pi(50\un{nm})^2\simeq31{,}400\un{nm^2},\\ A_{\mathrm{int}}&=4\pi(46\un{nm})^2\simeq26{,}600\un{nm^2}.\end{aligned}$$
The number of molecules is
$$N=\frac{31{,}400+26{,}600}{0.64}\simeq9.1\times10^4.$$
With the rougher approximation, two layers of radius $50\un{nm}$, we would obtain $9.8\times10^4$: the difference is less than $10\%$. A vesicle of this size is made of about a hundred thousand molecules.
:::

The **fluid mosaic** model describes the membrane as a two-dimensional liquid. The lipids rotate about their axis and move sideways very rapidly: a phospholipid can travel the length of a bacterium in less than a second. The passage from one layer to the other, called *flip-flop*, is instead extremely slow for a phospholipid, because the charged head would have to cross the hydrophobic interior; for a fatty acid, which can neutralise its head by gaining a proton, it is much faster. This difference will come back in the discussion of the growth of protocells.

Fluidity depends on composition. Longer chains have more contact surface with their neighbours and move less; saturated, straight chains pack closely, while a *cis* double bond introduces a kink that moves the chains apart and makes the membrane more fluid. Organisms adjust the composition of their membranes to the temperature: a bacterium grown in the cold increases the share of unsaturated or shorter chains, one grown in the warm does the opposite. Animal membranes also contain cholesterol, which inserts itself between the chains and dampens both the stiffening in the cold and the excessive mobility in the warm; many bacteria use molecules with a similar role, the hopanoids.

**Membrane proteins** carry out almost all the specific functions. Some cross the whole bilayer, with stretches of hydrophobic amino acids immersed among the chains; others rest on one of the two faces. Among the former are the channels and the transporters, which allow the selective passage of ions and molecules, the pumps that consume energy to move substances against a gradient, and the aquaporins, the channels for water discovered by Peter Agre in 1992. A protocell had none of these proteins. Everything that entered or left had to cross the membrane by itself.

## Two ways of making a membrane {#divario}

Membranes are not all the same. Bacteria and eukaryotes build their phospholipids with straight fatty acid chains, joined to glycerol by **ester** bonds, on a glycerol-3-phosphate backbone. **Archaea**, the third great domain of life, use branched isoprenoid chains, joined to glycerol by **ether** bonds, and a glycerol-1-phosphate backbone, the mirror image of that of the other two domains (figure 6). Some archaea that live in hot, acidic environments have lipids with two heads, one at each end, which cross the whole membrane and form a monolayer instead of a bilayer. Ether bonds resist hydrolysis better than ester bonds and monolayer membranes are less permeable to protons, two properties that are useful at the high temperatures described in the chapter [Extremophiles](unit:biology-18).

::: figura divario
{"w":570,"h":258,"items":[{"t":"circle","p":[150,50,12],"c":"force2"},{"t":"text","p":[150,24],"s":"phosphate","c":"muted","size":11},{"t":"line","p":[150,62,150,76],"c":"ax","w":1.6},{"t":"rect","p":[120,76,60,28],"c":"body","r":5},{"t":"poly","pts":[[120,76],[180,76],[180,104],[120,104]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[150,95],"s":"G3P","c":"force2","size":12},{"t":"text","p":[118.8,124],"s":"O–C=O","c":"muted","size":10},{"t":"line","p":[138,136,138,200],"c":"force3","w":2.4},{"t":"text","p":[181.2,124],"s":"O–C=O","c":"muted","size":10},{"t":"line","p":[162,136,162,200],"c":"force3","w":2.4},{"t":"text","p":[150,226],"s":"bacteria and eukaryotes","c":"ax","size":13},{"t":"text","p":[150,244],"s":"esters, straight chains","c":"muted","size":11},{"t":"circle","p":[420,50,12],"c":"force2"},{"t":"text","p":[420,24],"s":"phosphate","c":"muted","size":11},{"t":"line","p":[420,62,420,76],"c":"ax","w":1.6},{"t":"rect","p":[390,76,60,28],"c":"body","r":5},{"t":"poly","pts":[[390,76],[450,76],[450,104],[390,104]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[420,95],"s":"G1P","c":"force4","size":12},{"t":"text","p":[388.8,124],"s":"C–O–C","c":"muted","size":10},{"t":"poly","pts":[[404,136],[412,144],[404,152],[412,160],[404,168],[412,176],[404,184],[412,192],[404,200]],"c":"force4","w":2.4},{"t":"line","p":[408,152,398,148],"c":"force4","w":2},{"t":"line","p":[408,176,398,172],"c":"force4","w":2},{"t":"text","p":[451.2,124],"s":"C–O–C","c":"muted","size":10},{"t":"poly","pts":[[428,136],[436,144],[428,152],[436,160],[428,168],[436,176],[428,184],[436,192],[428,200]],"c":"force4","w":2.4},{"t":"line","p":[432,152,442,148],"c":"force4","w":2},{"t":"line","p":[432,176,442,172],"c":"force4","w":2},{"t":"text","p":[420,226],"s":"archaea","c":"ax","size":13},{"t":"text","p":[420,244],"s":"ethers, branched isoprenoid chains","c":"muted","size":11},{"t":"text","p":[285,90],"s":"mirror","c":"muted","size":11},{"t":"text","p":[285,106],"s":"images","c":"muted","size":11}]}
---
The “lipid divide”. On the left a phospholipid of bacteria and eukaryotes, with glycerol-3-phosphate (G3P), ester bonds and straight chains; on the right a phospholipid of archaea, with glycerol-1-phosphate (G1P), ether bonds and branched isoprenoid chains. The two glycerol backbones are enantiomers.
:::

The **lipid divide** is a puzzle for those who reconstruct the first stages of life. The enzymes that produce glycerol-3-phosphate in bacteria and glycerol-1-phosphate in archaea are unrelated, which suggests that the two pathways developed independently. If the last common ancestor of all living organisms (chapter [The universal tree and LUCA](unit:biology-15)) had had a modern membrane, we would expect to find a trace of it in both domains. Several hypotheses are under discussion. One proposes that the common ancestor had mixed or poorly specialised membranes, from which the two modern versions separated; another, supported by Víctor Sojo, Andrew Pomiankowski and Nick Lane, that it had very permeable membranes, compatible with the use of natural proton gradients and incompatible with modern pumps; yet others that present-day membranes evolved twice. The question is open, and shows how far the history of membranes is interwoven with that of the first metabolisms.

## Crossing the membrane: permeability and Fick’s law {#permeabilita}

A membrane is a selective barrier. Small non-polar molecules, such as oxygen and carbon dioxide, cross it rapidly, because they dissolve without difficulty in the hydrocarbon interior. Water, small although polar, passes with relative ease. Larger polar molecules, such as glucose, pass very slowly, and ions, surrounded by a shell of water molecules and charged, hardly pass at all. The rule was grasped by Overton at the end of the nineteenth century: the more soluble a substance is in fats, the more easily it crosses the membrane.

Passage by **passive diffusion** is described by Fick’s law applied to a thin membrane. The flux, that is, the amount of substance that crosses unit area in unit time, is proportional to the difference in concentration between the two faces.

::: legge Fick’s law for a membrane
$$J=P\,(c_{\mathrm{ext}}-c_{\mathrm{int}}),$$
where $J$ is the flux in $\mathrm{mol\,m^{-2}\,s^{-1}}$, positive inwards, $c_{\mathrm{ext}}$ and $c_{\mathrm{int}}$ the external and internal concentrations, and $P$ the **permeability coefficient**, a velocity measured in metres per second or, by tradition, in centimetres per second. The coefficient can be written as $P=KD/d$, where $K$ is the partition coefficient of the substance between the membrane and water, $D$ its diffusion coefficient in the membrane and $d$ the thickness of the barrier.
:::

The formula $P=KD/d$ makes Overton’s observation quantitative: permeability is proportional to the partition coefficient $K$, which measures how much the substance prefers the hydrocarbon environment to water. The values of $P$ for lipid bilayers cover an enormous range. For water they are of the order of $10^{-3}\un{cm/s}$, for glucose of $10^{-10}\un{cm/s}$, for the sodium and potassium ions of $10^{-12}\un{cm/s}$ or less: about nine orders of magnitude between the fastest substance and the slowest.

### How long it takes to fill a vesicle {#riempimento}

Imagine a spherical vesicle of radius $r$, initially empty, immersed in a solution with constant external concentration $c_{\mathrm{ext}}$. The amount of substance inside grows at the rate $J A$, where $A=4\pi r^2$ is the surface area; dividing by the volume $V=\tfrac43\pi r^3$ gives the change in the internal concentration:
$$\begin{aligned}\frac{\mathrm dc_{\mathrm{int}}}{\mathrm dt}&=\frac{PA}{V}\,(c_{\mathrm{ext}}-c_{\mathrm{int}})\\&=\frac{3P}{r}\,(c_{\mathrm{ext}}-c_{\mathrm{int}}).\end{aligned}$$

::: legge Characteristic equilibration time
The internal concentration approaches the external one exponentially,
$$\begin{aligned}c_{\mathrm{int}}(t)&=c_{\mathrm{ext}}\left(1-e^{-t/\tau}\right),\\ \tau&=\frac{V}{PA}=\frac{r}{3P}.\end{aligned}$$
After a time $\tau$ the difference in concentration has fallen to $37\%$ of its initial value, after $3\tau$ to $5\%$.
:::

The formula contains an idea already met in the chapter [Cells, scale and surface](unit:biology-02): the filling time is proportional to the ratio between volume and surface, that is, to the radius. A cell ten times larger takes ten times longer to come to equilibrium with the outside.

::: esempio Water, sugar and salt
Estimate the characteristic time $\tau$ for a vesicle of radius $50\un{nm}$ and for a cell of radius $5\un{\mu m}$, for water ($P\simeq2\times10^{-3}\un{cm/s}$), glucose ($P\simeq1\times10^{-10}\un{cm/s}$) and the sodium ion ($P\simeq1\times10^{-12}\un{cm/s}$).

With the radius in centimetres, $r=5\times10^{-6}\un{cm}$ for the vesicle:
$$\begin{aligned}\tau_{\mathrm{water}}&=\frac{5\times10^{-6}}{3\cdot2\times10^{-3}}\un{s}\simeq8\times10^{-4}\un{s},\\ \tau_{\mathrm{glucose}}&=\frac{5\times10^{-6}}{3\times10^{-10}}\un{s}\simeq1.7\times10^{4}\un{s},\\ \tau_{\mathrm{Na}}&=\frac{5\times10^{-6}}{3\times10^{-12}}\un{s}\simeq1.7\times10^{6}\un{s}.\end{aligned}$$
Glucose takes about 4.6 hours, sodium about 19 days. For the cell, a hundred times larger, the times grow by a hundred: about $0.08\un{s}$ for water, 19 days for glucose, more than five years for sodium.
:::

The characteristic times $\tau$ are summarised in the table, for the two radii considered.

| substance | $r=50\un{nm}$ | $r=5\un{\mu m}$ |
|---|---|---|
| water | $0.8\un{ms}$ | $0.08\un{s}$ |
| glucose | $4.6\un{h}$ | $19\un{d}$ |
| $\mathrm{Na^+}$ ion | $19\un{d}$ | $5.3$ years |

::: figura tempi
{"w":580,"h":310,"items":[{"t":"axes","o":[90,280],"x":[390,"log₁₀(r / m)"],"y":[255,"log₁₀(time / s)"],"sx":55,"sy":16,"xt":[[0,"−8"],[1,"−7"],[2,"−6"],[3,"−5"]],"yt":[[0,"−6"],[3,"−3"],[6,"0"],[9,"3"],[12,"6"],[15,"9"]]},{"t":"plot","o":[90,280],"sx":55,"sy":16,"pts":[[0,2.2218487],[3,5.2218487]],"c":"force2","w":2.4},{"t":"text","p":[172.5,208.5],"s":"water","c":"force2","size":12},{"t":"plot","o":[90,280],"sx":55,"sy":16,"pts":[[0,9.5228787],[3,12.5228787]],"c":"force3","w":2.4},{"t":"text","p":[172.5,91.6],"s":"glucose","c":"force3","size":12},{"t":"plot","o":[90,280],"sx":55,"sy":16,"pts":[[0,11.5228787],[3,14.5228787]],"c":"force","w":2.4},{"t":"text","p":[172.5,59.6],"s":"Na⁺ ion","c":"force","size":12},{"t":"line","p":[260.5,184,271.5,184],"c":"muted","w":1.4},{"t":"text","p":[277.5,188],"s":"1 s","c":"muted","size":11,"a":"start"},{"t":"line","p":[260.5,127.1,271.5,127.1],"c":"muted","w":1.4},{"t":"text","p":[277.5,131.1],"s":"1 hour","c":"muted","size":11,"a":"start"},{"t":"line","p":[260.5,105,271.5,105],"c":"muted","w":1.4},{"t":"text","p":[277.5,109],"s":"1 day","c":"muted","size":11,"a":"start"},{"t":"line","p":[260.5,64,271.5,64],"c":"muted","w":1.4},{"t":"text","p":[277.5,68],"s":"1 year","c":"muted","size":11,"a":"start"}]}
---
Characteristic time $\tau=r/(3P)$ to reach equilibrium through a phospholipid bilayer, as a function of the radius of the compartment, for three substances. Both axes are logarithmic: the parallel lines are many orders of magnitude apart. A compartment made of phospholipids is almost impermeable to ions and very slow for sugars.
:::

The result explains why modern cells need channels and transporters: without them a bacterium could not feed on glucose at the rate its growth requires, nor adjust its concentration of sodium and potassium in a useful time. It also explains, as we shall see, why the first membranes could not be made of modern phospholipids.

::: esempio How many molecules enter per second
A vesicle of radius $50\un{nm}$, with a phospholipid membrane, is immersed in a $10\un{mM}$ glucose solution and at the beginning contains none. How many molecules of glucose enter every second?

In SI units, $P=1\times10^{-12}\un{m/s}$ and $\Delta c=10\un{mol/m^3}$, so $J=1\times10^{-11}\un{mol\,m^{-2}\,s^{-1}}$. With $r=5\times10^{-8}\un{m}$ the surface area is $A=4\pi r^2\simeq3.1\times10^{-14}\un{m^2}$. The number of molecules per second is
$$\begin{aligned}JAN_A&\simeq10^{-11}\cdot3.1\times10^{-14}\\&\quad\cdot6.0\times10^{23}\\&\simeq0.19.\end{aligned}$$
On average one molecule enters every five seconds. For a protocell that had to build its polymers from sugars taken from outside, a membrane of this type would be a prison.
:::

## Osmosis and osmotic pressure {#osmosi}

If the membrane lets water through and holds back the dissolved molecules, water moves towards the side where the dissolved molecules are more concentrated. The phenomenon is called **osmosis**. The thermodynamic explanation is that the solute lowers the chemical potential of water: water passes spontaneously from the region where its chemical potential is higher, the more dilute solution, to the one where it is lower. The flow stops when a difference in pressure compensates for the difference in composition. That difference in pressure is the **osmotic pressure**.

::: legge Van ’t Hoff equation
For dilute solutions the osmotic pressure is
$$\Pi=i\,c\,R\,T,$$
where $c$ is the molar concentration of the solute, $R=8.314\un{J\,mol^{-1}\,K^{-1}}$, $T$ the absolute temperature and $i$ the number of particles into which each unit of solute separates in solution (about 2 for $\mathrm{NaCl}$, 1 for a sugar). With $c$ in $\mathrm{mol/m^3}$ the pressure comes out in pascals. Between two solutions what counts is the difference in the concentrations of the particles that the membrane does not let through.
:::

The form of the law recalls that of ideal gases, $p=nRT/V$, for a precise reason. In both cases the pressure comes from the number of particles per unit volume, whatever their nature (chapter [Fluids and pressure](unit:physics-14)).

::: esempio The push of a dilute solution
A protocell contains nucleotides at a concentration of $10\un{mM}$, which the membrane does not let out, and is immersed in pure water at $25\,^\circ\mathrm C$. What osmotic pressure develops?

With $c=10\un{mol/m^3}$ and $T=298.15\un{K}$:
$$\begin{aligned}\Pi&=10\cdot8.314\cdot298.15\un{Pa}\\&\simeq2.48\times10^{4}\un{Pa}.\end{aligned}$$
This is about $25\un{kPa}$, a quarter of atmospheric pressure: the same pressure exerted by a column of water about two and a half metres high. A solution just ten times more concentrated would produce a pressure higher than atmospheric pressure.
:::

Modern cells deal with osmosis in different ways. Bacteria, fungi and plants have a rigid **cell wall** outside the membrane, which withstands the internal pressure; animal cells, which have no wall, maintain the balance by actively pumping ions and adjusting their composition. A red blood cell placed in distilled water swells until it bursts; placed in a very salty solution it shrivels.

For a protocell without a wall and without pumps, osmosis has two faces. On the one hand it is a danger: a vesicle that contains many molecules and finds itself in fresh water swells, the membrane stretches and may break or lose part of its contents. On the other it can be a driving force. In 2004 Irene Chen, Richard Roberts and Jack Szostak prepared two populations of fatty acid vesicles, one with concentrated RNA inside and one empty, and mixed them. The full vesicles, swollen by the osmotic pressure of the RNA, had a taut membrane; the empty ones a relaxed one. Since fatty acids are continuously exchanged between vesicles through the solution, the molecules migrated towards the taut membranes, which grew, at the expense of the relaxed ones, which shrank (figure 8). In their experiments about a quarter of the membrane passed from the empty vesicles to those with RNA.

::: figura competizione
{"w":600,"h":195,"items":[{"t":"circle","p":[90,95,38],"c":"body"},{"t":"poly","pts":[[128,95],[127.5,100.9],[126.1,106.7],[123.9,112.3],[120.7,117.3],[116.9,121.9],[112.3,125.7],[107.3,128.9],[101.7,131.1],[95.9,132.5],[90,133],[84.1,132.5],[78.3,131.1],[72.7,128.9],[67.7,125.7],[63.1,121.9],[59.3,117.3],[56.1,112.3],[53.9,106.7],[52.5,100.9],[52,95],[52.5,89.1],[53.9,83.3],[56.1,77.7],[59.3,72.7],[63.1,68.1],[67.7,64.3],[72.7,61.1],[78.3,58.9],[84.1,57.5],[90,57],[95.9,57.5],[101.7,58.9],[107.3,61.1],[112.3,64.3],[116.9,68.1],[120.7,72.7],[123.9,77.7],[126.1,83.3],[127.5,89.1]],"c":"force2","w":3,"close":true},{"t":"circle","p":[100.2,117.2,2.6],"c":"force"},{"t":"circle","p":[83.2,106.5,2.6],"c":"force"},{"t":"circle","p":[69,96.4,2.6],"c":"force"},{"t":"circle","p":[69.9,97.6,2.6],"c":"force"},{"t":"circle","p":[88.6,110.1,2.6],"c":"force"},{"t":"circle","p":[83.9,79,2.6],"c":"force"},{"t":"circle","p":[77.9,71.3,2.6],"c":"force"},{"t":"circle","p":[109.4,73.3,2.6],"c":"force"},{"t":"circle","p":[91.4,109.5,2.6],"c":"force"},{"t":"circle","p":[87.8,72.3,2.6],"c":"force"},{"t":"circle","p":[97.4,118.6,2.6],"c":"force"},{"t":"circle","p":[109.2,75.4,2.6],"c":"force"},{"t":"circle","p":[93.5,111,2.6],"c":"force"},{"t":"circle","p":[119.6,96.2,2.6],"c":"force"},{"t":"circle","p":[94.7,120.1,2.6],"c":"force"},{"t":"circle","p":[67.5,89.5,2.6],"c":"force"},{"t":"circle","p":[63.1,90.4,2.6],"c":"force"},{"t":"circle","p":[76.6,85.3,2.6],"c":"force"},{"t":"circle","p":[200,95,38],"c":"body"},{"t":"poly","pts":[[238,95],[237.5,100.9],[236.1,106.7],[233.9,112.3],[230.7,117.3],[226.9,121.9],[222.3,125.7],[217.3,128.9],[211.7,131.1],[205.9,132.5],[200,133],[194.1,132.5],[188.3,131.1],[182.7,128.9],[177.7,125.7],[173.1,121.9],[169.3,117.3],[166.1,112.3],[163.9,106.7],[162.5,100.9],[162,95],[162.5,89.1],[163.9,83.3],[166.1,77.7],[169.3,72.7],[173.1,68.1],[177.7,64.3],[182.7,61.1],[188.3,58.9],[194.1,57.5],[200,57],[205.9,57.5],[211.7,58.9],[217.3,61.1],[222.3,64.3],[226.9,68.1],[230.7,72.7],[233.9,77.7],[236.1,83.3],[237.5,89.1]],"c":"force2","w":3,"close":true},{"t":"text","p":[90,160],"s":"with RNA","c":"ax","size":12},{"t":"text","p":[200,160],"s":"empty","c":"ax","size":12},{"t":"text","p":[90,178],"s":"taut membrane","c":"muted","size":11},{"t":"text","p":[200,178],"s":"relaxed membrane","c":"muted","size":11},{"t":"arrow","p":[255,95,325,95],"c":"ax","w":2,"head":9},{"t":"text","p":[290,80],"s":"fatty acids","c":"muted","size":11},{"t":"text","p":[290,118],"s":"migrate","c":"muted","size":11},{"t":"circle","p":[415,95,46],"c":"body"},{"t":"poly","pts":[[461,95],[460.4,102.2],[458.7,109.2],[456,115.9],[452.2,122],[447.5,127.5],[442,132.2],[435.9,136],[429.2,138.7],[422.2,140.4],[415,141],[407.8,140.4],[400.8,138.7],[394.1,136],[388,132.2],[382.5,127.5],[377.8,122],[374,115.9],[371.3,109.2],[369.6,102.2],[369,95],[369.6,87.8],[371.3,80.8],[374,74.1],[377.8,68],[382.5,62.5],[388,57.8],[394.1,54],[400.8,51.3],[407.8,49.6],[415,49],[422.2,49.6],[429.2,51.3],[435.9,54],[442,57.8],[447.5,62.5],[452.2,68],[456,74.1],[458.7,80.8],[460.4,87.8]],"c":"force2","w":3,"close":true},{"t":"circle","p":[427.9,123.1,2.6],"c":"force"},{"t":"circle","p":[406.4,109.6,2.6],"c":"force"},{"t":"circle","p":[388.3,96.8,2.6],"c":"force"},{"t":"circle","p":[389.5,98.3,2.6],"c":"force"},{"t":"circle","p":[413.3,114.1,2.6],"c":"force"},{"t":"circle","p":[407.3,74.8,2.6],"c":"force"},{"t":"circle","p":[399.7,65,2.6],"c":"force"},{"t":"circle","p":[439.6,67.5,2.6],"c":"force"},{"t":"circle","p":[416.8,113.4,2.6],"c":"force"},{"t":"circle","p":[412.3,66.3,2.6],"c":"force"},{"t":"circle","p":[424.3,124.9,2.6],"c":"force"},{"t":"circle","p":[439.3,70.2,2.6],"c":"force"},{"t":"circle","p":[419.4,115.3,2.6],"c":"force"},{"t":"circle","p":[452.5,96.6,2.6],"c":"force"},{"t":"circle","p":[421,126.8,2.6],"c":"force"},{"t":"circle","p":[386.6,88.1,2.6],"c":"force"},{"t":"circle","p":[381,89.2,2.6],"c":"force"},{"t":"circle","p":[398.1,82.7,2.6],"c":"force"},{"t":"circle","p":[530,95,31],"c":"body"},{"t":"poly","pts":[[561,95],[560.6,99.8],[559.5,104.6],[557.6,109.1],[555.1,113.2],[551.9,116.9],[548.2,120.1],[544.1,122.6],[539.6,124.5],[534.8,125.6],[530,126],[525.2,125.6],[520.4,124.5],[515.9,122.6],[511.8,120.1],[508.1,116.9],[504.9,113.2],[502.4,109.1],[500.5,104.6],[499.4,99.8],[499,95],[499.4,90.2],[500.5,85.4],[502.4,80.9],[504.9,76.8],[508.1,73.1],[511.8,69.9],[515.9,67.4],[520.4,65.5],[525.2,64.4],[530,64],[534.8,64.4],[539.6,65.5],[544.1,67.4],[548.2,69.9],[551.9,73.1],[555.1,76.8],[557.6,80.9],[559.5,85.4],[560.6,90.2]],"c":"force2","w":3,"close":true},{"t":"text","p":[415,160],"s":"grows","c":"ax","size":12},{"t":"text","p":[530,160],"s":"shrinks","c":"ax","size":12}]}
---
Competition between protocells. A vesicle that contains concentrated RNA is swollen by osmotic pressure and has a taut membrane; the fatty acids move from the relaxed vesicles to the taut ones, which grow. A protocell with a genome that is copied faster would accumulate more RNA and would grow at the expense of its neighbours.
:::

The result is important because it links the contents of a protocell to the growth of its envelope in a purely physical way. A genome that replicates faster produces more RNA, increases the internal osmotic pressure and makes the membrane grow more rapidly. It is an elementary form of selection at the level of the compartment, without any protein and without the RNA having to carry out particular functions apart from being copied.

## Ions, membrane potential and the Nernst equation {#nernst}

For a neutral molecule the spontaneous direction of passage depends only on the concentrations. For an ion the electric potential counts too. Modern cells have an interior that is negative with respect to the outside, with typical differences of a few tens of millivolts in animal cells and of over a hundred millivolts in many bacteria. A positive ion is therefore attracted inwards even when its internal concentration is already higher.

::: legge Gibbs energy of the transport of an ion
For one mole of ions of charge $z$ passing from the outside to the inside,
$$\Delta G=RT\ln\frac{c_{\mathrm{int}}}{c_{\mathrm{ext}}}+zF\,\Delta\psi,$$
where $F=96{,}485\un{C/mol}$ is the Faraday constant and $\Delta\psi=\psi_{\mathrm{int}}-\psi_{\mathrm{ext}}$ the potential difference. The passage is spontaneous if $\Delta G<0$.
:::

The first term is the chemical part, already met for neutral molecules; the second is the electrical work of carrying the charge through the potential difference (chapter [Electric potential and energy](unit:physics-22)). When the two terms compensate each other, $\Delta G=0$ and the ion no longer has a preferred direction. The potential that brings about this equilibrium is the **Nernst potential**, the same relation that in the chapter [Oxidation, reduction and electrochemistry](unit:chemistry-23) links the voltage of a cell to the concentrations.

::: legge Equilibrium potential
$$E_{\mathrm{eq}}=\frac{RT}{zF}\ln\frac{c_{\mathrm{ext}}}{c_{\mathrm{int}}}.$$
At $37\,^\circ\mathrm C$ the factor $RT/F$ is about $26.7\un{mV}$, and for a monovalent ion the potential changes by about $61.5\un{mV}$ for every factor of ten in the ratio of the concentrations.
:::

::: esempio Potassium and sodium in an animal cell
In a typical cell potassium is about $150\un{mM}$ inside and $5\un{mM}$ outside, sodium about $12\un{mM}$ inside and $145\un{mM}$ outside. Calculate the equilibrium potentials at $37\,^\circ\mathrm C$.

$$\begin{aligned}E_{\mathrm K}&=26.73\un{mV}\cdot\ln\frac{5}{150}\\&\simeq-90.9\un{mV},\\ E_{\mathrm{Na}}&=26.73\un{mV}\cdot\ln\frac{145}{12}\\&\simeq+66.6\un{mV}.\end{aligned}$$
The actual potential of a resting cell, about $-70\un{mV}$, is close to that of potassium, because at rest the membrane is much more permeable to potassium than to sodium.
:::

::: figura nernst
{"w":600,"h":300,"items":[{"t":"axes","o":[250,160],"x":[240,"log₁₀(c_ext / c_int)"],"y":[140,"E (mV)"],"sx":50,"sy":1.1,"xt":[[-2,"-2"],[-1,"-1"],[1,"1"],[2,"2"]],"yt":[]},{"t":"line","p":[140,160,250,160],"c":"ax","w":1.2},{"t":"line","p":[250,303,250,160],"c":"ax","w":1.2},{"t":"plot","o":[250,160],"sx":50,"sy":1.1,"pts":[[-2,-123.0808137],[2,123.0808137]],"c":"force2","w":2.4},{"t":"line","p":[245,292,250,292],"c":"ax","w":1},{"t":"text","p":[241,296],"s":"−120","c":"muted","size":11,"a":"end"},{"t":"line","p":[245,226,250,226],"c":"ax","w":1},{"t":"text","p":[241,230],"s":"−60","c":"muted","size":11,"a":"end"},{"t":"line","p":[245,94,250,94],"c":"ax","w":1},{"t":"text","p":[241,98],"s":"60","c":"muted","size":11,"a":"end"},{"t":"line","p":[245,28,250,28],"c":"ax","w":1},{"t":"text","p":[241,32],"s":"120","c":"muted","size":11,"a":"end"},{"t":"circle","p":[176.1,260,5],"c":"force3"},{"t":"text","p":[166.1,264],"s":"K⁺: −91 mV","c":"force3","size":12,"a":"end"},{"t":"circle","p":[304.1,86.7,5],"c":"force"},{"t":"text","p":[314.1,90.7],"s":"Na⁺: +67 mV","c":"force","size":12,"a":"start"},{"t":"text","p":[470,290],"s":"slope: 61.5 mV per decade","c":"muted","size":11}]}
---
Equilibrium potential of a positive monovalent ion at $37\,^\circ\mathrm C$ as a function of the logarithm of the ratio between external and internal concentration. The points show the potassium and the sodium of a typical animal cell: two ions with opposite gradients have equilibrium potentials of opposite sign.
:::

::: esempio A gradient as a reserve of energy
How much Gibbs energy is released when one mole of sodium ions enters the cell of the previous example, with $\Delta\psi=-70\un{mV}$?

$$\begin{aligned}\Delta G&=RT\ln\frac{12}{145}+F\,\Delta\psi\\&\simeq(-6.4-6.8)\un{kJ/mol}\\&\simeq-13.2\un{kJ/mol}.\end{aligned}$$
The two contributions have the same sign: both the concentration and the potential push sodium inwards. Cells exploit this reserve with secondary transporters, which couple the entry of sodium, or of protons, to the transport of a molecule against its gradient.
:::

Modern cells store energy precisely in these gradients. Mitochondria, chloroplasts and the membrane of bacteria pump protons from one side to the other and use the return of the protons to synthesise ATP. A membrane that is very permeable to ions cannot preserve gradients of this type. This is why some hypotheses on the origin of metabolism, discussed in the chapter [Hydrothermal vents and early metabolism](unit:biology-09), imagine that the first organisms exploited proton gradients already present in the environment, before being able to produce them.

## The first membranes: fatty acids {#acidi-grassi}

The phospholipids of modern cells are the product of a chain of enzymes. No known prebiotic process produces them in quantity, and even if they had formed, their extremely low permeability would have prevented a protocell from feeding. The first membranes were almost certainly made of simpler single-chain molecules: fatty acids, long-chain alcohols and monoglycerides. These molecules form in abiotic conditions, for example in Fischer-Tropsch type reactions between carbon monoxide and hydrogen on hot mineral surfaces, which in the laboratory have produced carboxylic acids of up to about twenty carbon atoms; they are also found in carbonaceous meteorites.

Fatty acid membranes have properties very different from modern ones, and many of these differences are advantages for a protocell.

The first is their **dynamic nature**. Fatty acids have high critical concentrations, and an appreciable fraction of the molecules is always free in solution; the molecules continually enter and leave the membranes and pass rapidly from one layer to the other. A fatty acid vesicle can therefore grow by incorporating molecules from the environment, and vesicles exchange material with each other.

The second is **permeability**. In 2008 Sheref Mansy and co-workers showed that vesicles of fatty acids and of their alcohols and monoglycerides let through charged molecules such as nucleotides, which a phospholipid membrane blocks almost completely. At the same time they hold back polymers, such as strands of RNA or DNA, too large and too highly charged. It is the ideal combination for a **heterotrophic** protocell: the building blocks made in the environment enter by themselves, the polymers built inside stay inside. In a celebrated experiment, activated nucleotides added on the outside entered the vesicles and lengthened by chemical copying a strand of DNA enclosed within.

The third is **resistance to heat**. Mansy and Szostak found that vesicles of decanoic acid, decanol and monoglyceride retain RNA and DNA oligonucleotides from $0$ to $100\,^\circ\mathrm C$. At high temperature the two strands of a double-stranded DNA separate without leaving the vesicle, and the nucleotides cross the membrane much faster. We can imagine a cycle in which the protocell, carried by currents between hot and cold zones, feeds and separates its strands in the hot part and copies them in the cold part.

The same membranes also have weak points. They are sensitive to pH, as we have seen, and above all to divalent ions: magnesium and calcium bind to the carboxylates and make them precipitate as insoluble soaps, destroying the vesicles. It is a serious problem, because magnesium is necessary to almost all the chemistry of RNA. Mixtures with alcohols and monoglycerides, or with small amounts of phospholipids, tolerate concentrations of divalent ions much higher than the membranes of a single fatty acid.

::: nota Coacervates and other compartments
Vesicles are not the only way of separating an inside from an outside. Coacervates, drops without a membrane formed by phase separation of polymers of opposite charge, spontaneously concentrate RNA and peptides and are studied as alternative or complementary models. Other models use the micropores of hydrothermal rocks, aerosol droplets or the liquid pockets between ice crystals. These compartments concentrate molecules without needing amphiphiles, yet they have no surface that grows and divides. Many researchers think that several types of compartment followed one another or were combined.
:::

## Vesicles from the sky {#murchison}

On 28 September 1969 a meteorite fell near Murchison, in Australia. It was a carbonaceous chondrite, one of the oldest and least altered rocks of the solar system, and about one or two per cent of its mass is organic carbon. In the following years amino acids, carboxylic acids, aromatic hydrocarbons and many thousands of other organic molecules were found in it (chapter [Meteorites, comets and asteroid samples](unit:biology-05)).

In 1985 David Deamer extracted the non-polar fraction of the meteorite with an organic solvent, deposited it on a glass slide and added water. Under the microscope he saw membranous structures form: closed vesicles, able to hold a dye, similar to those formed by modern lipids. Later analyses, with Richard Pashley, attributed the vesicles to an acidic fraction of amphiphilic molecules, probably long-chain carboxylic acids; another fraction contained fluorescent polycyclic aromatic hydrocarbons, such as pyrene and fluoranthene.

In 2001 Jason Dworkin, Deamer himself, Scott Sandford and Louis Allamandola took a further step. They prepared in the laboratory ices similar to those that coat the dust grains in interstellar clouds, made of water, methanol, carbon monoxide and ammonia, kept them at extremely low temperatures, similar to those of interstellar clouds, and irradiated them with ultraviolet light. The organic residue, dispersed in water, formed vesicles $10$–$40\un{\mu m}$ in diameter that held a dye. Molecules able to build membranes therefore form in space too, in the cold chemistry of the ices, and can be delivered to planets by meteorites and comets.

These results do not say that the membranes of the early Earth came from the sky. They say that the ingredients for building compartments are a common product of cosmic chemistry, available on any planet that receives meteoritic material. The difficulty lies in concentrating them: the fluxes of extraterrestrial material are modest, and the aggregation thresholds of simple amphiphiles are tens of millimoles per litre.

## Where the first protocells formed {#ambienti}

The answer depends on the environment in which the origin of life is imagined, and membranes are one of the most severe criteria for judging the proposals.

The **open ocean** is the least favourable candidate. Sea water contains about $0.6\un{mol/L}$ of sodium chloride, besides magnesium and calcium. In a 2018 study Daniel Milshteyn, Bruce Damer, Jeff Havig and David Deamer tried various mixtures of simple amphiphiles in sea water and in samples of water taken from hot springs: in sea water no mixture formed stable vesicles, while in the water of the springs, poor in salts, they did form.

**Hot springs on land** are at the centre of the hypothesis supported by Damer and Deamer. In pools subject to cycles of evaporation and refilling the organic molecules become concentrated when the water evaporates; the vesicles collapse into multilayered films that trap nucleotides and other solutes between one layer and the next, favouring their condensation into polymers; when the pool fills again the films swell and release vesicles that contain the newly formed polymers. It is the same mechanism of encapsulation by drying and rehydration described by Shaw and by Morris.

**Alkaline hydrothermal vents** on the ocean floor are the main alternative. In 2019 Sean Jordan, Nick Lane and co-workers showed that mixtures of several single-chain amphiphiles, like those produced by abiotic chemistry, form vesicles better at about $70\,^\circ\mathrm C$ and in salty, strongly alkaline conditions, precisely those of alkaline hydrothermal chimneys. The disagreement between the two groups concerns mainly the composition of the mixtures and the concentration of divalent ions, and it is a good illustration of how far results depend on experimental choices.

**Mineral surfaces** matter too. In 2003 Martin Hanczyc, Shelly Fujikawa and Jack Szostak found that small amounts of montmorillonite, a clay that catalyses the polymerisation of RNA from activated nucleotides, speed up the transformation of fatty acid micelles into vesicles by about a hundred times. The clay particles often ended up inside the vesicles, and with them the RNA adsorbed on their surface: a way of bringing together in the same compartment the mineral catalyst, the polymers and the membrane.

::: approfondimento Membranes on other worlds
The membranes of life on Earth work in liquid water. On the icy moons with internal oceans, treated in the chapters [Europa and the oceans under the ice](unit:biology-28) and [Enceladus and its plumes](unit:biology-29), there is water, although the membranes would have to withstand the salinity and the pH of those oceans. On Titan, the large moon of Saturn described in the chapter [Titan, chemistry without water](unit:biology-30), the surface hosts lakes of liquid methane and ethane at about $-180\,^\circ\mathrm C$. In a non-polar solvent a bilayer with the heads inside and the tails outside would be the natural architecture. In 2015 James Stevenson, Jonathan Lunine and Paulette Clancy proposed with computer simulations that acrylonitrile, a small polar molecule present in the atmosphere of Titan, might form inverted membranes of this type, which they called **azotosomes**. In 2017 acrylonitrile was indeed detected in the atmosphere of Titan with the ALMA radio telescope. More accurate calculations, published in 2020 by Hilda Sandström and Martin Rahm, indicate however that these membranes would not form spontaneously, because acrylonitrile prefers to crystallise. The question of what boundaries life may have in a solvent other than water remains open.
:::

## Growing and dividing without proteins {#crescita}

A modern cell divides with an apparatus of proteins that narrows the membrane in the middle until the two daughters separate. A protocell had nothing of the kind. To reproduce it had to grow, that is, add molecules to its membrane, and then divide through the effect of external physical forces.

Growth is the simpler step. If micelles of the same fatty acid, prepared at alkaline pH, are added to a suspension of fatty acid vesicles, the micelles become unstable at the neutral pH of the suspension and the molecules they are made of insert themselves into the existing membranes. The vesicles grow. Division is more difficult, and the reason is geometrical.

::: esempio The geometry of division
A spherical vesicle of radius $R$ has surface area $A=4\pi R^2$ and volume $V=\tfrac43\pi R^3$. If it divided into two equal spheres keeping the total surface area, each daughter would have surface area $A/2$ and radius $R/\sqrt2$. The total volume of the daughters would be
$$2\cdot\tfrac43\pi\left(\frac{R}{\sqrt2}\right)^3=\frac{V}{\sqrt2}\simeq0.71\,V.$$
To divide without growing the vesicle would have to lose $29\%$ of its volume. By contrast, if the membrane doubles its area while the volume doubles, the vesicle has exactly the material to form two spheres identical to the mother; yet a single sphere with area $2A$ would enclose a volume $2^{3/2}V\simeq2.83\,V$, much more than the $2V$ available. The grown vesicle therefore has more membrane than a sphere needs, and must take on a different shape.
:::

::: figura divisione
{"w":600,"h":228,"items":[{"t":"circle","p":[70,100,34],"c":"body"},{"t":"poly","pts":[[104,100],[103.6,105.3],[102.3,110.5],[100.3,115.4],[97.5,120],[94,124],[90,127.5],[85.4,130.3],[80.5,132.3],[75.3,133.6],[70,134],[64.7,133.6],[59.5,132.3],[54.6,130.3],[50,127.5],[46,124],[42.5,120],[39.7,115.4],[37.7,110.5],[36.4,105.3],[36,100],[36.4,94.7],[37.7,89.5],[39.7,84.6],[42.5,80],[46,76],[50,72.5],[54.6,69.7],[59.5,67.7],[64.7,66.4],[70,66],[75.3,66.4],[80.5,67.7],[85.4,69.7],[90,72.5],[94,76],[97.5,80],[100.3,84.6],[102.3,89.5],[103.6,94.7]],"c":"force2","w":3,"close":true},{"t":"text","p":[70,158],"s":"area A, volume V","c":"ax","size":12},{"t":"arrow","p":[115,100,160,100],"c":"ax","w":2,"head":9},{"t":"text","p":[138,86],"s":"growth","c":"muted","size":11},{"t":"poly","pts":[[200,126],[198,125.9],[195.9,125.7],[193.9,125.3],[192,124.7],[190.1,124],[188.2,123.2],[186.4,122.2],[184.7,121],[183.1,119.8],[181.6,118.4],[180.2,116.9],[179,115.3],[177.8,113.6],[176.8,111.8],[176,109.9],[175.3,108],[174.7,106.1],[174.3,104.1],[174.1,102],[174,100],[174.1,98],[174.3,95.9],[174.7,93.9],[175.3,92],[176,90.1],[176.8,88.2],[177.8,86.4],[179,84.7],[180.2,83.1],[181.6,81.6],[183.1,80.2],[184.7,79],[186.4,77.8],[188.2,76.8],[190.1,76],[192,75.3],[193.9,74.7],[195.9,74.3],[198,74.1],[200,74],[330,74],[332,74.1],[334.1,74.3],[336.1,74.7],[338,75.3],[339.9,76],[341.8,76.8],[343.6,77.8],[345.3,79],[346.9,80.2],[348.4,81.6],[349.8,83.1],[351,84.7],[352.2,86.4],[353.2,88.2],[354,90.1],[354.7,92],[355.3,93.9],[355.7,95.9],[355.9,98],[356,100],[355.9,102],[355.7,104.1],[355.3,106.1],[354.7,108],[354,109.9],[353.2,111.8],[352.2,113.6],[351,115.3],[349.8,116.9],[348.4,118.4],[346.9,119.8],[345.3,121],[343.6,122.2],[341.8,123.2],[339.9,124],[338,124.7],[336.1,125.3],[334.1,125.7],[332,125.9],[330,126]],"c":"force2","w":3,"close":true},{"t":"text","p":[265,158],"s":"area 2A, volume 2V","c":"ax","size":12},{"t":"text","p":[265,176],"s":"too much membrane for a sphere","c":"muted","size":11},{"t":"arrow","p":[372,100,415,100],"c":"ax","w":2,"head":9},{"t":"text","p":[393,86],"s":"cut","c":"muted","size":11},{"t":"circle","p":[465,100,34],"c":"body"},{"t":"poly","pts":[[499,100],[498.6,105.3],[497.3,110.5],[495.3,115.4],[492.5,120],[489,124],[485,127.5],[480.4,130.3],[475.5,132.3],[470.3,133.6],[465,134],[459.7,133.6],[454.5,132.3],[449.6,130.3],[445,127.5],[441,124],[437.5,120],[434.7,115.4],[432.7,110.5],[431.4,105.3],[431,100],[431.4,94.7],[432.7,89.5],[434.7,84.6],[437.5,80],[441,76],[445,72.5],[449.6,69.7],[454.5,67.7],[459.7,66.4],[465,66],[470.3,66.4],[475.5,67.7],[480.4,69.7],[485,72.5],[489,76],[492.5,80],[495.3,84.6],[497.3,89.5],[498.6,94.7]],"c":"force2","w":3,"close":true},{"t":"circle","p":[545,100,34],"c":"body"},{"t":"poly","pts":[[579,100],[578.6,105.3],[577.3,110.5],[575.3,115.4],[572.5,120],[569,124],[565,127.5],[560.4,130.3],[555.5,132.3],[550.3,133.6],[545,134],[539.7,133.6],[534.5,132.3],[529.6,130.3],[525,127.5],[521,124],[517.5,120],[514.7,115.4],[512.7,110.5],[511.4,105.3],[511,100],[511.4,94.7],[512.7,89.5],[514.7,84.6],[517.5,80],[521,76],[525,72.5],[529.6,69.7],[534.5,67.7],[539.7,66.4],[545,66],[550.3,66.4],[555.5,67.7],[560.4,69.7],[565,72.5],[569,76],[572.5,80],[575.3,84.6],[577.3,89.5],[578.6,94.7]],"c":"force2","w":3,"close":true},{"t":"text","p":[505,158],"s":"two spheres equal to the first","c":"ax","size":12},{"t":"text","p":[300,214],"s":"a sphere of area 2A would enclose 2.83 V","c":"muted","size":11}]}
---
Why a growing vesicle changes shape. If the area of the membrane grows faster than the enclosed volume, the sphere is no longer enough to contain all the membrane and the vesicle lengthens; an elongated shape divides easily into two spheres equal to the starting vesicle.
:::

In 2009 Ting Zhu and Jack Szostak showed that this geometry is enough to produce division. Large vesicles of oleic acid, fed with micelles in a solution with solutes that cross the membrane slowly, grew in surface faster than in volume, because the water and the solutes could not enter rapidly enough. The spherical vesicles turned into long filaments. At that point a weak agitation of the liquid was enough, a shear stress comparable to that of a stream or a current, to break the filaments into many daughter vesicles, almost without loss of contents. The cycle of growth and division could be repeated several times, and the enclosed RNA was distributed among the daughters.

The experiment has a remarkable implication: to reproduce its envelope a protocell needs no proteins and no genes to control the process. It needs a supply of amphiphilic molecules and a moderately agitated environment. All the rest is physics.

### Why membranes changed {#evoluzione}

If fatty acid membranes were so suited to the first protocells, why do all modern cells use phospholipids? In 2011 Itay Budin and Jack Szostak proposed an answer based on simple experiments. When a fatty acid vesicle also contains a small fraction of phospholipids, the fatty acids leave it more slowly; the vesicle holds on better to the molecules it receives and grows at the expense of its neighbours without phospholipids. A protocell able to produce even a few phospholipids, for example thanks to a ribozyme, would have had a direct competitive advantage.

The advantage had a price, however. More phospholipids mean a less permeable membrane, and a protocell with an impermeable membrane can no longer feed on nucleotides and sugars taken from outside. The selective pressure would therefore have shifted towards two innovations: transport proteins, which open selective ways through, and an internal metabolism, which produces inside the cell the molecules that no longer enter. According to this scenario the evolution of membranes and that of metabolism pushed each other forward, one step at a time.

::: storia The main stages
The ideas and experiments of this chapter span more than three centuries: from Hooke’s cells to the discovery of the lipid nature and of the bilayer of membranes, from Bangham’s liposomes to the fluid mosaic model, from the vesicles obtained from the Murchison meteorite to the laboratory experiments on the growth and division of protocells, up to the synthesis of a cell with a minimal genome.
:::

::: figura linea-tempo
{"w":620,"h":200,"items":[{"t":"line","p":[20,120,600,120],"c":"ax","w":2},{"t":"line","p":[52,113,52,127],"c":"ax","w":2},{"t":"text","p":[52,146],"s":"1665","c":"force","size":12},{"t":"text","p":[52,164],"s":"Hooke","c":"ax","size":11},{"t":"text","p":[52,180],"s":"cells","c":"muted","size":10},{"t":"line","p":[116,113,116,127],"c":"ax","w":2},{"t":"text","p":[116,100],"s":"1899","c":"force","size":12},{"t":"text","p":[116,82],"s":"Overton","c":"ax","size":11},{"t":"text","p":[116,66],"s":"lipids","c":"muted","size":10},{"t":"line","p":[180,113,180,127],"c":"ax","w":2},{"t":"text","p":[180,146],"s":"1925","c":"force","size":12},{"t":"text","p":[180,164],"s":"Gorter and Grendel","c":"ax","size":11},{"t":"text","p":[180,180],"s":"bilayer","c":"muted","size":10},{"t":"line","p":[244,113,244,127],"c":"ax","w":2},{"t":"text","p":[244,100],"s":"1965","c":"force","size":12},{"t":"text","p":[244,82],"s":"Bangham","c":"ax","size":11},{"t":"text","p":[244,66],"s":"liposomes","c":"muted","size":10},{"t":"line","p":[308,113,308,127],"c":"ax","w":2},{"t":"text","p":[308,146],"s":"1972","c":"force","size":12},{"t":"text","p":[308,164],"s":"Singer and Nicolson","c":"ax","size":11},{"t":"text","p":[308,180],"s":"fluid mosaic","c":"muted","size":10},{"t":"line","p":[372,113,372,127],"c":"ax","w":2},{"t":"text","p":[372,100],"s":"1985","c":"force","size":12},{"t":"text","p":[372,82],"s":"Deamer","c":"ax","size":11},{"t":"text","p":[372,66],"s":"vesicles from Murchison","c":"muted","size":10},{"t":"line","p":[436,113,436,127],"c":"ax","w":2},{"t":"text","p":[436,146],"s":"2003","c":"force","size":12},{"t":"text","p":[436,164],"s":"Hanczyc et al.","c":"ax","size":11},{"t":"text","p":[436,180],"s":"clay","c":"muted","size":10},{"t":"line","p":[500,113,500,127],"c":"ax","w":2},{"t":"text","p":[500,100],"s":"2009","c":"force","size":12},{"t":"text","p":[500,82],"s":"Zhu and Szostak","c":"ax","size":11},{"t":"text","p":[500,66],"s":"division","c":"muted","size":10},{"t":"line","p":[564,113,564,127],"c":"ax","w":2},{"t":"text","p":[564,146],"s":"2016","c":"force","size":12},{"t":"text","p":[564,164],"s":"JCVI-syn3.0","c":"ax","size":11},{"t":"text","p":[564,180],"s":"minimal cell","c":"muted","size":10}]}
---
Some stages in the study of membranes and protocells. The dates are laid out in order, without respecting the scale of times.
:::

## From the protocell to the minimal cell {#cellula-minima}

A vesicle that grows and divides is not yet alive. To come closer to a cell it must contain molecules that are copied, and the copying must affect the fate of the compartment. At this point size matters in a way that is often overlooked.

::: esempio How many molecules fit in a protocell
A vesicle $100\un{nm}$ in diameter has an internal volume with a radius of about $46\un{nm}$. How many molecules of a solute at a concentration of $1\un{\mu M}$ does it contain on average? How many water molecules?

The internal volume is
$$\begin{aligned}V&=\tfrac43\pi(4.6\times10^{-8}\un{m})^3\\&\simeq4.08\times10^{-22}\un{m^3}\\&=4.08\times10^{-19}\un{L}.\end{aligned}$$
The average number of solute molecules is
$$\begin{aligned}\bar N&=cVN_A\\&=10^{-6}\cdot4.08\times10^{-19}\cdot6.02\times10^{23}\\&\simeq0.25.\end{aligned}$$
On average one vesicle in four contains a molecule. Pure water has a concentration of about $55.5\un{mol/L}$, and the water molecules are about $1.4\times10^{7}$. A single molecule in that volume corresponds to a concentration of
$$\frac{1}{VN_A}\simeq4\times10^{-6}\un{mol/L},$$
that is, about $4\un{\mu M}$.
:::

The result overturns intuition. A protocell of a hundred nanometres can contain tens of millions of water molecules, while of a rare molecule, such as a strand of RNA able to catalyse a reaction, it contains none or one. On these scales chemistry stops being a matter of average concentrations and becomes a matter of single molecules, and the presence or absence of one molecule makes the difference between an active protocell and an inert one (figure 12).

::: figura incapsulamento
{"w":600,"h":300,"items":[{"t":"axes","o":[90,270],"x":[330,"log₁₀(d / m)"],"y":[245,"log₁₀(molecules)"],"sx":62,"sy":15,"xt":[[0,"−8"],[1,"−7"],[2,"−6"],[3,"−5"]],"yt":[[0,"−4"],[4,"0"],[8,"4"],[12,"8"],[16,"12"]]},{"t":"plot","o":[90,270],"sx":62,"sy":15,"pts":[[0,0.4987495],[3.4,10.6987495]],"c":"force3","w":2.4},{"t":"text","p":[306.8,109.5],"s":"1 µM","c":"force3","size":12,"a":"start"},{"t":"plot","o":[90,270],"sx":62,"sy":15,"pts":[[0,3.4987495],[3.4,13.6987495]],"c":"force2","w":2.4},{"t":"text","p":[306.8,64.5],"s":"1 mM","c":"force2","size":12,"a":"start"},{"t":"line","p":[90,210,300.8,210],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[306.8,214],"s":"one molecule","c":"muted","size":11,"a":"start"},{"t":"line","p":[152,270,152,60],"c":"muted","w":1,"dash":true},{"t":"text","p":[156,60],"s":"100 nm","c":"muted","size":11,"a":"start"},{"t":"line","p":[214,270,214,60],"c":"muted","w":1,"dash":true},{"t":"text","p":[218,60],"s":"1 µm","c":"muted","size":11,"a":"start"}]}
---
Average number of molecules of a solute enclosed in a vesicle, as a function of the diameter, for two concentrations. Below the dashed line the average number is less than one: most of the vesicles contain no molecule. At $1\un{\mu M}$ the threshold falls around a diameter of $100\un{nm}$.
:::

When the average number $\bar N$ is small, the actual number of molecules in a vesicle follows the **Poisson distribution**: the probability of finding exactly $k$ of them is $\bar N^k e^{-\bar N}/k!$, and the probability of finding at least one is $1-e^{-\bar N}$. With $\bar N=0.25$ only $22\%$ of the vesicles contain at least one copy. If a protocell needs two different molecules, each with the same average number, the probability of having both drops below $5\%$. This is one of the reasons why some models prefer larger protocells, or mechanisms that concentrate the molecules before encapsulation, such as adsorption on clays or the drying of pools.

### How small a cell can be {#minima}

The smallest modern cells have diameters of a few hundred nanometres and genomes of a few hundred thousand bases. In 2016 the group of Clyde Hutchison and J. Craig Venter built by chemical synthesis the genome of a bacterium reduced to the essentials, called JCVI-syn3.0: $531{,}000$ base pairs and $473$ genes, fewer than any autonomous organism known in nature. The cell divides about every three hours. Among the remaining genes, $149$ have an unknown biological function: even the simplest cell we know how to build contains parts whose role we do not understand.

The comparison between JCVI-syn3.0 and a fatty acid protocell measures the distance that evolution has covered. The minimal cell needs hundreds of proteins to copy the DNA, to transcribe and translate it, to build the membranes and to transport the nutrients. The protocell has only a membrane that forms by itself and, in the best of cases, a few strands of RNA. In between are the stages treated in the following chapters: the appearance of a genetic system able to be copied, of a code to translate it into proteins and of a metabolism.

The questions about life in the rest of the universe also pass through here. An extraterrestrial organism might use molecules different from ours, though it would need a boundary to separate its interior from the environment. The search for amphiphilic molecules, for vesicles or for fossil cellular structures is therefore part of the search for life on Mars, in the icy moons and in the samples brought to Earth by space missions. The chapter [Cells, scale and surface](unit:biology-02) discusses the case of the Martian meteorite ALH84001, in which structures of a few tens of nanometres were described and interpreted as possible microfossils: precisely the considerations of this chapter on the number of molecules contained in such small volumes are one of the strongest arguments against that interpretation.

## An experiment: osmosis in an egg without a shell {#esperienza}

The membrane that wraps a hen’s egg, under the shell, is a natural semipermeable membrane and allows osmosis to be observed with the naked eye.

::: metodo The naked egg
**Materials.** Three raw eggs, white vinegar, distilled or tap water, concentrated sugar syrup (or glucose syrup), three jars with lids, a kitchen balance with a resolution of one gram, a spoon.

**Procedure.** Immerse the eggs in the vinegar for one or two days, until the calcium carbonate shell dissolves completely; the bubbles that form are carbon dioxide. Gently rinse the eggs, now wrapped only in their membranes, dry them and weigh them. Put one egg in water, one in the syrup, one back in vinegar for comparison. After twenty-four hours dry and weigh each egg again.

**Analysis.** Calculate the percentage change in mass of each egg. The egg in water increases in mass and swells; the one in the syrup decreases and goes limp. Explain the results with the direction of the flow of water and estimate, with the van ’t Hoff equation, the osmotic pressure of a syrup that contains $500\un{g}$ of sucrose per litre, whose molar mass is $342\un{g/mol}$.

**Safety.** Raw eggs may contain bacteria: wash your hands, do not taste, dispose of the eggs at the end. Vinegar is a weak acid: avoid contact with the eyes.
:::

The experiment shows on a large scale what a protocell goes through on a small one. The syrup has an osmotic pressure of tens of atmospheres, well beyond the validity of van ’t Hoff’s law, and the egg gives up water; in water the egg absorbs water until the membrane is taut. A vesicle made of a single bilayer of molecules, thousands of times thinner than the membrane of the egg, is exposed to the same forces.

## Common mistakes {#errori}

::: errore Confusing micelle and vesicle
A micelle has no water inside and cannot contain polar molecules such as RNA. The compartment of a protocell is a vesicle, that is, a closed bilayer that encloses a volume of water.
:::

::: errore Thinking that the membrane blocks water
A lipid bilayer is a barrier for ions and for large polar molecules; water crosses it in milliseconds even without channels. This is why a cell without a wall reacts at once to differences in concentration.
:::

::: errore Getting the direction of osmosis wrong
Water moves from the more dilute solution to the more concentrated one, that is, towards the side where the solute that does not cross the membrane is more abundant. What counts is the concentration of the particles that do not pass, whatever other substances are dissolved.
:::

::: errore Forgetting the dissociation factor
A salt such as sodium chloride separates into two ions, and its osmotic pressure is about double that of a sugar at the same molar concentration.
:::

::: errore Overlooking the sign of the charge in the Nernst equation
For a negative ion $z=-1$ and the equilibrium potential changes sign with respect to a positive ion with the same ratio of concentrations.
:::

::: errore Applying average concentrations to tiny volumes
In a vesicle of a hundred nanometres a concentration of $1\un{\mu M}$ corresponds on average to a quarter of a molecule. On these scales we have to reason with the number of molecules and with Poisson statistics.
:::

::: errore Considering protocells living organisms
Fatty acid vesicles grow, divide and compete, yet they have no genetic system that replicates autonomously. They are models of an intermediate stage, useful for understanding which properties of life can arise from physics alone.
:::

## Summary {#sintesi}

::: sintesi In short
- Amphiphilic molecules have a hydrophilic part and a hydrophobic one and, above a critical concentration, aggregate spontaneously through the hydrophobic effect. The shape of the molecule decides the aggregate: one chain favours micelles, two chains bilayers.
- A closed bilayer forms a vesicle, which encloses a volume of water and is the model of cell membranes and of the compartments of protocells.
- The critical concentration drops rapidly with the length of the chains: nanomolar for modern phospholipids, tens of millimolar for short fatty acids of prebiotic origin.
- The modern membrane is a fluid phospholipid bilayer, $4$–$5\un{nm}$ thick, with proteins that regulate the passage of substances. Bacteria and eukaryotes on one side, archaea on the other, build lipids in different ways.
- Passive passage follows Fick’s law, $J=P\,\Delta c$; the time to equilibrate a spherical compartment is $\tau=r/(3P)$. Permeabilities cover about nine orders of magnitude.
- Osmosis moves water towards the solute that does not pass; the osmotic pressure is $\Pi=icRT$. For ions the electric potential counts too, and the equilibrium potential is given by the Nernst equation.
- Fatty acid membranes are dynamic, permeable to nucleotides, resistant to heat and sensitive to salt and to divalent ions: suited to heterotrophic protocells in fresh water or in hydrothermal environments with the right composition.
- Molecules able to form vesicles are found in carbonaceous meteorites and form in irradiated interstellar ices.
- Vesicles grow by incorporating amphiphiles, lengthen when the area grows more than the volume and divide through agitation; the enclosed RNA makes them grow at the expense of empty vesicles.
- In a protocell of a hundred nanometres rare molecules number a few units: the chemistry of the origins is a chemistry of single molecules.
:::

## Glossary {#glossario}

- **Amphiphile**: molecule with a hydrophilic part and a hydrophobic one.
- **Archaea**: one of the three domains of life, with membranes made of isoprenoid lipids joined by ether bonds to glycerol-1-phosphate.
- **Coacervate**: liquid drop without a membrane, formed by phase separation of molecules of opposite charge.
- **Permeability coefficient**: constant $P$ that links the flux through a membrane to the difference in concentration.
- **Critical aggregation concentration**: concentration above which an amphiphile forms micelles or vesicles.
- **Bilayer**: film of two layers of amphiphilic molecules with their tails facing each other.
- **Hydrophobic effect**: tendency of non-polar substances to gather away from water, due mainly to the entropy of water.
- **Heterotroph**: organism, or protocell, that obtains its molecular building blocks from the environment.
- **Liposome**: vesicle formed of phospholipids.
- **Micelle**: aggregate of amphiphiles with the tails inside and no enclosed water.
- **Fluid mosaic**: model of the membrane as a two-dimensional liquid of lipids with proteins embedded in it.
- **Osmosis**: passage of water through a semipermeable membrane towards the more concentrated solution.
- **Packing parameter**: ratio $v/(a_0l_c)$ that predicts the shape of the aggregates.
- **Nernst potential**: potential difference for which an ion is in equilibrium across the membrane.
- **Osmotic pressure**: pressure that stops the osmotic flow, $\Pi=icRT$ for dilute solutions.
- **Protocell**: compartment formed spontaneously that contains or can acquire informational and catalytic molecules.
- **Vesicle**: closed bilayer that encloses a volume of water.

## Exercises {#esercizi}

::: esercizio Micelle or vesicle [base]
A solution contains nucleotides and an amphiphile that, depending on the pH, forms either micelles or vesicles. In which of the two cases can the aggregates enclose the nucleotides? Why?
>>> soluzione
Only the vesicles. A micelle has an interior of hydrocarbon chains alone, without water, where polar and charged molecules such as nucleotides do not dissolve. A vesicle is a closed bilayer that encloses a volume of water, in which the nucleotides remain dissolved.
:::

::: esercizio Vesicles in a pool [base]
In a pool the total concentration of decanoic acid is $35\un{mM}$ and the critical concentration, at the pH of the pool, is $20\un{mM}$. What fraction of the molecules is in the vesicles?
>>> soluzione
In the vesicles there are $35-20=15\un{mM}$, so the fraction is $15/35\simeq0.43$, that is, about $43\%$.
:::

::: esercizio Pressure of a sugar solution [base]
What osmotic pressure has a $50\un{mM}$ glucose solution at $25\,^\circ\mathrm C$, separated from pure water by a membrane that holds back the glucose? Express the result in kilopascals and in atmospheres.
>>> soluzione
With $c=50\un{mol/m^3}$ and $i=1$:
$$\begin{aligned}\Pi&=50\cdot8.314\cdot298.15\un{Pa}\\&\simeq1.24\times10^5\un{Pa},\end{aligned}$$
that is, $124\un{kPa}$, about $1.22\un{atm}$.
:::

::: esercizio Water in a bacterium [base]
Estimate the characteristic time with which water equilibrates the interior of a spherical cell of radius $1\un{\mu m}$, with a phospholipid membrane of permeability $P=2\times10^{-3}\un{cm/s}$.
>>> soluzione
With $r=1\times10^{-4}\un{cm}$:
$$\tau=\frac{r}{3P}=\frac{10^{-4}}{6\times10^{-3}}\un{s}\simeq1.7\times10^{-2}\un{s},$$
about seventeen milliseconds.
:::

::: esercizio The potential of chloride [base]
The chloride ion has concentration $10\un{mM}$ inside a cell and $110\un{mM}$ outside. What is its equilibrium potential at $37\,^\circ\mathrm C$?
>>> soluzione
With $z=-1$ and $RT/F\simeq26.73\un{mV}$:
$$E=\frac{26.73\un{mV}}{-1}\ln\frac{110}{10}\simeq-64.1\un{mV}.$$
The ion is negative and more concentrated outside: it is in equilibrium when the interior is negative, because the electric repulsion balances the tendency to enter.
:::

::: esercizio Water in a vesicle [base]
How many water molecules does a spherical vesicle with an internal diameter of $200\un{nm}$ contain? Take the concentration of water as $55.5\un{mol/L}$.
>>> soluzione
The volume is
$$\begin{aligned}V&=\tfrac43\pi(10^{-7}\un{m})^3\simeq4.19\times10^{-21}\un{m^3}\\&=4.19\times10^{-18}\un{L}.\end{aligned}$$
The number of molecules is
$$\begin{aligned}N&=55.5\cdot4.19\times10^{-18}\cdot6.02\times10^{23}\\&\simeq1.4\times10^{8}.\end{aligned}$$
:::

::: esercizio Modern and ancient membranes [base]
Explain why a protocell with a membrane of modern phospholipids alone would have had difficulty in feeding on nucleotides present in the environment, while a protocell with a fatty acid membrane could do so.
>>> soluzione
Bilayers of long-chain phospholipids are almost impermeable to large, charged polar molecules: nucleotides would take very long times to cross them. Fatty acid membranes are more dynamic and less compact, and let nucleotides through while holding back polymers. Without transport proteins, only the second type allows the building blocks to be imported from outside.
:::

::: esercizio Lipids in a larger vesicle [medio]
How many phospholipid molecules form a vesicle with an external diameter of $200\un{nm}$, if the bilayer is $4\un{nm}$ thick and every molecule occupies $0.64\un{nm^2}$?
>>> soluzione
The outer layer has radius $100\un{nm}$, the inner one $96\un{nm}$:
$$\begin{aligned}A_{\mathrm{ext}}&=4\pi\,(100\un{nm})^2\\&\simeq1.257\times10^5\un{nm^2},\\ A_{\mathrm{int}}&=4\pi\,(96\un{nm})^2\\&\simeq1.158\times10^5\un{nm^2}.\end{aligned}$$
The sum of the two areas is $2.415\times10^5\un{nm^2}$, so
$$N=\frac{2.415\times10^5}{0.64}\simeq3.8\times10^5$$
molecules.
:::

::: esercizio Charged heads and neutral heads [medio]
A molecule has a single saturated chain of twelve carbon atoms. With Tanford’s estimates calculate the packing parameter when the head occupies $60\un{Å^2}$, because almost all the heads are charged, and when it occupies $35\un{Å^2}$, because half of the heads are neutral. Which aggregate forms in the two cases?
>>> soluzione
$v=27.4+26.9\cdot12\simeq350\un{Å^3}$ and $l_c=1.5+1.265\cdot12\simeq16.7\un{Å}$. With $a_0=60\un{Å^2}$ we have $p=350/(60\cdot16.7)\simeq0.35$, in the range of elongated micelles. With $a_0=35\un{Å^2}$ we have $p\simeq0.60$, in the range of bilayers. This is why fatty acids form vesicles only near the pK of the head.
:::

::: esercizio Half of the glucose [medio]
A phospholipid vesicle of radius $1\un{\mu m}$, initially without glucose, is immersed in a glucose solution. With $P=1\times10^{-10}\un{cm/s}$, after how long does the internal concentration reach half of the external one?
>>> soluzione
The characteristic time is
$$\tau=\frac{r}{3P}=\frac{10^{-4}}{3\times10^{-10}}\un{s}\simeq3.3\times10^5\un{s}.$$
Half is reached when $e^{-t/\tau}=1/2$, that is, for $t=\tau\ln2\simeq2.3\times10^5\un{s}$, about 64 hours, almost three days.
:::

::: esercizio Potassium leaves [medio]
In the animal cell of the example on potassium ($150\un{mM}$ inside, $5\un{mM}$ outside) the membrane potential is $-70\un{mV}$. Calculate at $37\,^\circ\mathrm C$ the change in Gibbs energy for the exit of one mole of potassium ions. Is the passage spontaneous?
>>> soluzione
For the exit the concentrations swap roles and the ion passes from $-70\un{mV}$ to $0$:
$$\begin{aligned}\Delta G&=RT\ln\frac{5}{150}+F\cdot0.070\un{V}\\&\simeq(-8.77+6.75)\un{kJ/mol}\\&\simeq-2.0\un{kJ/mol}.\end{aligned}$$
The passage is spontaneous, although the push is small: the membrane potential is close to the equilibrium potential of potassium, $-91\un{mV}$.
:::

::: esercizio Tension of a swollen membrane [medio]
A vesicle of radius $50\un{nm}$ sustains an osmotic pressure difference of $24.8\un{kPa}$. With Laplace’s law for a sphere, $\Delta p=2\sigma/r$, calculate the tension $\sigma$ of the membrane.
>>> soluzione
$$\begin{aligned}\sigma&=\frac{\Delta p\,r}{2}\\&=\frac{2.48\times10^4\cdot5\times10^{-8}}{2}\un{N/m}\\&\simeq6.2\times10^{-4}\un{N/m},\end{aligned}$$
that is, about $0.62\un{mN/m}$. The larger the vesicle, the tauter the membrane at the same pressure: this is why large vesicles are more sensitive to osmotic shocks.
:::

::: esercizio Growing to divide [medio]
A spherical vesicle doubles the surface of its membrane. By how much must the enclosed volume increase for it to be able to divide into two spheres identical to the starting vesicle? And if the volume did not change, what would happen to the daughters?
>>> soluzione
Two spheres identical to the mother have total area $2A$ and total volume $2V$: the volume must double. If the volume stayed $V$, each daughter would have the membrane of a sphere of volume $V$ with only half of that volume to enclose: they would be limp, and far from spherical, until they absorbed water.
:::

::: esercizio One molecule per vesicle [medio]
In a population of vesicles the average number of copies of a ribozyme per vesicle is $0.25$. With the Poisson distribution, what fraction of the vesicles contains at least one copy? If two different ribozymes are needed, each with average $0.25$ and independent, what fraction contains both?
>>> soluzione
$P(\geq1)=1-e^{-0.25}\simeq0.221$, that is, $22\%$. For two independent molecules the probability is the product, $0.221^2\simeq0.049$, less than $5\%$.
:::

::: esercizio Feeding on micelles [medio]
A vesicle of $100\un{nm}$ has a membrane of about $9.1\times10^4$ molecules. Assuming that it incorporates on average $50$ molecules per second from micelles present in the solution, how long does it take to double its membrane?
>>> soluzione
Another $9.1\times10^4$ molecules are needed: $t=9.1\times10^4/50\un{s}\simeq1.8\times10^3\un{s}$, about half an hour.
:::

::: esercizio Filling almost all the vesicles [avanzato]
The $100\un{nm}$ vesicles of the example on encapsulation have an internal volume of $4.08\times10^{-19}\un{L}$. What concentration must a solute have for $95\%$ of the vesicles to contain at least one molecule of it?
>>> soluzione
We need $1-e^{-\bar N}=0.95$, that is, $\bar N=-\ln0.05\simeq3.0$. Since one molecule per vesicle corresponds to about $4.07\un{\mu M}$, the concentration required is
$$c\simeq3.0\cdot4.07\un{\mu M}\simeq12\un{\mu M}.$$
:::

::: esercizio An hour or a day [avanzato]
A phospholipid vesicle of radius $50\un{nm}$ is immersed in a glucose solution. With $P=1\times10^{-10}\un{cm/s}$, what fraction of the external concentration has it reached inside after an hour? And after a day?
>>> soluzione
The characteristic time is
$$\tau=\frac{5\times10^{-6}}{3\times10^{-10}}\un{s}\simeq1.67\times10^4\un{s}.$$
After an hour, $t/\tau\simeq0.216$ and $1-e^{-0.216}\simeq0.19$. After a day, $t/\tau\simeq5.18$ and $1-e^{-5.18}\simeq0.994$. In an hour less than a fifth of the glucose enters; in a day equilibrium is practically reached.
:::

::: esercizio Protons as currency [avanzato]
At $25\,^\circ\mathrm C$ what difference in pH between the two sides of a membrane is equivalent, for protons, to a potential difference of $150\un{mV}$? How much Gibbs energy is released by one mole of protons crossing a membrane with a difference of four pH units, in the absence of an electric potential? How many moles of protons are needed, at the least, to synthesise one mole of ATP in standard conditions, if the hydrolysis of ATP releases $30.5\un{kJ/mol}$?
>>> soluzione
At $25\,^\circ\mathrm C$ the factor $RT\ln10/F$ is $59.2\un{mV}$, so $150/59.2\simeq2.5$ pH units. For a difference of four units:
$$\Delta G=-RT\ln10^4\simeq-22.8\un{kJ/mol}.$$
Since $30.5/22.8\simeq1.34$, a single mole of protons is insufficient and at least two are needed. In real cells, where ATP is far from standard conditions, more are needed.
:::

::: esercizio Dividing into four [avanzato]
A spherical vesicle of radius $R$ breaks up into four equal spherical vesicles without changing the total area of the membrane. What is the radius of the daughters? What fraction of the initial volume can they enclose?
>>> soluzione
Each daughter has area $\pi R^2$, so radius $R/2$. The total volume is $4\cdot\tfrac43\pi(R/2)^3=\tfrac12\cdot\tfrac43\pi R^3$: half of the initial volume. The other half of the water has to leave, and this is why break-up is easier when the solutes cross the membrane or when the vesicle is deflated.
:::

::: esercizio A protocell carried to the sea [avanzato]
A protocell formed in a freshwater spring contains solutes that do not cross the membrane, for a particle concentration of $0.1\un{mol/L}$. A current carries it into sea water, with about $1.1\un{mol/L}$ of particles that do not cross the membrane. Calculate the difference in osmotic pressure at $25\,^\circ\mathrm C$ and the fraction of the initial volume to which the protocell shrinks, assuming that it loses only water and that the new equilibrium is reached when the internal and external concentrations are equal.
>>> soluzione
The difference in concentration is $1.0\un{mol/L}=1000\un{mol/m^3}$:
$$\begin{aligned}\Delta\Pi&=1000\cdot8.314\cdot298.15\un{Pa}\\&\simeq2.5\un{MPa}.\end{aligned}$$
Water leaves until the internal concentration rises from $0.1$ to $1.1\un{mol/L}$: the volume shrinks to $0.1/1.1\simeq0.091$, about $9\%$ of the initial value. The vesicle collapses, and the excess membrane tends to detach in smaller vesicles or to fold.
:::

::: esercizio The sums of Gorter and Grendel [avanzato]
In an experiment similar to that of 1925 the lipids extracted from $4.7\times10^9$ red blood cells, spread in a layer one molecule thick on water, cover $0.98\un{m^2}$. Every red blood cell has a surface area of about $99\un{\mu m^2}$. What can be deduced about the structure of the membrane?
>>> soluzione
The total surface area of the cells is $4.7\times10^9\cdot99\times10^{-12}\un{m^2}\simeq0.465\un{m^2}$. The ratio between the area of the monolayer and that of the cells is $0.98/0.465\simeq2.1$: the lipids are enough to cover the surface of the cells twice, so the membrane is a bilayer. Gorter and Grendel reached the right conclusion even though, as was later discovered, they underestimated both the area of the cells and the amount of lipids, two errors that compensated each other.
:::

::: esercizio Nernst in a hot spring [avanzato]
Calculate the equilibrium potential of a positive monovalent ion with an external/internal concentration ratio of 30, at $37\,^\circ\mathrm C$ and at $70\,^\circ\mathrm C$. By how many millivolts does the potential change for every factor of ten at $70\,^\circ\mathrm C$?
>>> soluzione
At $37\,^\circ\mathrm C$, $RT/F=26.73\un{mV}$ and $E=26.73\ln30\simeq90.9\un{mV}$. At $70\,^\circ\mathrm C$, $RT/F=29.57\un{mV}$ and $E\simeq100.6\un{mV}$. At that temperature the potential changes by $29.57\cdot\ln10\simeq68.1\un{mV}$ for every factor of ten.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §9.1 (self-assembly and encapsulation) and §9.2 (protocells, transport, osmosis and minimal genome), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §5.1 (structure of membranes and box on the first membranes in Case 1), §5.2 (transport and cell wall) and §26.1 (bacteria and archaea). Data and experiments come from the following primary sources.

1. J. N. Israelachvili, D. J. Mitchell, B. W. Ninham, *Journal of the Chemical Society, Faraday Transactions 2* 72, 1525 (1976): packing parameter; C. Tanford, *The Hydrophobic Effect*, Wiley, 1973 and 1980: hydrophobic effect, volume and length of the chains.
2. Avanti Polar Lipids, *Critical Micelle Concentrations*: critical micelle concentrations of saturated phosphatidylcholines (figure 4); R. Smith, C. Tanford, *Journal of Molecular Biology* 67, 75 (1972).
3. N. Kučerka, M.-P. Nieh, J. Katsaras, *Biochimica et Biophysica Acta* 1808, 2761 (2011): area per molecule of POPC, $64.3\un{Å^2}$.
4. C. L. Apel, D. W. Deamer, M. N. Mautner, *Biochimica et Biophysica Acta* 1559, 1 (2002): vesicles of octanoic and nonanoic acids and the role of alcohols; T. Namani, P. Walde, *Langmuir* 21, 6210 (2005): pH range of decanoic acid vesicles and monomer concentration at pH 7.
5. W. Stillwell, *An Introduction to Biological Membranes*, 2nd edition, Elsevier, 2016, chapter on transport: orders of magnitude of the permeability coefficients of bilayers; BioNumbers, ID 110810: permeability of lecithin vesicles to glucose.
6. E. Gorter, F. Grendel, *Journal of Experimental Medicine* 41, 439 (1925); A. D. Bangham, M. M. Standish, J. C. Watkins, *Journal of Molecular Biology* 13, 238 (1965); S. J. Singer, G. L. Nicolson, *Science* 175, 720 (1972).
7. J. Lombard, P. López-García, D. Moreira, *Nature Reviews Microbiology* 10, 507 (2012): lipid divide; V. Sojo, A. Pomiankowski, N. Lane, *PLoS Biology* 12, e1001926 (2014).
8. J. W. Szostak, D. P. Bartel, P. L. Luisi, *Nature* 409, 387 (2001): programme of the minimal protocell.
9. M. M. Hanczyc, S. M. Fujikawa, J. W. Szostak, *Science* 302, 618 (2003): acceleration by montmorillonite, growth and division by extrusion.
10. I. A. Chen, R. W. Roberts, J. W. Szostak, *Science* 305, 1474 (2004): competition between protocells through the osmotic effect.
11. S. S. Mansy and co-workers, *Nature* 454, 122 (2008): permeability to nucleotides and chemical copying in a protocell; S. S. Mansy, J. W. Szostak, *PNAS* 105, 13351 (2008): thermal stability from $0$ to $100\,^\circ\mathrm C$.
12. T. F. Zhu, J. W. Szostak, *Journal of the American Chemical Society* 131, 5705 (2009): filamentous growth and division by shear stress.
13. I. Budin, J. W. Szostak, *PNAS* 108, 5249 (2011): competitive advantage of phospholipids.
14. D. W. Deamer, *Nature* 317, 792 (1985); D. W. Deamer, R. M. Pashley, *Origins of Life and Evolution of the Biosphere* 19, 21 (1989): vesicles from the amphiphiles of the Murchison meteorite.
15. J. P. Dworkin, D. W. Deamer, S. A. Sandford, L. J. Allamandola, *PNAS* 98, 815 (2001): amphiphiles produced in simulated interstellar ices.
16. P.-A. Monnard, C. L. Apel, A. Kanavarioti, D. W. Deamer, *Astrobiology* 2, 139 (2002); D. Milshteyn, B. Damer, J. Havig, D. Deamer, *Life* 8, 11 (2018): effect of salts and of sea water; B. Damer, D. Deamer, *Astrobiology* 20, 429 (2020): hot spring hypothesis.
17. S. F. Jordan and co-workers, *Nature Ecology & Evolution* 3, 1705 (2019): vesicles of mixed amphiphiles in alkaline hydrothermal conditions.
18. T. M. McCollom, G. Ritter, B. R. T. Simoneit, *Origins of Life and Evolution of the Biosphere* 29, 153 (1999): Fischer-Tropsch type synthesis of fatty acids.
19. J. Stevenson, J. Lunine, P. Clancy, *Science Advances* 1, e1400067 (2015); M. Y. Palmer and co-workers, *Science Advances* 3, e1700022 (2017); H. Sandström, M. Rahm, *Science Advances* 6, eaax0272 (2020): azotosomes and acrylonitrile on Titan.
20. C. A. Hutchison III and co-workers, *Science* 351, aad6253 (2016): minimal genome JCVI-syn3.0.
21. Constants: R, F and $N_A$ from the CODATA 2022 values.
