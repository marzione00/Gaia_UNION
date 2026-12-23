---
id: m01
titolo: The nucleus that splits
sottotitolo: School chapter in the small nuclear power station of the city on the caldera, where a visit to the reactor leads one to retrace the discovery of fission, to calculate the energy released by a uranium nucleus, to understand how a chain reaction is lit and governed and why the planet’s hot air makes it harder to turn heat into electricity
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: fission and chain reaction; nuclear reactor and delayed neutrons
fonti: Book of the galaxy, chapter “Energy from the nucleus: fusion in stars”, paragraphs “Before you start”, “Nuclear fission” and “The nuclear reactor”; the colony’s power station is invented
c-fs: 4e6/(200*1.602e-13)
c-gd: fs*86400/6.022e23*235
c-gp: gd*dayH/24
c-cn: 100*(1-T/600)
c-ce: 100*(1-300/600)
---
## A visit to the power station {#visita}

The nuclear power station of {{colonia}} occupies a low, massive building on the side of the city away from the caldera. Inside, under a pool of water eight metres deep, sits a small reactor of four megawatts of thermal power, which supplies about one megawatt of electricity, enough for the houses, the school, the greenhouses and the laboratories. Folco Ardizzone, the engineer who runs it, welcomes a class led by Albertina Quaglieri, the student who asked for the visit. From the railing above the pool one sees the core, a lattice of fuel elements immersed in the water, wrapped in a faint blue glow. Albertina asks what that light is. Folco answers that it comes from fast electrons, produced by the radiation of the core, which in the water travel faster than light itself does in that medium and emit it like a luminous shock wave. But to understand where they come from one has to start from a uranium nucleus that splits.

## The discovery {#scoperta}

In the 1930s many laboratories were bombarding the elements with neutrons, which had just been discovered, to see which new nuclei would form. The neutron, having no charge, enters nuclei without being repelled. Bombarding uranium, the heaviest element then known, Enrico Fermi in Rome and other groups thought they had produced even heavier elements. In December 1938, in Berlin, Otto Hahn and Fritz Strassmann found instead among the products barium, an element with about half the mass of uranium. It was a result that chemistry imposed and that physics could not explain.

A few weeks later Lise Meitner, who had worked with Hahn for thirty years and who a few months earlier had had to flee Germany, and her nephew Otto Frisch found the explanation. The uranium nucleus, after absorbing a neutron, behaves like a charged, vibrating drop of liquid: the electric repulsion between its ninety-two protons almost exactly balances the surface tension of the nuclear force, and a small deformation is enough to make it stretch, narrow at the waist and break in two. Hahn’s letter reached Meitner during the Christmas holidays at Kungälv, in Sweden, where Frisch joined her. On a walk in the snow, he on skis and she on foot, they sat down on a tree trunk and did the sums on scraps of paper. The two fragments, pushed apart by electric repulsion, had to acquire an energy of about 200 MeV; Meitner, who knew the masses of the nuclei by heart, calculated that the fragments together weighed about one fifth of the mass of a proton less than the starting nucleus, and that that mass, multiplied by $c^2$, gave precisely 200 MeV. Frisch called the process **fission**, borrowing the term with which biologists refer to the division of a cell.

## The energy of a nucleus {#energia}

Folco shows the class why fission releases so much energy. In uranium the binding energy is about 7.6 MeV per nucleon; in fragments of intermediate mass, such as barium and krypton, about 8.5. Splitting the nucleus one moves to more tightly bound nuclei, and the difference, about 0.9 MeV for each of the 236 nucleons of the compound nucleus, comes to about 200 MeV per fission. A typical reaction is
$$^{235}\mathrm{U}+\mathrm{n}\to{}^{141}\mathrm{Ba}+{}^{92}\mathrm{Kr}+3\,\mathrm{n}.$$
Almost all the energy appears as kinetic energy of the two fragments, which fly off in opposite directions and stop within a few micrometres in the fuel material, heating it. The rest is carried by the neutrons, by the gamma rays and by the beta decays of the fragments, which are nuclei with too many neutrons and therefore radioactive.

Two hundred million electronvolts per nucleus are more than twenty million times the energy released by a methane molecule when it burns. One kilogram of uranium-235 entirely fissioned releases about $8\cdot10^{13}$ joules, the energy of the combustion of almost three thousand tonnes of coal. The reactor of {{colonia}}, at four megawatts, produces about {{fs}} fissions per second, and consumes about {{gd|1}} grams of uranium-235 per Earth day, about {{gp|1}} grams for every day of the planet: in a year, a little more than one and a half kilograms.

## The chain reaction {#catena}

The decisive property of fission is that it releases neutrons: on average about 2.4 for every fission of uranium-235. If at least one of them causes another fission, the process sustains itself, and it is a **chain reaction**. The average number of new fissions produced by the neutrons of one fission is called the multiplication factor $k$. With $k$ less than 1 the reaction dies out; with $k$ greater than 1 it grows from generation to generation; with $k$ equal to 1 it stays constant. In a reactor one works precisely at $k=1$.

The first controlled chain reaction was achieved on 2 December 1942 by the group of Fermi, who had emigrated to the United States, in a pile of blocks of graphite and natural uranium built under the stands of a sports field of the University of Chicago. It worked for a few minutes, with a power of half a watt, and was shut down by inserting cadmium rods.

::: figura libro-fissione
{"w":760,"h":325,"items":[{"t":"arrow","p":[20,150,72,150],"c":"force2","w":2,"head":7},{"t":"text","p":[40,138],"s":"neutron","c":"force2","size":10},{"t":"circle","p":[90,150,13],"c":"force4"},{"t":"circle","p":[110,136,6],"c":"muted"},{"t":"circle","p":[110,164,6],"c":"muted"},{"t":"arrow","p":[112,150,260,60],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[280,60,13],"c":"force4"},{"t":"circle","p":[300,46,6],"c":"muted"},{"t":"circle","p":[300,74,6],"c":"muted"},{"t":"arrow","p":[112,150,260,150],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[280,150,13],"c":"force4"},{"t":"circle","p":[300,136,6],"c":"muted"},{"t":"circle","p":[300,164,6],"c":"muted"},{"t":"arrow","p":[112,150,260,240],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[280,240,13],"c":"force4"},{"t":"circle","p":[300,226,6],"c":"muted"},{"t":"circle","p":[300,254,6],"c":"muted"},{"t":"arrow","p":[302,60,450,25],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,25,13],"c":"force4"},{"t":"circle","p":[490,11,6],"c":"muted"},{"t":"circle","p":[490,39,6],"c":"muted"},{"t":"arrow","p":[302,60,450,75],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,75,13],"c":"force4"},{"t":"circle","p":[490,61,6],"c":"muted"},{"t":"circle","p":[490,89,6],"c":"muted"},{"t":"arrow","p":[302,150,450,125],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,125,13],"c":"force4"},{"t":"circle","p":[490,111,6],"c":"muted"},{"t":"circle","p":[490,139,6],"c":"muted"},{"t":"arrow","p":[302,150,450,175],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,175,13],"c":"force4"},{"t":"circle","p":[490,161,6],"c":"muted"},{"t":"circle","p":[490,189,6],"c":"muted"},{"t":"arrow","p":[302,240,450,225],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,225,13],"c":"force4"},{"t":"circle","p":[490,211,6],"c":"muted"},{"t":"circle","p":[490,239,6],"c":"muted"},{"t":"arrow","p":[302,240,450,275],"c":"force2","w":1.6,"head":7},{"t":"circle","p":[470,275,13],"c":"force4"},{"t":"circle","p":[490,261,6],"c":"muted"},{"t":"circle","p":[490,289,6],"c":"muted"},{"t":"arrow","p":[492,25,560,13],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,25,560,37],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,75,560,63],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,75,560,87],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,125,560,113],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,125,560,137],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,175,560,163],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,175,560,187],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,225,560,213],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,225,560,237],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,275,560,263],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[492,275,560,287],"c":"force2","w":1.3,"head":6},{"t":"text","p":[90,190],"s":"uranium-235","c":"force4","size":10},{"t":"text","p":[122,122],"s":"fragments","c":"muted","size":10,"a":"start"},{"t":"text","p":[600,150],"s":"the chain","c":"ax","size":11,"a":"start"},{"t":"text","p":[600,166],"s":"continues","c":"ax","size":11,"a":"start"},{"t":"text","p":[90,312],"s":"1 fission","c":"ax","size":10},{"t":"text","p":[280,312],"s":"3 fissions","c":"ax","size":10},{"t":"text","p":[470,312],"s":"6 fissions","c":"ax","size":10}]}
---
A chain reaction. Each fission releases on average two or three neutrons, which can cause new fissions. If on average more than one neutron per fission produces another, the number of reactions grows from generation to generation; in a reactor this number is kept exactly equal to one.
:::

## How a reactor is governed {#reattore}

Folco lists the three devices that make a reactor possible. The first is the **moderator**. The neutrons of fission are born fast, with a few million electronvolts, while uranium-235 splits much more easily when it is struck by slow neutrons, with energies of a fraction of an electronvolt. The water of the pool slows the neutrons down with a series of collisions with hydrogen nuclei, of almost equal mass: like a billiard ball striking another ball, the neutron loses on average half its energy at every collision, and after some twenty collisions it is thermal.

The second is **enrichment**. Natural uranium contains a mere 0.72% of uranium-235; the rest is uranium-238, which absorbs slow neutrons without splitting. With water as a moderator the chain reaction requires uranium enriched to 3-5% of uranium-235, and the fuel of the colony’s reactor arrived ready-made on the ships, in sealed elements.

The third is the **control rods**, made of cadmium or boron, materials that absorb neutrons with great ease. Inserted into the core they lower $k$, withdrawn they raise it. Control would be impossible if all the neutrons were born at the instant of fission, because in a water reactor a generation of neutrons lasts less than a thousandth of a second, and even a small excess of $k$ would make the power grow in the blink of an eye. A small fraction of the neutrons, about 0.65% for uranium-235, is however emitted by the fission fragments with delays of seconds or tens of seconds. These **delayed neutrons** lengthen the response time of the reactor to tens of seconds, and leave the control systems all the time they need to step in.

## Heat and the planet {#calore}

The last part of the visit concerns the turbine. The reactor produces heat, and heat becomes work only by passing from a hot source to a cold one. The maximum efficiency, Carnot’s, is $1-T_{\rm fredda}/T_{\rm calda}$. With a circuit working at about 600 kelvins, on Earth, with surroundings at 300 kelvins, the limit would be {{ce|0}}%. On the planet the air is at about {{T|0}} kelvins, and the limit falls to {{cn|0}}%; the real efficiency of the power station is around 25%. This is why part of the waste heat, instead of ending up in the air, warms the water of the greenhouses and of the purification plants, which need it.

Albertina asks what happens to the waste. Folco answers that the fission fragments stay shut inside the fuel elements, and that spent elements rest for years in the pool, where the water absorbs their heat and stops the radiation, before being shut in shielded containers. Their radioactivity decreases quickly in the first few years, when the short-lived fragments decay, and then much more slowly.

Before leaving, the class looks once more at the blue glow. Albertina remarks that the city lives by splitting heavy nuclei, while the star above the clouds lives by joining light nuclei. Folco confirms it: they are the two roads that the binding energy curve leaves open, and the next modules follow the second.

## Check questions {#controllo}

::: esercizio Two hundred MeV [base]
How many joules does a fission of 200 MeV release? How many fissions per second are needed for a thermal power of 4 MW?
>>> soluzione
$200\times1.602\times10^{-13}\approx3.2\times10^{-11}$ J. It takes $4\times10^6/3.2\times10^{-11}\approx{{fs}}$ fissions per second.
:::

::: esercizio The consumption of the reactor [medio]
With the fissions of the previous exercise, how many grams of uranium-235 are consumed in one Earth day? The molar mass is 235 g/mol.
>>> soluzione
In a day there are about ${{fs}}\times86{,}400$ fissions, that is $1.08\times10^{22}$ nuclei, equal to $1.08\times10^{22}/6.022\times10^{23}\times235\approx{{gd|1}}$ g.
:::

::: esercizio The Carnot efficiency [base]
Work out the maximum efficiency of a heat engine between 600 K and 300 K, and between 600 K and {{T|0}} K.
>>> soluzione
The first is $1-300/600=0.50$, 50%. The second is $1-{{T|0}}/600$, about {{cn|0}}%.
:::

::: esercizio The generations of neutrons [avanzato]
In a reactor with $k=1.001$ and a neutron generation of $10^{-4}$ s, by how much would the power grow in one second if all the neutrons were prompt?
>>> soluzione
In one second there are $10^4$ generations, and the power grows by a factor of $1.001^{10^4}=e^{10^4\ln1.001}\approx e^{10}\approx2.2\times10^4$. The delayed neutrons lengthen the average generation to about a tenth of a second, and the growth in one second becomes about one per cent.
:::
