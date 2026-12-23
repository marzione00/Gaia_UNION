---
id: m01
titolo: Mass, volume and density in {{colonia}}
sottotitolo: What a balance measures, why weight changes from one planet to another and how density recognises a substance
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: matter, mass and weight; states of aggregation; intensive and extensive properties; physical and chemical properties; definition of density; units of measurement and conversions
fonti: BIPM, The International System of Units (SI Brochure), 9th edition, 2019; P. Atkins, L. Jones, L. Laverman, Chemical Principles. The Quest for Insight, 7th edition, W. H. Freeman, 2016, chapter “Fundamentals”; W. M. Haynes (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016, tables of densities; Book of the galaxy, chapter “Matter, properties and density”
c-pw: 70*g
c-pe: 70*9.80665
c-dp: (g/9.80665-1)*100
c-ms: 2.7*120
c-vs: ms/2.7
c-mw: 1000*0.9972
c-vf: 250/0.789
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
---
## The warehouse’s first cargo {#carico}

On the day of the landing in {{colonia}} the head of the warehouse receives a crate of aluminium ingots, a drum of ethanol, sacks of salt and a cylinder of nitrogen. To register them he needs two pieces of information for each load: how much matter it contains and how much space it occupies. The first is called mass, the second volume. Their ratio, density, will also tell him whether the contents match the label, because two different substances almost always occupy different volumes for the same mass.

This chapter introduces the three quantities, the way to measure them and the units in which they are written. It also introduces some distinctions on which the whole of chemistry rests: between mass and weight, between the three states of aggregation, between properties that depend on the quantity of matter and properties that characterise it, between properties that are observed without transforming the substance and properties that show themselves only in a reaction.

## Matter, mass and weight {#massa}

Matter is the name given to everything that has mass and occupies space: the gas of a cylinder, the water of a tank, the metal of an ingot. Mass measures the quantity of matter of a body and, in physics, its inertia, that is the resistance that the body puts up to a change in its motion. In the International System the unit of mass is the kilogram, defined since 2019 through the fixed value of the Planck constant. The mass of a body stays the same wherever it is taken: a one-kilogram ingot has a mass of one kilogram on Earth, on {{pianeta}} and in space.

Weight, by contrast, is a force, the one with which a planet attracts the body. It is the product of the mass and the acceleration of gravity of the place,

$$P = m\,g ,$$

and it is measured in newtons. On {{pianeta}} gravity is {{g|2}} metres per second squared, against the Earth’s 9.81. A settler of 70 kilograms therefore weighs {{pw|0}} newtons, while on Earth he weighed {{pe|0}}: his weight has increased by about {{dp|1}}%, his mass has stayed identical.

The distinction has practical consequences for instruments. A two-pan balance compares the mass of an object with that of known standards: since gravity acts in the same way on the two pans, equilibrium is reached with the same standards on any planet. A spring balance or an electronic balance measures a force instead, and converts it into mass with a factor calibrated for a certain gravity. Brought from Earth without being calibrated again, an electronic balance in {{colonia}} would show masses about {{dp|1}}% larger. This is why the first job of the colony’s laboratory was to calibrate all the balances with certified standard masses.

## The states of aggregation {#stati}

Matter commonly appears in three states. A solid has a shape and a volume of its own: its particles occupy almost fixed positions, around which they vibrate. A liquid has a volume of its own, almost independent of pressure, and takes the shape of its container: the particles stay close together but can slide over one another. A gas occupies all the available volume and is easily compressed: the particles are far apart compared with their size and move almost independently, colliding with one another and with the walls.

The differences between the states can be read in the numbers. Liquid water at {{Tc|0}} degrees has a density of about 997 kilograms per cubic metre; the water vapour given off when it boils, at the pressure of the air of {{pianeta}}, has less than half a kilogram. Between liquid and gas the volume occupied by the same mass therefore grows thousands of times. Between solid and liquid the difference is small, usually a few per cent, because in both states the particles are in contact.

The state of a substance depends on temperature and pressure. The nitrogen in the cylinder is a gas at room temperature and becomes liquid below 196 degrees below zero at a pressure of one bar; salt stays solid up to 801 degrees. On {{pianeta}}, where the pressure is {{pBar|2}} bar, water boils at a lower temperature than on Earth, as happens high in the mountains on Earth. The section [The states of aggregation](unit:chemistry-01#stati) of the book describes the transitions with their names; here it is enough to remember that one and the same material can pass from one state to another without changing its chemical nature.

::: figura libro-stati
{"w":660,"h":250,"items":[{"t":"poly","pts":[[30,30],[210,30],[210,210],[30,210]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[120,232],"s":"solid","c":"ax","size":13},{"t":"circle","p":[50,50,11],"c":"body"},{"t":"circle","p":[50,78,11],"c":"body"},{"t":"circle","p":[50,106,11],"c":"body"},{"t":"circle","p":[50,134,11],"c":"body"},{"t":"circle","p":[50,162,11],"c":"body"},{"t":"circle","p":[50,190,11],"c":"body"},{"t":"circle","p":[78,50,11],"c":"body"},{"t":"circle","p":[78,78,11],"c":"body"},{"t":"circle","p":[78,106,11],"c":"body"},{"t":"circle","p":[78,134,11],"c":"body"},{"t":"circle","p":[78,162,11],"c":"body"},{"t":"circle","p":[78,190,11],"c":"body"},{"t":"circle","p":[106,50,11],"c":"body"},{"t":"circle","p":[106,78,11],"c":"body"},{"t":"circle","p":[106,106,11],"c":"body"},{"t":"circle","p":[106,134,11],"c":"body"},{"t":"circle","p":[106,162,11],"c":"body"},{"t":"circle","p":[106,190,11],"c":"body"},{"t":"circle","p":[134,50,11],"c":"body"},{"t":"circle","p":[134,78,11],"c":"body"},{"t":"circle","p":[134,106,11],"c":"body"},{"t":"circle","p":[134,134,11],"c":"body"},{"t":"circle","p":[134,162,11],"c":"body"},{"t":"circle","p":[134,190,11],"c":"body"},{"t":"circle","p":[162,50,11],"c":"body"},{"t":"circle","p":[162,78,11],"c":"body"},{"t":"circle","p":[162,106,11],"c":"body"},{"t":"circle","p":[162,134,11],"c":"body"},{"t":"circle","p":[162,162,11],"c":"body"},{"t":"circle","p":[162,190,11],"c":"body"},{"t":"circle","p":[190,50,11],"c":"body"},{"t":"circle","p":[190,78,11],"c":"body"},{"t":"circle","p":[190,106,11],"c":"body"},{"t":"circle","p":[190,134,11],"c":"body"},{"t":"circle","p":[190,162,11],"c":"body"},{"t":"circle","p":[190,190,11],"c":"body"},{"t":"poly","pts":[[240,30],[420,30],[420,210],[240,210]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[330,232],"s":"liquid","c":"ax","size":13},{"t":"circle","p":[291.2,142.2,11],"c":"body"},{"t":"circle","p":[348.6,85.7,11],"c":"body"},{"t":"circle","p":[257.9,176.8,11],"c":"body"},{"t":"circle","p":[294.4,105.7,11],"c":"body"},{"t":"circle","p":[403.4,133.5,11],"c":"body"},{"t":"circle","p":[379.8,134.2,11],"c":"body"},{"t":"circle","p":[350,180.4,11],"c":"body"},{"t":"circle","p":[300.6,81.7,11],"c":"body"},{"t":"circle","p":[314.5,172.5,11],"c":"body"},{"t":"circle","p":[386.1,89.5,11],"c":"body"},{"t":"circle","p":[348.7,113.5,11],"c":"body"},{"t":"circle","p":[382.7,194.9,11],"c":"body"},{"t":"circle","p":[330.8,195.8,11],"c":"body"},{"t":"circle","p":[324.1,139.4,11],"c":"body"},{"t":"circle","p":[351.3,148.3,11],"c":"body"},{"t":"circle","p":[259,150.7,11],"c":"body"},{"t":"circle","p":[259.3,85.1,11],"c":"body"},{"t":"circle","p":[373.5,110,11],"c":"body"},{"t":"circle","p":[389.7,159.9,11],"c":"body"},{"t":"circle","p":[281.4,171.4,11],"c":"body"},{"t":"circle","p":[263.4,110,11],"c":"body"},{"t":"circle","p":[324.2,106.9,11],"c":"body"},{"t":"circle","p":[277.3,195,11],"c":"body"},{"t":"circle","p":[401,107,11],"c":"body"},{"t":"circle","p":[307.2,195.5,11],"c":"body"},{"t":"circle","p":[401.6,180.4,11],"c":"body"},{"t":"poly","pts":[[450,30],[630,30],[630,210],[450,210]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[540,232],"s":"gas","c":"ax","size":13},{"t":"circle","p":[480,60,11],"c":"body"},{"t":"circle","p":[570,55,11],"c":"body"},{"t":"circle","p":[520,110,11],"c":"body"},{"t":"circle","p":[600,130,11],"c":"body"},{"t":"circle","p":[490,170,11],"c":"body"},{"t":"circle","p":[560,185,11],"c":"body"},{"t":"arrow","p":[494.4,66.4,519.6,77.6],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[558.8,67.8,539.2,90.2],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[532.8,100.4,555.2,83.6],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[592,115.6,578,90.4],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[504.4,162,529.6,148],"c":"force","w":1.4,"head":6},{"t":"arrow","p":[571.2,193,590.8,207],"c":"force","w":1.4,"head":6}]}
---
A schematic representation of the particles in the three states of aggregation. In the solid the particles occupy ordered positions; in the liquid they remain in contact in disorder; in the gas they are widely spaced and move freely.
:::

## Extensive and intensive properties {#proprieta}

The properties of a sample fall into two families. Extensive properties depend on the quantity of matter: the mass, the volume, the heat needed to warm the sample by one degree. When the sample is doubled they double too. Intensive properties stay the same whatever the quantity: the temperature, the melting temperature, the colour, the density. One litre and ten litres of pure ethanol, at the same temperature, have the same density and boil at the same temperature.

The ratio between two extensive properties is an intensive property, because the quantity cancels in the ratio. Density is the most important case: mass and volume grow together, and their ratio stays fixed for a given substance under given conditions. This is why intensive properties serve to recognise substances, and extensive ones to say how much of them we have.

## Physical and chemical properties {#fisiche-chimiche}

A second distinction concerns the way in which a property is observed. A physical property is measured without transforming the substance into another: the density, the electrical conductivity, the boiling temperature, the hardness. A chemical property describes instead how the substance is transformed when it reacts with others: aluminium becomes covered in air with a thin layer of oxide that protects it, ethanol burns in the presence of oxygen, salt dissolves in water without reacting with it.

This last example shows that the distinction calls for care. The dissolving of salt is a physical change, because when the water evaporates the original salt is found again; the combustion of ethanol is a chemical change, because the products, carbon dioxide and water, are new substances, and ethanol cannot be recovered from the products as a whole by a simple change of state. Inside the nitrogen cylinder ethanol would stay intact even next to a spark, because there is no oxygen: the chemical property of ethanol stays the same, the conditions in which it shows itself change.

## Density {#densita}

The density of a material is the ratio between the mass of a sample and its volume:

$$\rho = \frac{m}{V} .$$

In the International System it is measured in kilograms per cubic metre. In the laboratory grams per cubic centimetre are often used, which coincide with grams per millilitre and with kilograms per litre. Passing between the two units takes a factor of a thousand:

$$1\un{g/cm^3} = \frac{10^{-3}\un{kg}}{10^{-6}\un{m^3}} = 1000\un{kg/m^3} .$$

The relation is used in three directions. When the density is known, the mass of a given volume is $m = \rho V$: a litre of water at {{Tc|0}} degrees, with a density of 0.9972 grams per millilitre, has a mass of {{mw|1}} grams. The volume of a given mass is $V = m/\rho$: 250 grams of ethanol, with a density of 0.789 grams per millilitre, occupy {{vf|0}} millilitres, a quarter more than 250 grams of water would occupy. Finally, from the measured mass and volume one derives the density and, by comparing it with the tables, recognises the material.

This is what the warehouseman does with the ingots. An ingot 20 centimetres long, 6 wide and 1 high has a volume of 120 cubic centimetres; if it is aluminium, with a density of 2.70 grams per cubic centimetre, its mass must be {{ms|0}} grams. An ingot of the same size with a mass of 1360 grams would have a density of about 11.3 grams per cubic centimetre, that of lead: two grey metals, similar in appearance, can be told apart at once with a balance and a ruler.

## How much densities vary {#valori}

The densities of common materials cover an enormous range. Gases, at pressures of the order of one bar, have densities of the order of a kilogram per cubic metre; the air of {{pianeta}}, thin but rich in carbon dioxide, has about {{rair|2}}. Liquids mostly lie between 700 and 1600 kilograms per cubic metre, with mercury as the great exception at 13,530. Solids go from the 534 of lithium, the lightest metal, to the 22,590 of osmium, the densest element.

Two factors determine the density of a solid or a liquid. The first is the mass of the particles: a gold atom has a mass about seven times that of an aluminium atom. The second is the way in which the particles are arranged: for the same mass of the atoms, a compact structure is denser than an open one. Diamond and graphite are both pure carbon, but graphite has a density of about 2.2 grams per cubic centimetre and diamond of 3.5, because in diamond the atoms are packed tightly in a three-dimensional network and in graphite they are arranged in layers some distance apart.

::: figura libro-densita
{"w":640,"h":355,"items":[{"t":"text","p":[142,43],"s":"air (20 °C)","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,33,8.5,14],"c":"force2","r":1},{"t":"text","p":[163.5,44],"s":"0.0012","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,64],"s":"ethanol","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,54,304.2,14],"c":"force2","r":1},{"t":"text","p":[459.2,65],"s":"0.789","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,85],"s":"ice","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,75,311,14],"c":"force2","r":1},{"t":"text","p":[466,86],"s":"0.917","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,106],"s":"water","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,96,314.9,14],"c":"force2","r":1},{"t":"text","p":[469.9,107],"s":"0.998","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,127],"s":"sea water","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,117,316.3,14],"c":"force2","r":1},{"t":"text","p":[471.3,128],"s":"1.03","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,148],"s":"aluminium","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,138,360.3,14],"c":"force","r":1},{"t":"text","p":[515.3,149],"s":"2.70","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,169],"s":"pyrite","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,159,388.4,14],"c":"force","r":1},{"t":"text","p":[543.4,170],"s":"about 5","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,190],"s":"iron","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,180,409.1,14],"c":"force","r":1},{"t":"text","p":[564.1,191],"s":"7.87","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,211],"s":"copper","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,201,415,14],"c":"force","r":1},{"t":"text","p":[570,212],"s":"8.96","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,232],"s":"lead","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,222,425.7,14],"c":"force","r":1},{"t":"text","p":[580.7,233],"s":"11.34","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,253],"s":"mercury","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,243,433.8,14],"c":"force","r":1},{"t":"text","p":[588.8,254],"s":"13.53","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,274],"s":"gold","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,264,450,14],"c":"force4","r":1},{"t":"text","p":[605,275],"s":"19.32","c":"ax","size":10,"a":"start"},{"t":"text","p":[142,295],"s":"osmium","c":"ax","size":11,"a":"end"},{"t":"rect","p":[150,285,457.2,14],"c":"force","r":1},{"t":"text","p":[612.2,296],"s":"22.59","c":"ax","size":10,"a":"start"},{"t":"line","p":[150,309,620.1,309],"c":"ax","w":1.4},{"t":"line","p":[150,309,150,314],"c":"ax","w":1.2},{"t":"text","p":[150,328],"s":"0.001","c":"muted","size":11},{"t":"line","p":[255,309,255,314],"c":"ax","w":1.2},{"t":"text","p":[255,328],"s":"0.01","c":"muted","size":11},{"t":"line","p":[360,309,360,314],"c":"ax","w":1.2},{"t":"text","p":[360,328],"s":"0.1","c":"muted","size":11},{"t":"line","p":[465,309,465,314],"c":"ax","w":1.2},{"t":"text","p":[465,328],"s":"1","c":"muted","size":11},{"t":"line","p":[570,309,570,314],"c":"ax","w":1.2},{"t":"text","p":[570,328],"s":"10","c":"muted","size":11},{"t":"text","p":[618.1,345],"s":"density (g/cm³), logarithmic scale","c":"ax","size":12,"a":"end"}]}
---
Density of some materials at room temperature, on a logarithmic scale. From air to osmium, the densest of the elements, more than four orders of magnitude are covered; water, ice and ethanol have densities close to $1\un{g/cm^3}$.
:::

## Check questions {#controllo}

::: esercizio The balance brought from Earth [base]
An electronic balance calibrated on Earth shows 1.031 kilograms when a standard mass of one kilogram is placed on the pan, in {{colonia}}. What does the balance really measure, and how should the reading be corrected?
>>> soluzione
The balance measures the force exerted on the pan, that is the weight, and converts it into mass by dividing by the Earth’s gravity. On {{pianeta}} the weight of one kilogram is {{g|2}} newtons, which divided by 9.81 gives about 1.03. Every reading must therefore be divided by the ratio between the two gravities, or the balance must be calibrated again with the standard mass. Thinking that the mass of the standard has changed is the commonest error: the mass of a body does not depend on the planet.
:::

::: esercizio What doubles [base]
A drum contains 200 litres of ethanol at {{Tc|0}} degrees. 100 litres of it are poured into a second drum. Which of mass, volume, density and boiling temperature are different in the two drums after the pouring, compared with the full drum?
>>> soluzione
Mass and volume are halved, because they are extensive properties. Density and boiling temperature stay the same, because they are intensive. Anyone who answers that the density is halved is confusing the ratio between mass and volume with the mass: both quantities are halved, and their ratio stays unchanged.
:::

::: esercizio Two grey ingots [medio]
Two ingots have the same volume of 80 cubic centimetres. The first has a mass of 216 grams, the second of 571 grams. Which metals may they be, given that aluminium has a density of 2.70, zinc 7.14 and iron 7.87 grams per cubic centimetre?
>>> soluzione
The densities are $216/80 = 2.70$ and $571/80 \approx 7.14$ grams per cubic centimetre: aluminium and zinc. Iron would have required a mass of about 630 grams. Density narrows down the possibilities; for a safe conclusion at least one other property is needed, such as the colour or the melting temperature, because different alloys can have similar densities.
:::
