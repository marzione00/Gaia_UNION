---
id: m12
titolo: Why wet sand stands up
sottotitolo: An estimate, made among the crescent dunes near the lagoon of {{pianeta}}, of the force with which a bridge of water holds two grains together, compared with their weight and with the wind of the dense air that moves dry sand
tipo: stima
livello: applica
minuti: 40
luogo: raro:barcane
concetti: surface tension and capillarity; hydrogen bond; intramolecular and intermolecular forces; orders of magnitude
fonti: J. N. Israelachvili, Intermolecular and Surface Forces, 3rd edition, Academic Press, 2011, chapter 17; M. Pakpour, M. Habibi, P. Møller, D. Bonn, How to construct the perfect sandcastle, Scientific Reports 2 (2012) 549; R. A. Bagnold, The Physics of Blown Sand and Desert Dunes, Methuen, 1941, chapter 5; Book of the galaxy, chapter “Intermolecular forces”, section “Surface tension and viscosity”
c-ra: pBar*1e5*0.0296/(8.314*T)
c-wg: 4/3*pi*(2e-4)^3*2650*g
c-fr: 2*pi*0.072*2e-4/(4/3*pi*(2e-4)^3*2650*g)
c-ut: 0.1*sqrt((2650-pBar*1e5*0.0296/(8.314*T))/(pBar*1e5*0.0296/(8.314*T))*g*4e-4)
---
## The dunes {#dune}

South of the lagoon of {{pianeta}}, where the shore becomes an expanse of sand, the wind builds crescent-shaped dunes, with their horns pointing downwind: barchans. Tavita Leota takes her class there at sunset. The sand of the dunes, being dry, runs through the fingers and slides down the steep side of the dune as soon as the slope passes some thirty degrees. Near the water, on the other hand, the same sand, when wet, can be shaped into vertical walls and towers. What holds it together? The answer, says Tavita, is the same thing that makes water rise in capillary tubes, and it can be estimated in a few steps.

## The bridge of water {#ponte}

Between two grains of wet sand the water forms a small bridge, a neck of liquid that joins them at the point where they touch. The surface of the bridge is curved inwards, like the waist of an hourglass, and the water inside the bridge is at a lower pressure than the air. The surface tension along the edge and the low pressure inside pull the two grains towards each other. For two completely wetted spheres of radius $R$, with a small bridge, the force is about

$$F \simeq 2\pi\gamma R ,$$

where $\gamma$ is the surface tension of water. Curiously, the force does not depend on the quantity of water, provided the bridge is small compared with the grains.

## The calculation {#conto}

For a grain of quartz of radius 0.2 millimetres, that is, medium sand, with $\gamma = 0.072$ newtons per metre, the force of the bridge is $2\pi \times 0.072 \times 2\cdot10^{-4} \approx 9\cdot10^{-5}$ newtons. The weight of the grain, with a density of 2650 kilograms per cubic metre and the gravity of {{pianeta}}, about {{g|2}} metres per second squared, is about {{wg}} newtons. The ratio between the two forces is about {{fr|0}}: every bridge of water holds the grain with a force almost a hundred times its weight. This is why a wall of wet sand can stand vertical for tens of centimetres.

## How it depends on size {#dimensioni}

The sum also shows why wet gravel cannot be shaped. The force of the bridge grows as the radius of the grain, the weight as the cube of the radius. Their ratio therefore decreases as the square of the radius. For grains ten times larger, two millimetres in radius, the ratio falls a hundredfold, to about one: the bridge barely manages to support the weight, and wet gravel collapses. For a very fine powder, by contrast, the ratio grows enormously, and the wet powder becomes a paste, like clay.

## Too much water {#troppa}

Sand completely immersed in water does not stand up, as anyone knows who has built a castle too close to the waves. When the spaces between the grains are full of water, the bridges disappear: there is no longer a curved surface between water and air, and surface tension no longer pulls anything. Measurements made on Earth in 2012 indicate that sand is strongest with little water, around one per cent by volume, enough to form bridges between almost all neighbouring grains, too little to fill the spaces.

## A test on the shore {#prova}

Tavita has the estimate tested with three glasses. Into the first the students press dry sand, into the second sand with a spoonful of water per glass, into the third completely soaked sand; then they turn the glasses over on the shore and lift them. The dry sand spreads into a low heap, with sides sloping at some thirty degrees; the soaked sand slumps into a puddle; the slightly damp sand stays standing, with the shape of the glass and sharp edges. The students then try digging a tunnel in the damp sand, and the roof holds. The test confirms the two conclusions of the estimate: bridges of water hold the sand with much more than the weight of the grains, and they work only if there is little water.

## The wind of the dense air {#vento}

For the dry sand of the barchans it is the wind that counts. A grain leaves the surface when the push of the air overcomes its weight, and the push grows with the density of the air. The air of {{pianeta}}, at a pressure of about {{pBar|1}} bars, is very dense: about {{ra|0}} kilograms per cubic metre, more than ten times the Earth’s air. An empirical formula for the threshold speed of the wind at the ground, proportional to the root of the ratio between the density of the grain and that of the air, gives for the medium sand of {{pianeta}} about {{ut|2}} metres per second, against about 0.3 on Earth. A light wind, here, is enough to move the sand: the dunes shift faster than those on Earth, while the wet sand of the shore stays put, held by its bridges of water.

## The surface of the dunes {#superficie}

Before going back, Tavita points out a detail on the dune nearest the shore. After the night’s rain, a thin crust of damp sand covers the upwind side, and the morning wind cannot lift its grains; only where the crust has dried does the sand begin to flow again. For a few hours after every rain the dunes of {{pianeta}} stay still, held by the same force that keeps sandcastles standing: a film of water and its bridges between the grains.

## What is learnt {#lezione}

The estimate holds two worlds on one page. On the shore, the forces between water molecules, through surface tension, beat the weight of the grains by a factor of a hundred. On the dunes, where water is lacking, weight decides once more, and the sand obeys only the wind.

## Questions {#esercizi}

::: esercizio Fine sand [medio]
Repeat the comparison between the force of the bridge and the weight for a grain 0.05 millimetres in radius, using the dependence on the square of the radius.
>>> soluzione
The radius is four times smaller, and the ratio grows $4^2 = 16$ times: about $94 \times 16 \approx 1500$.
:::

::: esercizio The critical radius [medio]
For what radius of the grain does the force of the bridge equal the weight, on {{pianeta}}?
>>> soluzione
The ratio is about 94 for a radius of 0.2 millimetres and decreases as the square of the radius: it falls to one for $R \approx 0.2 \times \sqrt{94} \approx 1.9$ millimetres.
:::
