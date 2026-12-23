---
id: m15
titolo: From rocks to discs
sottotitolo: Bridge built between the crystals of an outcrop and the archive of the colony, to discover that a hard disc records data with the same physics with which a lava records the field, that grains that are too small forget through thermal agitation in rocks as in discs, and that the most recent discs write by heating, as a cooling rock does
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:cristalli
concetti: ferromagnetism and domains; hysteresis and Curie temperature; palaeomagnetism; magnetic moment of the electron
fonti: Book of the galaxy, chapter “Maxwell’s equations and the magnetism of matter”, paragraphs “The magnetic moment of the electron”, “Ferromagnetism, domains and hysteresis” and “Palaeomagnetism: rocks that remember”; for the history of discs, the Computer History Museum on the IBM 350 disc and on magnetoresistive heads, and the Seagate press release of January 2024 on heat-assisted recording
---
## An archive among the crystals {#archivio}

The Crystalli Zater are an outcrop of large transparent crystals, some more than a metre long, grown in a cavity that erosion has opened in the side of a hill. Costanza Scalzi comes here for the basalts that surround them, rich in grains of magnetite, and brings Gioele Albertini with her. While the drill is cooling, Gioele asks her where the thousands of measurements of her laboratory end up. On a hard disc, Costanza answers, with a copy on tape in the archive of {{colonia}}. Then she adds that the disc and the basalt, if one looks at them closely, do the same job.

## Magnetic bits {#bit}

A hard disc keeps its data in an extremely thin layer of a magnetic alloy, deposited on a rotating platter. The layer is made of ferromagnetic grains a few nanometres wide. A write head, a small coil with a pointed core, produces a strong field on a tiny zone and orients its magnetisation one way or the other: each zone, made of a few tens of grains, is a bit. Once the field is removed, the residual magnetisation stays, thanks to the coercive field of the alloy, chosen for its wide hysteresis loop, like that of hard materials.

The first commercial disc, the IBM model 350, delivered in 1956, had fifty 24-inch platters that turned at 1200 revolutions per minute and stored five million characters, the equivalent of about 3.75 million bytes. A disc of today, the size of a paperback, holds several million times more.

## Grains that forget {#superpara}

Gioele finds the parallel with the rocks: basalt too preserves an orientation in its grains. Costanza then tells him of a limit that geophysicists and engineers discovered, each on their own account.

The magnetisation of a single-domain grain prefers certain directions of the crystal, and to pass from one way to the other it has to cross an energy barrier proportional to the volume of the grain, $E=KV$, where $K$ measures the strength of the preference. Thermal agitation is constantly trying to cross the barrier. If the energy of the barrier is a few tens of times greater than $kT$, the jumps are so rare that the magnetisation stays stable for centuries or for billions of years. If the grain is smaller, the barrier falls with its volume, the jumps become frequent, and the grain behaves like a paramagnet with an enormous moment: it aligns with an external field and forgets everything as soon as the field disappears. This behaviour is called **superparamagnetism**.

In rocks, magnetite grains smaller than a few hundredths of a micrometre are superparamagnetic and keep no memory; this is why palaeomagnetists look for rocks with grains of intermediate size, small enough to be single domains and large enough to be stable. In discs, shrinking the bits to pack in more of them makes the grains smaller and smaller, until thermal agitation threatens to erase them. The only way out is to increase $K$, that is to use alloys with a stronger directional preference.

## Writing with heat {#calore}

Alloys with a very high $K$, such as those of iron and platinum, have a drawback, however: their coercive field is so large that no head manages to reverse them. The solution was found in the physics of lavas. When a ferromagnetic material is heated, the coercive field drops, and close to the Curie temperature it almost vanishes. In January 2024 the company Seagate announced 30-terabyte discs, delivered from those months on to the large computing centres, which use heat-assisted recording: a minute laser, mounted on the head, heats for an instant the zone to be written, the field of the head orients it while it is hot, and as it cools in a few billionths of a second the zone keeps the orientation. It is a thermoremanent magnetisation, produced on command, nanometre by nanometre.

## Reading with spin {#lettura}

Reading remains. The first discs read the bits by induction: the field of each bit passing under the head induced a small voltage in a coil. With smaller and smaller bits the signal became too weak. In 1988 Albert Fert, in France, and Peter Grünberg, in Germany, independently discovered that a stack of layers of iron and chromium a few atoms thick greatly changes its electrical resistance according to whether the magnetisations of the iron layers are parallel or opposite. The reason lies in the spin of the conduction electrons: those with their magnetic moment aligned with the magnetisation of a layer cross it more easily than the others. The phenomenon, called **giant magnetoresistance**, reached the heads of discs as early as 1997, and in 2007 it earned Fert and Grünberg the Nobel prize for physics.

The magnetic moment of the electron, which Stern and Gerlach saw splitting a silver beam in two, has thus become, with magnetoresistive heads and with those that followed them, the heart of the reading of almost all the hard discs built since.

## The tape of the archive {#nastro}

The safety copy of Costanza’s measurements is kept off the discs. The archive of {{colonia}} stores its data on magnetic tapes, wound in cartridges and locked in cupboards. Tape uses the same physics as the disc, with magnetic grains on a plastic film that runs under a head, but it has two advantages for an archive: it costs little per byte and, once put away, it stays disconnected from every network and from every electrical fault. Its enemies are heat, which brings the grains closer to thermal oblivion and degrades the film, and humidity. This is why the colony’s archive is in an underground module, at a cool and constant temperature, and the tapes are copied every few years onto new media.

## Back to the basalt {#ritorno}

Gioele sums up the bridge. A lava cooling in the field of the dynamo and a disc cooling in the field of the head do the same thing: they lock in a magnetisation while the material drops below the temperature at which the coercive field becomes large. In both cases the memory depends on the size of the grains and on the barrier that separates them from oblivion. Costanza adds one difference: a disc promises a few decades, the basalt of Zater has kept its promise for more than four billion years.

## Check questions {#controllo}

::: esercizio The first disc [base]
The IBM 350 disc stored about 3.75 million bytes on fifty platters. How many bytes per platter? How many times more does a modern disc of 30 terabytes, that is $3\times10^{13}$ bytes, contain?
>>> soluzione
$3.75\times10^6/50=7.5\times10^4$ bytes per platter. The ratio of the total capacities is $3\times10^{13}/3.75\times10^6\approx8\times10^6$.
:::

::: esercizio The barrier of the grain [medio]
A cubic grain 8 nm on a side has $K=5\times10^5$ J/m³. What is the barrier $KV$, and how many times does it exceed $kT$ at 300 K? And for a 6 nm grain?
>>> soluzione
$V=5.12\times10^{-25}$ m³ and $KV\approx2.6\times10^{-19}$ J; $kT\approx4.1\times10^{-21}$ J, and the ratio is about 62. For 6 nm, $V=2.16\times10^{-25}$ m³ and the ratio drops to about 26: the grain is much less stable.
:::

::: esercizio Writing hot [avanzato]
In an alloy for heat-assisted recording the barrier is 80 times $kT$ at 300 K. When it is heated to 700 K, its $K$ is reduced to a tenth. What is the ratio between the barrier and $kT$ during writing?
>>> soluzione
The barrier becomes 8 times $kT_{300}$, and $kT$ at 700 K is $7/3$ times that at 300 K: the ratio is $8\times3/7\approx3.4$, and the zone is easily reversed.
:::
