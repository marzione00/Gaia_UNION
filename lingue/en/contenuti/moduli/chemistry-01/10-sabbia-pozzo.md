---
id: m10
titolo: The sand of the well
sottotitolo: A mine mud from which to recover an iron mineral and clean water, with three solutions compared
tipo: caso
livello: applica
minuti: 40
luogo: sito:miniera
concetti: separation techniques; homogeneous and heterogeneous mixtures; pure substances and mixtures; floating and relative density; density of mixtures
fonti: B. A. Wills, J. A. Finch, Wills’ Mineral Processing Technology, 8th edition, Butterworth-Heinemann, 2016, chapters on classification, on gravity concentration and on magnetic separation; G. G. Stokes, On the effect of the internal friction of fluids on the motion of pendulums, Transactions of the Cambridge Philosophical Society 9 (1851) 8-106; Book of the galaxy, chapter “Matter, properties and density”, paragraph “Separating mixtures”
c-mu: 0.00091
c-d: 5e-5
c-vq: (2650-997)*g*d^2/(18*mu)*100
c-vm: (5180-997)*g*d^2/(18*mu)*100
c-rq: vm/vq
c-eq: sqrt((5180-997)/(2650-997))
c-dc: 2e-6
c-vc: (2650-997)*g*dc^2/(18*mu)*100*3600
c-tc: 100/vc
c-ev: 2.44e9/3.6e6
---
## The problem {#problema}

The mine up the valley from {{colonia}} extracts a dark grey mud from the bottom of a well. The mine register describes its composition: about 60% by mass of quartz grains, 25% of grains of magnetite, an iron oxide that the colony wants to use to produce metal, 10% of extremely fine clay and the rest brackish water, with a few grams of dissolved salts per litre. The head of the mine asks for two things: to separate the magnetite from the rest with the least possible expense of energy, and to recover the water, which on the planet {{pianeta}} is precious, at least clean enough to be reused in washing.

Before choosing a method it is worth classifying the mixture. The mud is a heterogeneous mixture: the grains of quartz and magnetite and the clay particles stay distinguishable, and can be separated with mechanical methods. The brackish water is instead a homogeneous mixture, a solution: the salts are dispersed as ions among the water molecules, and no filter holds them back.

## The properties to exploit {#proprieta}

Every separation technique exploits a difference in properties between the components. In the mud the useful differences are three. Size: the sand grains measure tenths of a millimetre, the clay particles a few micrometres. Density: quartz has 2.65 grams per cubic centimetre, magnetite 5.18. Magnetic behaviour: magnetite is strongly attracted by a magnet, quartz and clay are not. For the brackish water the useful property is volatility: water evaporates, salts do not.

## First solution: separating by density {#gravita}

In still water a grain settles at constant speed, when the buoyant force and the viscous resistance of the liquid balance the weight. For small grains the speed follows the law that George Gabriel Stokes derived in 1851:

$$v = \frac{(\rho_p - \rho_f)\, g\, d^2}{18\,\mu} ,$$

where $\rho_p$ and $\rho_f$ are the densities of the grain and of the liquid, $d$ the diameter of the grain and $\mu$ the viscosity of the liquid, about 0.00091 pascal seconds for water at 25 degrees. With the gravity of {{pianeta}}, {{g|2}} metres per second squared, a quartz grain of five hundredths of a millimetre settles at about {{vq|2}} centimetres per second, a magnetite grain of the same size at about {{vm|2}}: {{rq|1}} times faster. On this difference rest the gravity separators, such as shaking tables and jigs, which let the heavy grains settle while a current of water carries the light ones away.

The formula also shows a limit. The speed depends on the square of the diameter, so a larger quartz grain can fall as fast as a smaller magnetite one. The two settle at the same speed when the ratio between the diameters is about {{eq|2}}. This is why gravity separation works well only on a sand already classified by size, with a preliminary sieving that collects in each fraction grains of similar diameter.

## Second solution: the magnet {#magnete}

The magnetite can be separated with a rotating drum with permanent magnets, over which the mud flows in a thin film: the magnetic grains stick to the drum and are collected on the other side, the others slide away. The method takes little energy, works on fine grains too and gives a purer concentrate than gravity separation, because it exploits a property that quartz does not possess at all. Its limit is its specificity: it holds for strongly magnetic minerals, and if tomorrow the colony wanted to recover a non-magnetic mineral, such as the cassiterite from which tin is obtained, another method would be needed.

## Third solution: the water {#acqua}

With the sands removed, the water stays cloudy because of the clay. A clay particle of two micrometres settles, according to the same Stokes’ law, at about {{vc|2}} centimetres an hour: in a tank one metre deep it would take about {{tc|0}} hours for all of it to settle. Sedimentation is speeded up by adding a flocculant, a substance that makes the particles aggregate into larger flocs: a floc of fifty micrometres, even if porous and less dense than quartz, settles hundreds of times faster than an isolated particle. After the settling a filtration through sand holds back the rest.

The clarified water still contains the dissolved salts. For washing the minerals it is good enough; for irrigating the greenhouses it is not. Separating the salts requires distillation or reverse osmosis. Distillation is simple but costly: to evaporate a cubic metre of water takes about 2.44 billion joules, that is {{ev|0}} kilowatt-hours, unless the heat of condensation is recovered. Reverse osmosis pushes the water through a membrane that holds back the ions, and modern plants on Earth for sea water consume a few kilowatt-hours per cubic metre; for brackish water, which is less concentrated, even less is enough.

## A discarded alternative: dense liquids {#liquidi}

In mineralogy laboratories minerals are separated by density in a more direct way: the sand is poured into a liquid with a density intermediate between those of the two minerals, and one floats while the other sinks. Bromoform, with a density of 2.89 grams per cubic centimetre, makes quartz float and magnetite sink; solutions of sodium polytungstate reach about 3.1 and have replaced in many laboratories the organic liquids, which are toxic. The method is precise, because it separates grains of any size on the basis of density alone, and solves the problem of small and large grains that settle together.

For the mine of {{colonia}}, however, it remains a laboratory method. Treating tonnes of mud would require tonnes of dense liquid, costly to produce and to recover, and every loss would scatter in the environment a toxic substance or a tungsten salt. The colony’s laboratory uses it instead to check, on a few grams, the purity of the concentrates produced by the plant.

## The choice {#scelta}

| Stage | Method | Property exploited | Energy cost |
|---|---|---|---|
| Classification | vibrating sieves | size | low |
| Recovery of the magnetite | magnetic drum | magnetism | low |
| Cleaning of the residual quartz | shaking table | density | low |
| Clarification | flocculation and settling | size and density | very low |
| Partial desalination | reverse osmosis | permeability of the membrane | medium |

The mine’s working group chooses the sequence in the table. Magnetic separation replaces gravity separation as the main step, because it gives a purer concentrate with less energy; the shaking table stays as a control step, useful if in the future the seam contained heavy non-magnetic minerals. The washing water is recycled after clarification alone, and only a part is desalinated for the greenhouses. Every choice has a reasonable alternative: a colony with abundant energy and scarce water could, for example, distil all the water and recover the heat.

## Check questions {#controllo}

::: esercizio On a lighter planet [medio]
How would the settling speeds and their ratio change on a planet with half the gravity of {{pianeta}}?
>>> soluzione
All the speeds would be halved, because they are proportional to $g$. Their ratio would stay at {{rq|1}}, because it depends on the densities alone. The separation would work in the same way, but in twice the time.
:::

::: esercizio The filter and the salt [base]
Why does a filter, even a very fine one, take the clay out of the water but let the dissolved salt through?
>>> soluzione
The clay is dispersed in solid particles of a few micrometres, which a filter holds back. The dissolved salt forms ions of atomic size distributed uniformly in a solution, that is in a homogeneous mixture, and passes through the pores of the filter together with the water.
:::
