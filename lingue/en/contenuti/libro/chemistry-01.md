---
unit: chemistry-01
titolo: Matter, properties and density
sottotitolo: Recognising substances from what is measured
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §1-1–1-7
---

## Before you start {#apertura}

A sample of shiny rock arrives at the station laboratory. It has the yellow colour of brass, gleams in the light and seems heavy for its size. Is it gold, or pyrite, the mineral that prospectors called “fool’s gold”? Before any chemical analysis some simple properties can be measured: the mass with a balance, the volume by immersing the sample in water, and from their ratio the density. Gold has a density of $19.32\un{g/cm^3}$, pyrite one of about $5\un{g/cm^3}$: almost four times less. A balance and a graduated vessel are enough to tell them apart.

According to a tradition collected by the Roman architect Vitruvius, the same problem was put to Archimedes by King Hiero II of Syracuse, who suspected that he had received a gold crown adulterated with silver. Archimedes’ reasoning, which we shall meet again further on, already contains the three ingredients of this chapter: matter has measurable properties; some of these properties identify the substance independently of the shape and quantity of the sample; and measurement, accompanied by an estimate of its uncertainty, makes it possible to decide between different hypotheses.

::: obiettivi
- distinguish mass and weight, and describe the states of aggregation of matter at the level of particles;
- classify properties as physical and chemical, intensive and extensive;
- calculate and convert densities, and use them to obtain masses and volumes;
- measure the density of irregular solids and of liquids, also with the method of hydrostatic weighing;
- evaluate the uncertainty of a measured density and use it to identify a substance;
- classify matter into elements, compounds and mixtures, and choose a separation method;
- distinguish physical and chemical transformations and apply the conservation of mass.
:::

This is the first chapter of the chemistry volume. Measurements and significant figures are treated in greater detail in the physics chapter [Measurements, units and uncertainty](unit:physics-01); the buoyant force, which serves here to measure volumes, is the subject of [Fluids and pressure](unit:physics-14). The distinction between elements and compounds prepares the next chapter, [Atoms, isotopes and average mass](unit:chemistry-02), which explains what substances are made of.

## Matter, mass and weight {#materia}

**Matter** is everything that has mass and occupies space: the air we breathe, water, rocks, our bodies. Light, heat and sound are not matter, although they interact with it. Chemistry studies the composition and structure of matter and the transformations in which one substance becomes another.

**Mass** measures the quantity of matter in a body and, in Newtonian physics, also its inertia, that is, the resistance it offers to a change in velocity. In the International System it is measured in kilograms; since 2019 the kilogram has been defined by fixing the exact value of the Planck constant, and the cylinder of platinum and iridium kept at Sèvres, which defined it before, has become a historical object. **Weight** is instead the force with which a body is attracted by gravity, and is measured in newtons. An astronaut who carries a rock sample from the Earth to the Moon leaves its mass unchanged, while its weight falls to about one sixth.

In the laboratory we commonly say “weigh” for “measure the mass”, and the balance is calibrated in grams. The confusion is harmless as long as we always work in the same place, because at a given point on the Earth weight and mass are proportional; it becomes an error when we compare measurements made under different conditions of gravity, or when we forget that the buoyant force of the air makes every object resting on the pan slightly lighter.

## The states of aggregation {#stati}

Under ordinary conditions matter occurs in three states of aggregation, which are distinguished by shape and volume.

- A **solid** has a shape and volume of its own. Its particles, atoms, molecules or ions, are tightly packed and vibrate around fixed positions; in crystalline solids those positions form a regular lattice.
- A **liquid** has a volume of its own and takes the shape of its container. The particles are still in contact, and the density of a liquid is similar to that of the corresponding solid, but they can slide over one another.
- A **gas** has neither a shape nor a volume of its own and fills the whole container that holds it. The particles are far apart with respect to their size and move in straight lines until the next collision.

::: figura stati
{"w":660,"h":250,"items":[{"t":"poly","pts":[[30,30],[210,30],[210,210],[30,210]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[120,232],"s":"solid","c":"ax","size":13},{"t":"circle","p":[50,50,11],"c":"body"},{"t":"circle","p":[50,78,11],"c":"body"},{"t":"circle","p":[50,106,11],"c":"body"},{"t":"circle","p":[50,134,11],"c":"body"},{"t":"circle","p":[50,162,11],"c":"body"},{"t":"circle","p":[50,190,11],"c":"body"},{"t":"circle","p":[78,50,11],"c":"body"},{"t":"circle","p":[78,78,11],"c":"body"},{"t":"circle","p":[78,106,11],"c":"body"},{"t":"circle","p":[78,134,11],"c":"body"},{"t":"circle","p":[78,162,11],"c":"body"},{"t":"circle","p":[78,190,11],"c":"body"},{"t":"circle","p":[106,50,11],"c":"body"},{"t":"circle","p":[106,78,11],"c":"body"},{"t":"circle","p":[106,106,11],"c":"body"},{"t":"circle","p":[106,134,11],"c":"body"},{"t":"circle","p":[106,162,11],"c":"body"},{"t":"circle","p":[106,190,11],"c":"body"},{"t":"circle","p":[134,50,11],"c":"body"},{"t":"circle","p":[134,78,11],"c":"body"},{"t":"circle","p":[134,106,11],"c":"body"},{"t":"circle","p":[134,134,11],"c":"body"},{"t":"circle","p":[134,162,11],"c":"body"},{"t":"circle","p":[134,190,11],"c":"body"},{"t":"circle","p":[162,50,11],"c":"body"},{"t":"circle","p":[162,78,11],"c":"body"},{"t":"circle","p":[162,106,11],"c":"body"},{"t":"circle","p":[162,134,11],"c":"body"},{"t":"circle","p":[162,162,11],"c":"body"},{"t":"circle","p":[162,190,11],"c":"body"},{"t":"circle","p":[190,50,11],"c":"body"},{"t":"circle","p":[190,78,11],"c":"body"},{"t":"circle","p":[190,106,11],"c":"body"},{"t":"circle","p":[190,134,11],"c":"body"},{"t":"circle","p":[190,162,11],"c":"body"},{"t":"circle","p":[190,190,11],"c":"body"},{"t":"poly","pts":[[240,30],[420,30],[420,210],[240,210]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[330,232],"s":"liquid","c":"ax","size":13},{"t":"circle","p":[291.2,142.2,11],"c":"body"},{"t":"circle","p":[348.6,85.7,11],"c":"body"},{"t":"circle","p":[257.9,176.8,11],"c":"body"},{"t":"circle","p":[294.4,105.7,11],"c":"body"},{"t":"circle","p":[403.4,133.5,11],"c":"body"},{"t":"circle","p":[379.8,134.2,11],"c":"body"},{"t":"circle","p":[350,180.4,11],"c":"body"},{"t":"circle","p":[300.6,81.7,11],"c":"body"},{"t":"circle","p":[314.5,172.5,11],"c":"body"},{"t":"circle","p":[386.1,89.5,11],"c":"body"},{"t":"circle","p":[348.7,113.5,11],"c":"body"},{"t":"circle","p":[382.7,194.9,11],"c":"body"},{"t":"circle","p":[330.8,195.8,11],"c":"body"},{"t":"circle","p":[324.1,139.4,11],"c":"body"},{"t":"circle","p":[351.3,148.3,11],"c":"body"},{"t":"circle","p":[259,150.7,11],"c":"body"},{"t":"circle","p":[259.3,85.1,11],"c":"body"},{"t":"circle","p":[373.5,110,11],"c":"body"},{"t":"circle","p":[389.7,159.9,11],"c":"body"},{"t":"circle","p":[281.4,171.4,11],"c":"body"},{"t":"circle","p":[263.4,110,11],"c":"body"},{"t":"circle","p":[324.2,106.9,11],"c":"body"},{"t":"circle","p":[277.3,195,11],"c":"body"},{"t":"circle","p":[401,107,11],"c":"body"},{"t":"circle","p":[307.2,195.5,11],"c":"body"},{"t":"circle","p":[401.6,180.4,11],"c":"body"},{"t":"poly","pts":[[450,30],[630,30],[630,210],[450,210]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[540,232],"s":"gas","c":"ax","size":13},{"t":"circle","p":[480,60,11],"c":"body"},{"t":"circle","p":[570,55,11],"c":"body"},{"t":"circle","p":[520,110,11],"c":"body"},{"t":"circle","p":[600,130,11],"c":"body"},{"t":"circle","p":[490,170,11],"c":"body"},{"t":"circle","p":[560,185,11],"c":"body"},{"t":"arrow","p":[494.4,66.4,519.6,77.6],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[558.8,67.8,539.2,90.2],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[532.8,100.4,555.2,83.6],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[592,115.6,578,90.4],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[504.4,162,529.6,148],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[571.2,193,590.8,207],"c":"force","w":1.4,"head":6}]}
---
A schematic representation of the particles in the three states of aggregation. In the solid the particles occupy ordered positions; in the liquid they remain in contact in disorder; in the gas they are widely spaced and move freely.
:::

The difference between gases and condensed states can be read directly in the density. Liquid water at $100\,^\circ\mathrm{C}$ has a density of about $958\un{kg/m^3}$; water vapour at the same temperature and at atmospheric pressure, treated as an ideal gas, has one of about $0.59\un{kg/m^3}$. The same mass of water occupies as vapour a volume about $1600$ times larger, and the empty space between the molecules of a gas is almost all of the volume.

The passages between the states have specific names: **melting** and **freezing** between solid and liquid, **vaporisation** and **condensation** between liquid and gas, **sublimation** and **deposition** between solid and gas, without passing through the liquid. Dry ice, solid carbon dioxide, sublimes at atmospheric pressure; the frost that forms on window panes on cold nights is water vapour that has passed directly to the solid state. The chapter [States of matter and transitions](unit:chemistry-11) will treat these passages from the point of view of energy.

## The properties of matter {#proprieta}

Every substance is characterised by a set of properties, and properties are classified in two independent ways.

The first criterion distinguishes properties according to what happens when they are observed. A **physical property** is observed without changing the composition of the substance: colour, smell, melting and boiling temperatures, density, hardness, electrical conductivity. A **chemical property** describes the ability of the substance to transform into others: iron rusts in moist air, methane burns, gold resists common acids. To observe a chemical property a transformation must take place, and at the end of the test the original substance, or at least part of it, is no longer there.

The second criterion looks at the dependence on the quantity of matter. An **extensive property** depends on the quantity of substance present: mass, volume, energy content. **Intensive properties**, independent of the quantity, are instead temperature, density, melting temperature, colour. A glass of water and a swimming pool have very different masses and volumes, and the same density.

The ratio between two extensive properties is always an intensive property: doubling the sample doubles both numerator and denominator. Density is the ratio between mass and volume, specific heat the ratio between a quantity of heat and the product of mass and temperature change. It is precisely the intensive properties that serve to identify a substance, because they do not depend on the size of the sample we have in hand.

## Density {#densita}

The **density** of a material is the ratio between the mass of a sample and its volume:

$$\rho=\frac{m}{V}.$$

In the International System it is measured in $\mathrm{kg/m^3}$; in chemistry $\mathrm{g/cm^3}$ are often used, which coincide with $\mathrm{g/mL}$ and with $\mathrm{kg/L}$. The passage between the two units is simple, because $1\un{g/cm^3}=1000\un{kg/m^3}$: gold has a density of $19.32\un{g/cm^3}$, that is, $19{,}320\un{kg/m^3}$, and a litre of mercury, with $13.53\un{g/cm^3}$, has a mass of more than thirteen kilograms.

The relation $\rho=m/V$ is used in all three directions. Once the density is known, the volume of a sample is obtained from the mass, $V=m/\rho$, and the mass from the volume, $m=\rho V$. A quarter of a litre of ethanol, with density $0.789\un{g/mL}$, has a mass of $250\times0.789\simeq197\un{g}$; the air in a room of $5\times4\times3\un{m}$, with density $1.204\un{kg/m^3}$ at $20\,^\circ\mathrm{C}$, has a mass of about $72\un{kg}$, more than most people imagine.

::: figura densita
{"w":640,"h":355,"items":[{"t":"text","p":[142,43],"s":"air (20 °C)","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,33,8.5,14],"c":"force2","r":1},{"t":"text","p":[163.5,44],"s":"0.0012","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,64],"s":"ethanol","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,54,304.2,14],"c":"force2","r":1},{"t":"text","p":[459.2,65],"s":"0.789","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,85],"s":"ice","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,75,311,14],"c":"force2","r":1},{"t":"text","p":[466,86],"s":"0.917","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,106],"s":"water","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,96,314.9,14],"c":"force2","r":1},{"t":"text","p":[469.9,107],"s":"0.998","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,127],"s":"sea water","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,117,316.3,14],"c":"force2","r":1},{"t":"text","p":[471.3,128],"s":"1.03","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,148],"s":"aluminium","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,138,360.3,14],"c":"force","r":1},{"t":"text","p":[515.3,149],"s":"2.70","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,169],"s":"pyrite","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,159,388.4,14],"c":"force","r":1},{"t":"text","p":[543.4,170],"s":"about 5","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,190],"s":"iron","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,180,409.1,14],"c":"force","r":1},{"t":"text","p":[564.1,191],"s":"7.87","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,211],"s":"copper","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,201,415,14],"c":"force","r":1},{"t":"text","p":[570,212],"s":"8.96","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,232],"s":"lead","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,222,425.7,14],"c":"force","r":1},{"t":"text","p":[580.7,233],"s":"11.34","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,253],"s":"mercury","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,243,433.8,14],"c":"force","r":1},{"t":"text","p":[588.8,254],"s":"13.53","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,274],"s":"gold","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,264,450,14],"c":"force4","r":1},{"t":"text","p":[605,275],"s":"19.32","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,295],"s":"osmium","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,285,457.2,14],"c":"force","r":1},{"t":"text","p":[612.2,296],"s":"22.59","c":"ax","size":10,"a":"start"},{"t":"line","p":[150,309,620.1,309],"c":"ax","w":1.4},{"t":"line","p":[150,309,150,314],"c":"ax","w":1.2},{"t":"text","p":[150,328],"s":"0.001","c":"muted","size":11},{"t":"line","p":[255,309,255,314],"c":"ax","w":1.2},{"t":"text","p":[255,328],"s":"0.01","c":"muted","size":11},{"t":"line","p":[360,309,360,314],"c":"ax","w":1.2},{"t":"text","p":[360,328],"s":"0.1","c":"muted","size":11},{"t":"line","p":[465,309,465,314],"c":"ax","w":1.2},{"t":"text","p":[465,328],"s":"1","c":"muted","size":11},{"t":"line","p":[570,309,570,314],"c":"ax","w":1.2},{"t":"text","p":[570,328],"s":"10","c":"muted","size":11},{"t":"text","p":[618.1,345],"s":"density (g/cm³), logarithmic scale","c":"ax","size":12,"a":"end"}]}
---
Density of some materials at room temperature, on a logarithmic scale. From air to osmium, the densest of the elements, more than four orders of magnitude are covered; water, ice and ethanol have densities close to $1\un{g/cm^3}$.
:::

The densities of materials vary within very wide limits. Gases, at atmospheric pressure, have densities of the order of a kilogram per cubic metre; common liquids and solids lie between about $0.7$ and $22\un{g/cm^3}$. Among the metals lithium, with $0.534\un{g/cm^3}$, floats on water, while osmium, with $22.59\un{g/cm^3}$, is the densest of the elements. Density depends on the mass of the particles and on how tightly they are packed: gold and lead have heavy atoms, aluminium light ones.

An object floats in a liquid if its mean density is smaller than that of the liquid, and the immersed fraction is equal to the ratio between the two densities. Ice, with $0.917\un{g/cm^3}$, floats in fresh water with about $92\%$ of its volume submerged, and in sea water, with a density of about $1.03\un{g/cm^3}$, with about $89\%$: of an iceberg we see only the tip.

## Density and temperature {#acqua}

Almost all substances expand when they are heated, and their density decreases. For solids and liquids the effect is small, but in precise measurements it cannot be neglected, and tables always state the temperature to which they refer. For gases, instead, the volume grows in proportion to the absolute temperature, and the density changes a great deal: hot air is less dense than cold air, and this is what makes a hot-air balloon rise.

Water is an important exception. On cooling from room temperature it becomes denser, like other liquids, until it reaches its maximum density at $3.98\,^\circ\mathrm{C}$; below this temperature it expands again. On freezing, moreover, its volume increases by about $9\%$, and ice is less dense than liquid water.

::: figura acqua
{"w":660,"h":290,"items":[{"t":"axes","o":[90,250],"x":[560,"temperature (°C)"],"y":[230,"density (g/cm³)"],"sx":27,"sy":105000,"xt":[[5,"5"],[10,"10"],[15,"15"]],"yt":[[0.0005,"0.9985"],[0.001,"0.9990"],[0.0015,"0.9995"],[0.002,"1.0000"]]},{"t":"plot","o":[90,250],"sx":27,"sy":105000,"pts":[[0,0.0018428],[0.2,0.001856],[0.4,0.0018685],[0.6,0.0018803],[0.8,0.0018913],[1,0.0019017],[1.2,0.0019113],[1.4,0.0019202],[1.6,0.0019285],[1.8,0.001936],[2,0.0019429],[2.2,0.0019491],[2.4,0.0019546],[2.6,0.0019595],[2.8,0.0019636],[3,0.0019672],[3.2,0.00197],[3.4,0.0019722],[3.6,0.0019738],[3.8,0.0019747],[4,0.0019749],[4.2,0.0019746],[4.4,0.0019736],[4.6,0.0019719],[4.8,0.0019697],[5,0.0019668],[5.2,0.0019633],[5.4,0.0019592],[5.6,0.0019544],[5.8,0.0019491],[6,0.0019431],[6.2,0.0019366],[6.4,0.0019295],[6.6,0.0019217],[6.8,0.0019134],[7,0.0019045],[7.2,0.001895],[7.4,0.0018849],[7.6,0.0018743],[7.8,0.0018631],[8,0.0018513],[8.2,0.0018389],[8.4,0.001826],[8.6,0.0018125],[8.8,0.0017985],[9,0.0017839],[9.2,0.0017687],[9.4,0.001753],[9.6,0.0017368],[9.8,0.00172],[10,0.0017027],[10.2,0.0016848],[10.4,0.0016665],[10.6,0.0016475],[10.8,0.0016281],[11,0.0016081],[11.2,0.0015876],[11.4,0.0015666],[11.6,0.0015451],[11.8,0.001523],[12,0.0015005],[12.2,0.0014774],[12.4,0.0014539],[12.6,0.0014298],[12.8,0.0014052],[13,0.0013801],[13.2,0.0013546],[13.4,0.0013285],[13.6,0.001302],[13.8,0.0012749],[14,0.0012474],[14.2,0.0012194],[14.4,0.0011909],[14.6,0.0011619],[14.8,0.0011325],[15,0.0011026],[15.2,0.0010722],[15.4,0.0010413],[15.6,0.00101],[15.8,0.0009782],[16,0.0009459],[16.2,0.0009132],[16.4,0.00088],[16.6,0.0008464],[16.8,0.0008123],[17,0.0007778],[17.2,0.0007428],[17.4,0.0007073],[17.6,0.0006715],[17.8,0.0006351],[18,0.0005984],[18.2,0.0005611],[18.4,0.0005235],[18.6,0.0004854],[18.8,0.0004469],[19,0.0004079],[19.2,0.0003686],[19.4,0.0003287],[19.6,0.0002885],[19.8,0.0002478],[20,0.0002067]],"c":"force2","w":2.4},{"t":"circle","p":[197.5,42.6,4.5],"c":"force"},{"t":"text","p":[205.5,32.6],"s":"maximum at 3.98 °C","c":"force","size":12,"a":"start"},{"t":"circle","p":[90,56.5,4],"c":"force3"},{"t":"text","p":[98,72.5],"s":"0.99984","c":"force3","size":11,"a":"start"},{"t":"circle","p":[630,228.3,4],"c":"force3"},{"t":"text","p":[622,246.3],"s":"0.99821","c":"force3","size":11,"a":"end"}]}
---
The density of liquid water between $0$ and $20\,^\circ\mathrm{C}$. The maximum, $0.99997\un{g/cm^3}$, falls at $3.98\,^\circ\mathrm{C}$; the variations are small, less than two parts per thousand in this interval, but decisive for life in aquatic environments.
:::

::: quotidiano Why lakes freeze from the surface
In autumn the surface water of a lake cools, becomes denser and sinks towards the bottom, replaced by warmer water. The mixing continues until the whole lake reaches about $4\,^\circ\mathrm{C}$. From that moment the water that cools further at the surface becomes less dense, stays on top and finally freezes, forming a layer of ice that floats and insulates the water beneath. At the bottom of deep lakes the temperature stays close to $4\,^\circ\mathrm{C}$ even in the harshest winters, and the fish survive. If ice were denser than water, as happens for almost all other substances, lakes would freeze from the bottom upwards.
:::

The explanation of the anomaly lies in the structure of water molecules and in the hydrogen bonds that form between them, and will be discussed in the chapter [Intermolecular forces](unit:chemistry-09). In ice each molecule is bound to four neighbours in an open network, full of empty spaces; on melting, the network partly collapses and the molecules come closer together.

## Measuring density {#misurare}

Measuring mass is easy: a good laboratory balance gives it to the hundredth or thousandth of a gram. The difficulty almost always lies in the volume.

For a solid of regular shape the volume is calculated from the dimensions: a cube of side $\ell$ has volume $\ell^3$, a cylinder of radius $r$ and height $h$ has volume $\pi r^2h$, a sphere of radius $r$ has volume $\tfrac43\pi r^3$. For a liquid a calibrated vessel is used, a graduated cylinder for quick measurements, a pycnometer for precise ones. For an irregular solid that does not dissolve in water the simplest method is the displacement of liquid.

::: metodo Density of an irregular solid by displacement of water
1. Measure the mass $m$ of the dry sample.
2. Pour water into a graduated cylinder up to a level that allows the sample to be completely immersed, and read the volume $V_1$ with the eye level with the bottom of the meniscus.
3. Immerse the sample by tilting the cylinder, so that it slides in without splashing, and check that no air bubbles remain attached.
4. Read the new volume $V_2$. The volume of the sample is $V=V_2-V_1$, and the density $\rho=m/(V_2-V_1)$.
:::

When several samples of the same material are available, it is best to plot the masses in a graph against the volumes. The points lie along a straight line through the origin, whose slope is the density; the graph immediately shows up anomalous measurements and makes it possible to use all the data together instead of a single one.

::: figura massa-volume
{"w":640,"h":290,"items":[{"t":"axes","o":[70,255],"x":[560,"volume (cm³)"],"y":[230,"mass (g)"],"sx":52,"sy":1,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"]],"yt":[[50,"50"],[100,"100"],[150,"150"],[200,"200"]]},{"t":"plot","o":[70,255],"sx":52,"sy":1,"pts":[[0,0],[9.6,185.472]],"c":"force4","w":2.2},{"t":"text","p":[565.2,59.5],"s":"gold: 19.32 g/cm³","c":"force4","size":12,"a":"end"},{"t":"plot","o":[70,255],"sx":52,"sy":1,"pts":[[0,0],[9.6,75.5904]],"c":"force","w":2.2},{"t":"text","p":[565.2,169.4],"s":"iron: 7.87 g/cm³","c":"force","size":12,"a":"end"},{"t":"plot","o":[70,255],"sx":52,"sy":1,"pts":[[0,0],[9.6,25.92]],"c":"force2","w":2.2},{"t":"text","p":[565.2,219.1],"s":"aluminium: 2.70 g/cm³","c":"force2","size":12,"a":"end"},{"t":"circle","p":[174,239.1,4],"c":"force"},{"t":"circle","p":[278,223.8,4],"c":"force"},{"t":"circle","p":[387.2,206.7,4],"c":"force"},{"t":"circle","p":[486,192.4,4],"c":"force"},{"t":"text","p":[85.6,105],"s":"points: measurements on iron samples","c":"muted","size":11,"a":"start"}]}
---
Mass as a function of volume for three metals. Each material is represented by a straight line through the origin with a slope equal to the density; the points are measurements on iron samples of different shapes, which lie around the line for iron.
:::

## Archimedes’ method {#archimede}

The graduated cylinder works badly with samples that are small or of complicated shape: a change in volume of a few cubic centimetres is read with an uncertainty comparable to the change itself. The most precise method, and the oldest, exploits the buoyant force.

**Archimedes’ principle** states that a body immersed in a fluid receives a buoyant force equal to the weight of the fluid displaced. A sample hung from a balance and completely immersed in water therefore seems lighter, and the apparent loss of mass is equal to the mass of the water displaced, that is, $\rho_\mathrm{water}V$. It follows that

$$V=\frac{m_\mathrm{air}-m_\mathrm{water}}{\rho_\mathrm{water}},\qquad\rho=\frac{m_\mathrm{air}}{m_\mathrm{air}-m_\mathrm{water}}\;\rho_\mathrm{water},$$

where $m_\mathrm{air}$ is the mass read with the sample in air and $m_\mathrm{water}$ the one read with the sample immersed. The second formula shows that the density relative to water is obtained from just two weighings, without measuring any volume.

::: figura archimede
{"w":640,"h":290,"items":[{"t":"line","p":[150,20,150,40],"c":"ax","w":2},{"t":"rect","p":[130,40,40,70],"c":"muted","r":4},{"t":"line","p":[150,110,150,150],"c":"ax","w":1.6},{"t":"text","p":[180,80],"s":"152.4 g","c":"force","size":13,"a":"start"},{"t":"rect","p":[128,150,44,36],"c":"force","r":3},{"t":"text","p":[150,250],"s":"in air","c":"ax","size":13},{"t":"line","p":[450,20,450,40],"c":"ax","w":2},{"t":"rect","p":[430,40,40,70],"c":"muted","r":4},{"t":"line","p":[450,110,450,150],"c":"ax","w":1.6},{"t":"text","p":[480,80],"s":"122.0 g","c":"force","size":13,"a":"start"},{"t":"rect","p":[428,150,44,36],"c":"force","r":3},{"t":"text","p":[450,250],"s":"immersed in water","c":"ax","size":13},{"t":"poly","pts":[[370,130],[370,232],[530,232],[530,130]],"c":"ax","w":2},{"t":"rect","p":[372,140,156,90],"c":"body","r":0},{"t":"rect","p":[428,150,44,36],"c":"force","r":3},{"t":"arrow","p":[495,205,495,165],"c":"force3","w":2,"head":8},{"t":"text","p":[502,190],"s":"buoyant force","c":"force3","size":12,"a":"start"},{"t":"text","p":[320,276],"s":"apparent loss of mass: 30.4 g, that is, the volume of the sample in cm³ (for a water density ρ ≈ 1)","c":"muted","size":11}]}
---
The hydrostatic weighing of the laboratory’s rock sample. Immersed in water, the sample receives a buoyant force, and the balance shows a smaller apparent mass; the difference between the two readings is the mass of the water displaced.
:::

::: esempio Gold or pyrite?
The station’s sample has a mass of $152.4\un{g}$ in air and an apparent mass of $122.0\un{g}$ when it hangs completely immersed in water at $20\,^\circ\mathrm{C}$, where the density of water is $0.9982\un{g/cm^3}$. What is it made of?

The mass of the water displaced is $152.4-122.0=30.4\un{g}$, and the volume of the sample
$$V=\frac{30.4\un{g}}{0.9982\un{g/cm^3}}\simeq30.5\un{cm^3}.$$
The density is $\rho=152.4/30.5\simeq5.00\un{g/cm^3}$, within the typical range of pyrite. A gold sample of the same mass would have a volume of only $7.9\un{cm^3}$, and in water would have lost a mere $7.9\un{g}$ of apparent mass. The difference between the two hypotheses is enormous compared with any reasonable measurement error.
:::

::: storia Hiero’s crown
Vitruvius tells how Archimedes found the solution while getting into a bath, watching the water overflow, and ran through the streets of Syracuse shouting “eureka”, “I have found it”. According to his account Archimedes compared the volume of water displaced by the crown with that displaced by equal masses of pure gold and silver. Galileo Galilei, in a short youthful work entitled *La bilancetta*, observed that with the differences in volume involved the overflow method would have been too imprecise, and proposed a more plausible reconstruction: an equal-arm balance with the crown on one side and an equal mass of gold on the other, immersed in water, would have dropped on the side of the gold if the crown contained silver, which is bulkier for the same mass and therefore pushed upwards more by the water. It is, in essence, hydrostatic weighing.
:::

## How reliable a density is {#incertezza}

No measurement is exact. Every reading of a balance, a graduated cylinder or a thermometer is accompanied by an **uncertainty**, which expresses the interval within which the true value is reasonably believed to fall. A density obtained from a mass and a volume inherits the uncertainties of both, and before using it to identify a substance we must know how reliable it is.

For a quantity obtained as a product or quotient of others, a cautious estimate of the relative uncertainty is obtained by adding the relative uncertainties of the factors:

$$\frac{\delta\rho}{\rho}\simeq\frac{\delta m}{m}+\frac{\delta V}{V}.$$

In the hydrostatic weighing of the rock every reading of the balance has an uncertainty of $0.1\un{g}$. The mass in air, $152.4\un{g}$, has a relative uncertainty of about $0.07\%$; the apparent loss, $30.4\un{g}$, is the difference of two readings and has an uncertainty of $0.2\un{g}$, that is, $0.66\%$. The density therefore has a relative uncertainty of about $0.7\%$, and is written $\rho=(5.00\pm0.04)\un{g/cm^3}$. The result rules out gold beyond any doubt, and is compatible with pyrite.

The number of figures with which a result is written must reflect its uncertainty: **significant figures** are all the certain figures plus the first uncertain one. Writing that the density of the rock is $5.0042\un{g/cm^3}$, as the calculator shows, would mean claiming a precision a hundred times higher than the real one. The operating rules for rounding and propagating uncertainties are developed in the physics chapter [Measurements, units and uncertainty](unit:physics-01).

::: esempio Copper or nickel?
A metal sample of $76.5\un{g}$ is immersed in a graduated cylinder, and the water level rises from $25.0$ to $33.6\un{mL}$. Each reading of the cylinder is uncertain by $0.1\un{mL}$. Is the sample copper, $8.96\un{g/cm^3}$, or nickel, $8.90\un{g/cm^3}$?

The volume is $8.6\un{cm^3}$, with an uncertainty of $0.2\un{cm^3}$, that is, $2.3\%$. The density is $76.5/8.6\simeq8.9\un{g/cm^3}$, with an uncertainty of about $0.2\un{g/cm^3}$: the interval from $8.7$ to $9.1\un{g/cm^3}$ contains both metals. With this measurement the question remains unanswered. To decide we would need a much more precise measurement of the volume, such as hydrostatic weighing, or another property, such as the colour: copper is reddish, nickel silvery grey.
:::

## Pure substances and mixtures {#classificazione}

A **pure substance** has a definite and constant composition, and characteristic properties that identify it: pure water boils at $100\,^\circ\mathrm{C}$ at a pressure of one atmosphere and always has the same density at a given temperature, whatever its origin. Pure substances are divided into two categories.

- An **element** is a substance that resists every attempt to break it down into simpler substances by chemical means, such as iron, oxygen, carbon, gold. Today $118$ are known, slightly more than ninety of which are found in nature.
- A **compound** is a substance made of two or more elements combined in fixed proportions: water always contains hydrogen and oxygen in a mass ratio of about $1$ to $8$, sodium chloride always sodium and chlorine. A compound has properties different from those of the elements that form it: sodium is a metal that reacts violently with water, chlorine a toxic gas, their compound is table salt.

A **mixture** is instead a combination of two or more substances in variable proportions, each of which keeps its own properties. A **homogeneous** mixture, also called a solution, has a uniform composition and uniform properties throughout: air, sea water, wine, metal alloys such as steel. A **heterogeneous** mixture contains distinguishable parts, sometimes to the naked eye, sometimes under the microscope: granite, with its crystals of quartz, feldspar and mica, sand in water, milk, in which droplets of fat are dispersed in a watery liquid.

::: figura classificazione
{"w":640,"h":295,"items":[{"t":"rect","p":[250,14,140,32],"c":"body","r":6,"s":"matter"},{"t":"rect","p":[85,89,170,32],"c":"muted","r":6,"s":"pure substances"},{"t":"rect","p":[395,89,150,32],"c":"muted","r":6,"s":"mixtures"},{"t":"rect","p":[30,169,130,32],"c":"muted","r":6,"s":"elements"},{"t":"rect","p":[180,169,130,32],"c":"muted","r":6,"s":"compounds"},{"t":"rect","p":[330,169,130,32],"c":"muted","r":6,"s":"homogeneous"},{"t":"rect","p":[480,169,130,32],"c":"muted","r":6,"s":"heterogeneous"},{"t":"line","p":[320,46,170,89],"c":"ax","w":1.6},{"t":"line","p":[320,46,470,89],"c":"ax","w":1.6},{"t":"line","p":[170,121,95,169],"c":"ax","w":1.6},{"t":"line","p":[170,121,245,169],"c":"ax","w":1.6},{"t":"line","p":[470,121,395,169],"c":"ax","w":1.6},{"t":"line","p":[470,121,545,169],"c":"ax","w":1.6},{"t":"text","p":[95,222],"s":"iron, oxygen","c":"muted","size":11},{"t":"text","p":[245,222],"s":"water, salt","c":"muted","size":11},{"t":"text","p":[395,222],"s":"air, sea water","c":"muted","size":11},{"t":"text","p":[545,222],"s":"granite, sand and water","c":"muted","size":11},{"t":"text","p":[170,262],"s":"fixed composition","c":"force2","size":11},{"t":"text","p":[470,262],"s":"variable composition","c":"force","size":11},{"t":"arrow","p":[330,250,260,250],"c":"ax","w":1.4,"head":6},{"t":"arrow","p":[310,250,380,250],"c":"ax","w":1.4,"head":6},{"t":"text","p":[320,280],"s":"physical separation methods","c":"ax","size":11}]}
---
The classification of matter. Pure substances have a fixed composition and are divided into elements and compounds; mixtures have a variable composition and are separated into their components by physical methods.
:::

The distinction between a compound and a homogeneous mixture is not always evident at first sight, because both appear uniform. The decisive criterion is composition: that of a compound is fixed, that of a mixture can vary continuously. We can dissolve a little salt or a lot of salt in water, and always obtain a salty solution; water itself, instead, always contains $11.2\%$ hydrogen by mass. A second criterion is the behaviour during changes of state: a pure substance melts and boils at a constant temperature, while in a mixture the boiling temperature varies as the composition of the liquid changes.

## Separating mixtures {#separazione}

The components of a mixture are separated by exploiting differences in their physical properties, without chemical transformations. The choice of method depends on the property that differs most.

- **Filtration** separates a solid from a liquid by passing the mixture through a porous material, such as filter paper, which retains the solid particles.
- **Decanting** and **centrifugation** exploit differences in density: the denser particles settle at the bottom, spontaneously or accelerated by rotation. In medical laboratories blood is centrifuged to separate the red cells from the plasma.
- **Evaporation** and **crystallisation** recover a dissolved solid by removing the solvent; this is how salt pans produce sea salt.
- **Distillation** separates liquids with different boiling temperatures, or a liquid from the less volatile substances dissolved in it. The vapour that forms is richer in the more volatile component, and by condensing it in a condenser it is collected separately.
- **Chromatography** separates the components according to their different tendency to remain on a fixed phase, for example paper or silica, or to be carried along by a mobile phase, a liquid or a gas. The technique was introduced at the beginning of the twentieth century by the Russian botanist Mikhail Tsvet to separate the pigments of leaves, and its name, “writing of colours”, recalls the coloured bands he observed.
- **Magnetic separation** extracts ferromagnetic components, such as iron filings from a mixture with sand.

::: quotidiano A cup of coffee
Making coffee with a moka pot lines up three separation operations. The water heated in the boiler rises through the ground coffee and extracts the soluble substances: this is an **extraction** with a hot solvent, in which caffeine, acids, sugars and hundreds of aromatic compounds pass into solution, while cellulose and the other insoluble components stay behind. The metal filter retains the spent grounds, a **filtration**. What we drink is a homogeneous mixture, coloured and fragrant, whose composition changes with the blend, the grinding and the temperature.
:::

## Physical and chemical transformations {#trasformazioni}

A **physical transformation** changes the state or appearance of a substance without changing its composition: ice that melts is still water, sugar that dissolves in coffee is still sugar and can be recovered by evaporating the solvent, a copper wire that has been cut is still copper. A **chemical transformation**, or **chemical reaction**, produces new substances, with properties different from the starting ones: iron that rusts becomes a brown, crumbly oxide, wood that burns becomes carbon dioxide, water and ash.

Some clues signal that a reaction has taken place: the formation of a gas, of a solid precipitate in a solution, a persistent change of colour, the emission or absorption of heat or light. None of these signs, however, is proof by itself: boiling water too gives off a gas, and the dissolving of a salt can absorb heat. The decisive criterion remains the appearance of substances with different properties, which is established by measuring their characteristic properties.

::: legge Conservation of mass
In a chemical transformation that takes place in a closed system, the total mass of the products is equal to the total mass of the reactants.
:::

::: storia Lavoisier’s balance
Until the end of the eighteenth century many chemists explained combustion with the hypothesis of phlogiston, a substance that combustible bodies were supposed to give up on burning. Antoine-Laurent Lavoisier carried out his reactions in closed vessels and carefully weighed reactants and products. On heating tin in a sealed flask he observed that the metal became covered with a powder, the “calx”, heavier than the starting metal, while the overall mass of the flask remained unchanged; when it was opened again, air rushed in. He concluded that calcination consists in the combination of the metal with part of the air, oxygen. In the *Elementary Treatise of Chemistry* of 1789 he stated the principle that in chemical operations nothing is created and the quantity of matter remains the same before and after the transformation. The balance became the fundamental instrument of modern chemistry.
:::

The conservation of mass explains why a piece of wood that burns seems to lose mass and a nail that rusts seems to gain it. In the first case the gaseous products disperse in the air; in the second the iron combines with oxygen and water taken from the surroundings. By weighing the gases too, as Lavoisier did, the total mass always adds up. The quantitative relations between the masses of the reactants and products will be the subject of the chapter [Stoichiometry and limiting reactant](unit:chemistry-14).

## Common mistakes {#errori}

::: errore Density and weight
It is often said that lead “weighs more” than wood. A tree trunk can weigh much more than a lead pellet: what lead has more of is density, that is, mass per unit volume. Comparing materials requires equal volumes, or a direct comparison of the densities.
:::

::: errore A density without a temperature
The density of liquids and gases changes with temperature, and that of gases also with pressure. A table value with no indication of the conditions is incomplete, and comparing a measurement made at $30\,^\circ\mathrm{C}$ with a value at $4\,^\circ\mathrm{C}$ can introduce errors larger than the instrumental uncertainty.
:::

::: errore Homogeneous means pure
Filtered sea water is clear and uniform, yet it is a mixture: on evaporating it leaves a residue of salts. A uniform appearance indicates that the material is homogeneous, and purity is verified only with properties such as a constant boiling temperature or with an analysis of the composition.
:::

::: errore Dissolving as a reaction
When sugar dissolves in water it seems to “vanish”, and we are tempted to speak of a chemical reaction. The sugar molecules remain intact, dispersed among those of the water, and the sugar is recovered by evaporation: this is a physical transformation that produces a homogeneous mixture.
:::

::: errore Too many figures
Dividing $152.4\un{g}$ by $30.5\un{cm^3}$ gives, on the calculator, $4.9967\ldots$. The volume is known to three significant figures, and the result should be written $5.00\un{g/cm^3}$ or, better, accompanied by its uncertainty. The extra figures add no information and suggest some that is not there.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- Matter has mass and occupies space; mass measures the quantity of matter, weight is the force of gravity acting on it.
- In solids the particles occupy fixed positions, in liquids they are in contact and in motion, in gases far apart.
- Physical properties are observed without changing the substance, chemical ones describe its transformations; intensive properties do not depend on the quantity and serve to identify substances.
- Density is $\rho=m/V$; it is measured in $\mathrm{kg/m^3}$ or in $\mathrm{g/cm^3}$, with $1\un{g/cm^3}=1000\un{kg/m^3}$, and depends on temperature. Water has its maximum density at $3.98\,^\circ\mathrm{C}$, and ice floats.
- The volume of an irregular solid is measured by displacement of water or by hydrostatic weighing, based on Archimedes’ principle.
- A measured density should be accompanied by its uncertainty; the relative uncertainties of mass and volume are added.
- Matter is classified into elements, compounds and homogeneous or heterogeneous mixtures; mixtures are separated by physical methods.
- Chemical transformations produce new substances; in a closed system mass is conserved.
:::

## Glossary {#glossario}

- **Matter**: everything that has mass and occupies space.
- **Mass**: measure of the quantity of matter in a body, in kilograms.
- **Weight**: force with which a body is attracted by gravity, in newtons.
- **State of aggregation**: form in which matter occurs, solid, liquid or gaseous.
- **Physical property**: property observable without changing the composition of the substance.
- **Chemical property**: ability of a substance to transform into other substances.
- **Intensive property**: property that does not depend on the quantity of matter, such as density.
- **Extensive property**: property that depends on the quantity of matter, such as mass.
- **Density** ($\rho$): ratio between the mass and the volume of a material.
- **Hydrostatic weighing**: measurement of the volume or density of a body from its apparent loss of mass in a liquid.
- **Archimedes’ principle**: a body immersed in a fluid receives a buoyant force equal to the weight of the fluid displaced.
- **Uncertainty**: width of the interval within which the true value of a measured quantity is believed to lie.
- **Significant figures**: certain figures of a result plus the first uncertain figure.
- **Pure substance**: material of definite and constant composition.
- **Element**: pure substance that cannot be broken down into simpler substances by chemical means.
- **Compound**: pure substance made of several elements in fixed proportions.
- **Mixture**: combination of several substances in variable proportions, homogeneous or heterogeneous.
- **Distillation**: separation of liquids based on their different boiling temperatures.
- **Chromatography**: separation based on the different distribution of the components between a fixed phase and a mobile phase.
- **Chemical transformation**: process that produces substances different from the initial ones.

## Exercises {#esercizi}

Useful data: densities at $20\,^\circ\mathrm{C}$, in $\mathrm{g/cm^3}$: water $0.9982$, ethanol $0.789$, aluminium $2.70$, iron $7.874$, copper $8.96$, silver $10.49$, mercury $13.53$, gold $19.32$; air $1.204\un{kg/m^3}$.

::: esercizio A small metal block [base]
A small block has mass $135\un{g}$ and volume $50.0\un{cm^3}$. Calculate its density and indicate which of the metals in the data is compatible with it.
>>> soluzione
$\rho=135/50.0=2.70\un{g/cm^3}$: aluminium.
:::

::: esercizio Density conversions [base]
Express the density of ethanol in $\mathrm{kg/m^3}$ and a density of $7874\un{kg/m^3}$ in $\mathrm{g/cm^3}$. What is the mass of a litre of mercury?
>>> soluzione
$0.789\un{g/cm^3}=789\un{kg/m^3}$; $7874\un{kg/m^3}=7.874\un{g/cm^3}$, iron. A litre of mercury has a mass of $13.53\un{kg}$.
:::

::: esercizio Intensive or extensive [base]
Classify as intensive or extensive: mass, temperature, volume, density, boiling temperature, internal energy.
>>> soluzione
Extensive: mass, volume, internal energy. Intensive: temperature, density, boiling temperature.
:::

::: esercizio Physical or chemical [base]
Say whether these are physical or chemical transformations: (a) sugar dissolving in tea; (b) bread being toasted; (c) a nail rusting; (d) alcohol evaporating from a test tube; (e) a copper wire being cut; (f) milk turning sour.
>>> soluzione
Physical: (a), (d), (e). Chemical: (b), (c), (f), in which new substances form.
:::

::: esercizio Classifying matter [base]
Classify as an element, compound, homogeneous or heterogeneous mixture: air, distilled water, oxygen, granite, sea water, carbon dioxide.
>>> soluzione
Element: oxygen. Compounds: distilled water, carbon dioxide. Homogeneous mixtures: air, sea water. Heterogeneous mixture: granite.
:::

::: esercizio The air in a classroom [medio]
Calculate the mass of the air contained in a classroom of $8.0\times6.0\times3.0\un{m}$ at $20\,^\circ\mathrm{C}$.
>>> soluzione
The volume is $144\un{m^3}$, and the mass $144\times1.204\simeq173\un{kg}$.
:::

::: esercizio A gold ingot [medio]
What volume does a $1.000\un{kg}$ gold ingot occupy? How does it compare in volume with an aluminium ingot of the same mass?
>>> soluzione
$V=1000/19.32\simeq51.8\un{cm^3}$, slightly more than a small bar of chocolate. One kilogram of aluminium occupies $1000/2.70\simeq370\un{cm^3}$, about seven times more: the gold ingot has about one seventh of the volume of an aluminium ingot of equal mass.
:::

::: esercizio The tip of the iceberg [medio]
What fraction of the volume of an iceberg emerges from sea water, of density $1.03\un{g/cm^3}$, if ice has density $0.917\un{g/cm^3}$?
>>> soluzione
The immersed fraction is $0.917/1.03\simeq0.89$; about $11\%$ of the volume emerges.
:::

::: esercizio The pycnometer [medio]
An empty pycnometer has mass $28.315\un{g}$; full of water at $20\,^\circ\mathrm{C}$ it has mass $78.205\un{g}$, full of an unknown liquid $67.795\un{g}$. Calculate the volume of the pycnometer and the density of the liquid.
>>> soluzione
The water has mass $49.890\un{g}$ and volume $49.890/0.9982\simeq49.98\un{mL}$. The liquid has mass $39.480\un{g}$ and density $39.480/49.98\simeq0.790\un{g/mL}$, compatible with ethanol.
:::

::: esercizio Copper or nickel with greater precision [medio]
The sample in the example on copper and nickel undergoes hydrostatic weighing with a more precise balance, with an uncertainty of $0.01\un{g}$ per reading: the mass in air is $76.50\un{g}$, the apparent mass in water $67.97\un{g}$. What is the density, and can we now decide?
>>> soluzione
The apparent loss is $8.53\un{g}$, and the volume $8.53/0.9982\simeq8.55\un{cm^3}$. The density is $76.50/8.55\simeq8.95\un{g/cm^3}$. The uncertainty of the apparent loss, $0.02\un{g}$, is $0.23\%$, that of the mass in air is negligible: in all about $\pm0.02\un{g/cm^3}$. The interval from $8.93$ to $8.97$ contains copper and excludes nickel.
:::

::: esercizio Hiero’s crown [avanzato]
A crown of $1000\un{g}$, which is supposed to be pure gold, has a volume of $57.0\un{cm^3}$. Assuming that it is an alloy of gold and silver and that the volumes of the two metals add up, calculate the mass of silver it contains.
>>> soluzione
Calling the mass of silver $m$, $\dfrac{1000-m}{19.32}+\dfrac{m}{10.49}=57.0$. The first term is $51.76-m/19.32$, so $m\,(1/10.49-1/19.32)=5.24$, that is, $0.04357\,m=5.24$ and $m\simeq120\un{g}$, $12\%$ of the crown.
:::

::: esercizio The density of pyrite from the crystal [avanzato]
Pyrite, $\mathrm{FeS_2}$, crystallises in a cubic cell of side $0.5417\un{nm}$ that contains four $\mathrm{FeS_2}$ units, of molar mass $119.98\un{g/mol}$. Calculate the density and compare it with the measured range, from $4.95$ to $5.10\un{g/cm^3}$. Use $N_A=6.022\times10^{23}\un{mol^{-1}}$.
>>> soluzione
The mass of the cell is $4\times119.98/N_A\simeq7.97\times10^{-22}\un{g}$. The volume is $(5.417\times10^{-8}\un{cm})^3\simeq1.590\times10^{-22}\un{cm^3}$. The density is about $5.01\un{g/cm^3}$, within the measured range; the lighter natural samples contain impurities or small cavities.
:::

::: esercizio A steel sphere [avanzato]
A sphere has diameter $(2.00\pm0.01)\un{cm}$ and mass $(32.8\pm0.1)\un{g}$. Calculate its density with its uncertainty and say whether it is compatible with iron.
>>> soluzione
$V=\tfrac43\pi(1.00)^3\simeq4.19\un{cm^3}$ and $\rho\simeq7.83\un{g/cm^3}$. The volume depends on the cube of the diameter, and its relative uncertainty is three times that of the diameter, $3\times0.5\%=1.5\%$; that of the mass is $0.3\%$. In all about $1.8\%$, that is, $\rho=(7.83\pm0.14)\un{g/cm^3}$, compatible with iron, $7.874\un{g/cm^3}$.
:::

::: esercizio Water that expands [avanzato]
The density of water is $0.99997\un{g/cm^3}$ at $4\,^\circ\mathrm{C}$ and $0.99821\un{g/cm^3}$ at $20\,^\circ\mathrm{C}$. By how much does the volume of $1.000\un{kg}$ of water increase on going from $4$ to $20\,^\circ\mathrm{C}$? Why is the temperature specified in precision volume measurements?
>>> soluzione
$V_4=1000/0.99997\simeq1000.03\un{mL}$, $V_{20}=1000/0.99821\simeq1001.79\un{mL}$: the increase is about $1.8\un{mL}$, or $0.18\%$. It is a change much larger than the uncertainty of good calibrated glassware, which is therefore calibrated at a temperature marked on the instrument, usually $20\,^\circ\mathrm{C}$.
:::

::: esercizio Eighteen-carat gold [avanzato]
Eighteen-carat gold contains $75\%$ gold by mass. Estimate the density of an alloy with $75\%$ gold, $12.5\%$ silver and $12.5\%$ copper, assuming that the volumes of the metals add up.
>>> soluzione
For $1\un{g}$ of alloy the gold occupies $0.75/19.32\simeq0.0388\un{cm^3}$, the silver $0.125/10.49\simeq0.0119\un{cm^3}$, the copper $0.125/8.96\simeq0.0140\un{cm^3}$. The total volume is $0.0647\un{cm^3}$, and the density about $15.5\un{g/cm^3}$. The density of a gold jewel therefore depends on its fineness and on the other metals present, and by itself is not enough to certify its purity.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 1-1–1-7. The numerical data come from the following sources.

1. Densities of the elements and of common materials at room temperature from the current reference tables, derived from the *CRC Handbook of Chemistry and Physics*: gold, osmium, lead, silver, copper, iron, aluminium, mercury, lithium, ethanol, ice, dry air at $20\,^\circ\mathrm{C}$.
2. M. Tanaka, G. Girard, R. Davis, A. Peuto, N. Bignell, *Recommended table for the density of water between 0 °C and 40 °C based on recent experimental reports*, Metrologia 38 (2001) 301: density of water as a function of temperature.
3. Pyrite: density and cell parameters from current mineralogical data sheets. Molar mass of water vapour and gas constant from CIAAW and CODATA 2022.
4. Bureau International des Poids et Mesures, *Le Système international d’unités (SI)*, 9th edition, 2019: definition of the kilogram.
5. For the history, Vitruvius, *De architectura*, book IX; G. Galilei, *La bilancetta* (1586); A.-L. Lavoisier, *Traité élémentaire de chimie* (1789); M. S. Tsvet, works on the chromatography of plant pigments (1903–1906).
