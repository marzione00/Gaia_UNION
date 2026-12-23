---
id: m01
titolo: Molecules with two faces
sottotitolo: The hydrophobic effect and the aggregates that form by themselves
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: amphiphilic molecule; hydrophilic head; hydrophobic tail; hydrophobic effect; bilayer; micelle; vesicle
fonti: J. N. Israelachvili, Intermolecular and Surface Forces, 3rd edition, Academic Press, 2011, chapters 19 and 20; N. A. Campbell, J. B. Reece, Biology, 12th edition, Pearson, 2021, chapters 5 and 7; B. Alberts et al., Molecular Biology of the Cell, 7th edition, Norton, 2022, chapters 10 and 11; Book of the galaxy, chapter “Membranes and protocells”, sections “Why life needs a boundary” and “Molecules with two souls: amphiphiles”
c-fluxp: 100*flux
---

## The problem of the boundary {#confine}

The previous chapter established that every cell has a membrane, and that separation from the environment is the condition of all the rest.

It remains to be understood where the first membrane came from, and the answer is surprising: membranes form by themselves, without anything building them.

The condition is the presence of molecules with a particular property, and water does the rest.

## Amphiphilic molecules {#anfifili}

An amphiphilic molecule has two parts with opposite behaviours towards water.

**The hydrophilic head** is a polar or charged part, which water attracts: a carboxyl group, a phosphate, an alcohol.

**The hydrophobic tail** is a chain of carbon and hydrogen, without charges, which water repels.

The simplest example is a fatty acid: a chain of ten or twenty carbon atoms with a carboxyl group at one end.

The phospholipids of modern membranes are more complex: two fatty acid tails bonded to a glycerol, which carries a phosphate group with another substituent.

| Molecule | Head | Tails | Where it is found |
|---|---|---|---|
| decanoic acid | carboxyl | 1, of 10 carbons | prebiotic synthesis, meteorites |
| oleic acid | carboxyl | 1, of 18 carbons | vegetable oils |
| phosphatidylcholine | phosphate and choline | 2, of 16-18 carbons | animal membranes |
| cardiolipin | two phosphates | 4 | membranes of mitochondria |

## The hydrophobic effect {#idrofobico}

The word “repels” used above is imprecise, and making it precise is the heart of the chapter.

Between a hydrocarbon tail and water there act weak attractions, as between any pair of molecules, and no repulsion. What happens is an effect of water on itself.

A water molecule forms on average 3.5 hydrogen bonds with its neighbours. Around a hydrocarbon tail, which cannot form any, the water molecules arrange themselves so as to keep the bonds among themselves, forming an ordered cage.

The cage has the same energy as the rest of the water and much less entropy, because the molecules have fewer possible orientations.

Bringing two hydrocarbon tails together reduces the total surface in contact with water, so it frees part of the molecules from the cage, and the result is an increase in entropy.

The aggregation of the tails is therefore driven by the entropy of water, instead of by an attraction between the tails, and this explains an unusual characteristic: the hydrophobic effect grows stronger as the temperature increases, up to about seventy degrees.

The detail counts on {{pianeta}}, where the mean temperature is {{Tc|1}} degrees and the springs come out at ninety.

## The three aggregates {#aggregati}

Amphiphilic molecules in water form three structures, and which one forms depends on the shape of the molecule.

**The micelle.** A small sphere with the tails inside and the heads outside, with a radius equal to the length of a tail, that is, two or three nanometres. It forms with cone-shaped molecules, that is, with a wide head and a single tail.

**The bilayer.** Two sheets of molecules facing each other tail to tail, with the heads turned towards the water on both sides. It forms with cylinder-shaped molecules, that is, with two tails and a head of the same width.

**The vesicle.** A bilayer closed on itself, which encloses a volume of water. It forms spontaneously because a flat sheet has exposed edges, where the tails would touch the water, and closing eliminates the edges.

The parameter that decides is called the packing parameter:

$$P = \frac{v}{a_0 \ell} ,$$

with $v$ the volume of the tail, $a_0$ the area of the head and $\ell$ the length of the tail.

| Value of $P$ | Shape of the molecule | Aggregate |
|---|---|---|
| below 1/3 | narrow cone | spherical micelle |
| between 1/3 and 1/2 | wide cone | cylindrical micelle |
| between 1/2 and 1 | cylinder | bilayer, vesicles |
| above 1 | inverted cone | inverse phases |

The phospholipids of membranes have $P$ close to 1, so they form bilayers; single-tailed fatty acids have a smaller $P$ and form micelles, except in particular conditions that the module on the critical concentration examines.

::: figura libro-anfifili
{"w":620,"h":245,"items":[{"t":"line","p":[110,72,110,134],"c":"force3","w":2},{"t":"circle","p":[110,60,12],"c":"force2"},{"t":"text","p":[150,64],"s":"hydrophilic head","c":"force2","size":11,"a":"start"},{"t":"text","p":[150,120],"s":"hydrophobic tail","c":"force3","size":11,"a":"start"},{"t":"text","p":[110,190],"s":"fatty acid","c":"ax","size":13},{"t":"text","p":[110,208],"s":"one chain, small head","c":"muted","size":11},{"t":"poly","pts":[[92,44],[128,44],[116,140],[104,140]],"c":"muted","w":1.2,"close":true,"dash":true},{"t":"line","p":[424,72,424,134],"c":"force3","w":2},{"t":"line","p":[416,72,416,134],"c":"force3","w":2},{"t":"circle","p":[420,60,12],"c":"force2"},{"t":"text","p":[460,64],"s":"hydrophilic head","c":"force2","size":11,"a":"start"},{"t":"text","p":[460,120],"s":"hydrophobic tail","c":"force3","size":11,"a":"start"},{"t":"text","p":[420,190],"s":"phospholipid","c":"ax","size":13},{"t":"text","p":[420,208],"s":"two chains, large head","c":"muted","size":11},{"t":"poly","pts":[[398,44],[442,44],[442,140],[398,140]],"c":"muted","w":1.2,"close":true,"dash":true},{"t":"text","p":[110,232],"s":"cone shape: micelles","c":"muted","size":11},{"t":"text","p":[420,232],"s":"cylinder shape: bilayers","c":"muted","size":11}]}
---
Two amphiphilic molecules. The fatty acid has a single chain and a small head, with an overall shape like a cone; the phospholipid has two chains and a wider head, with a shape close to a cylinder. The shape decides the type of aggregate that the molecules form in water.
:::

::: figura libro-aggregati
{"w":620,"h":220,"items":[{"t":"line","p":[152,110,122,110],"c":"force3","w":2},{"t":"circle","p":[158,110,6],"c":"force2"},{"t":"line","p":[148.8,126.1,121.1,114.6],"c":"force3","w":2},{"t":"circle","p":[154.3,128.4,6],"c":"force2"},{"t":"line","p":[139.7,139.7,118.5,118.5],"c":"force3","w":2},{"t":"circle","p":[143.9,143.9,6],"c":"force2"},{"t":"line","p":[126.1,148.8,114.6,121.1],"c":"force3","w":2},{"t":"circle","p":[128.4,154.3,6],"c":"force2"},{"t":"line","p":[110,152,110,122],"c":"force3","w":2},{"t":"circle","p":[110,158,6],"c":"force2"},{"t":"line","p":[93.9,148.8,105.4,121.1],"c":"force3","w":2},{"t":"circle","p":[91.6,154.3,6],"c":"force2"},{"t":"line","p":[80.3,139.7,101.5,118.5],"c":"force3","w":2},{"t":"circle","p":[76.1,143.9,6],"c":"force2"},{"t":"line","p":[71.2,126.1,98.9,114.6],"c":"force3","w":2},{"t":"circle","p":[65.7,128.4,6],"c":"force2"},{"t":"line","p":[68,110,98,110],"c":"force3","w":2},{"t":"circle","p":[62,110,6],"c":"force2"},{"t":"line","p":[71.2,93.9,98.9,105.4],"c":"force3","w":2},{"t":"circle","p":[65.7,91.6,6],"c":"force2"},{"t":"line","p":[80.3,80.3,101.5,101.5],"c":"force3","w":2},{"t":"circle","p":[76.1,76.1,6],"c":"force2"},{"t":"line","p":[93.9,71.2,105.4,98.9],"c":"force3","w":2},{"t":"circle","p":[91.6,65.7,6],"c":"force2"},{"t":"line","p":[110,68,110,98],"c":"force3","w":2},{"t":"circle","p":[110,62,6],"c":"force2"},{"t":"line","p":[126.1,71.2,114.6,98.9],"c":"force3","w":2},{"t":"circle","p":[128.4,65.7,6],"c":"force2"},{"t":"line","p":[139.7,80.3,118.5,101.5],"c":"force3","w":2},{"t":"circle","p":[143.9,76.1,6],"c":"force2"},{"t":"line","p":[148.8,93.9,121.1,105.4],"c":"force3","w":2},{"t":"circle","p":[154.3,91.6,6],"c":"force2"},{"t":"text","p":[110,190],"s":"micelle","c":"ax","size":13},{"t":"text","p":[110,207],"s":"interior without water","c":"muted","size":11},{"t":"line","p":[232.5,68,232.5,96],"c":"force3","w":2},{"t":"line","p":[227.5,68,227.5,96],"c":"force3","w":2},{"t":"circle","p":[230,62,6],"c":"force2"},{"t":"line","p":[227.5,136,227.5,108],"c":"force3","w":2},{"t":"line","p":[232.5,136,232.5,108],"c":"force3","w":2},{"t":"circle","p":[230,142,6],"c":"force2"},{"t":"line","p":[252.5,68,252.5,96],"c":"force3","w":2},{"t":"line","p":[247.5,68,247.5,96],"c":"force3","w":2},{"t":"circle","p":[250,62,6],"c":"force2"},{"t":"line","p":[247.5,136,247.5,108],"c":"force3","w":2},{"t":"line","p":[252.5,136,252.5,108],"c":"force3","w":2},{"t":"circle","p":[250,142,6],"c":"force2"},{"t":"line","p":[272.5,68,272.5,96],"c":"force3","w":2},{"t":"line","p":[267.5,68,267.5,96],"c":"force3","w":2},{"t":"circle","p":[270,62,6],"c":"force2"},{"t":"line","p":[267.5,136,267.5,108],"c":"force3","w":2},{"t":"line","p":[272.5,136,272.5,108],"c":"force3","w":2},{"t":"circle","p":[270,142,6],"c":"force2"},{"t":"line","p":[292.5,68,292.5,96],"c":"force3","w":2},{"t":"line","p":[287.5,68,287.5,96],"c":"force3","w":2},{"t":"circle","p":[290,62,6],"c":"force2"},{"t":"line","p":[287.5,136,287.5,108],"c":"force3","w":2},{"t":"line","p":[292.5,136,292.5,108],"c":"force3","w":2},{"t":"circle","p":[290,142,6],"c":"force2"},{"t":"line","p":[312.5,68,312.5,96],"c":"force3","w":2},{"t":"line","p":[307.5,68,307.5,96],"c":"force3","w":2},{"t":"circle","p":[310,62,6],"c":"force2"},{"t":"line","p":[307.5,136,307.5,108],"c":"force3","w":2},{"t":"line","p":[312.5,136,312.5,108],"c":"force3","w":2},{"t":"circle","p":[310,142,6],"c":"force2"},{"t":"line","p":[332.5,68,332.5,96],"c":"force3","w":2},{"t":"line","p":[327.5,68,327.5,96],"c":"force3","w":2},{"t":"circle","p":[330,62,6],"c":"force2"},{"t":"line","p":[327.5,136,327.5,108],"c":"force3","w":2},{"t":"line","p":[332.5,136,332.5,108],"c":"force3","w":2},{"t":"circle","p":[330,142,6],"c":"force2"},{"t":"line","p":[352.5,68,352.5,96],"c":"force3","w":2},{"t":"line","p":[347.5,68,347.5,96],"c":"force3","w":2},{"t":"circle","p":[350,62,6],"c":"force2"},{"t":"line","p":[347.5,136,347.5,108],"c":"force3","w":2},{"t":"line","p":[352.5,136,352.5,108],"c":"force3","w":2},{"t":"circle","p":[350,142,6],"c":"force2"},{"t":"text","p":[290,190],"s":"bilayer","c":"ax","size":13},{"t":"text","p":[290,207],"s":"tails facing each other","c":"muted","size":11},{"t":"line","p":[557,110,544,110],"c":"force3","w":2},{"t":"circle","p":[562,110,5],"c":"force2"},{"t":"line","p":[554.7,126.1,542.2,122.4],"c":"force3","w":2},{"t":"circle","p":[559.5,127.5,5],"c":"force2"},{"t":"line","p":[548,140.8,537,133.8],"c":"force3","w":2},{"t":"circle","p":[552.2,143.5,5],"c":"force2"},{"t":"line","p":[537.3,153.1,528.8,143.3],"c":"force3","w":2},{"t":"circle","p":[540.6,156.9,5],"c":"force2"},{"t":"line","p":[523.7,161.8,518.3,150],"c":"force3","w":2},{"t":"circle","p":[525.8,166.4,5],"c":"force2"},{"t":"line","p":[508.1,166.4,506.3,153.6],"c":"force3","w":2},{"t":"circle","p":[508.8,171.4,5],"c":"force2"},{"t":"line","p":[491.9,166.4,493.7,153.6],"c":"force3","w":2},{"t":"circle","p":[491.2,171.4,5],"c":"force2"},{"t":"line","p":[476.3,161.8,481.7,150],"c":"force3","w":2},{"t":"circle","p":[474.2,166.4,5],"c":"force2"},{"t":"line","p":[462.7,153.1,471.2,143.3],"c":"force3","w":2},{"t":"circle","p":[459.4,156.9,5],"c":"force2"},{"t":"line","p":[452,140.8,463,133.8],"c":"force3","w":2},{"t":"circle","p":[447.8,143.5,5],"c":"force2"},{"t":"line","p":[445.3,126.1,457.8,122.4],"c":"force3","w":2},{"t":"circle","p":[440.5,127.5,5],"c":"force2"},{"t":"line","p":[443,110,456,110],"c":"force3","w":2},{"t":"circle","p":[438,110,5],"c":"force2"},{"t":"line","p":[445.3,93.9,457.8,97.6],"c":"force3","w":2},{"t":"circle","p":[440.5,92.5,5],"c":"force2"},{"t":"line","p":[452,79.2,463,86.2],"c":"force3","w":2},{"t":"circle","p":[447.8,76.5,5],"c":"force2"},{"t":"line","p":[462.7,66.9,471.2,76.7],"c":"force3","w":2},{"t":"circle","p":[459.4,63.1,5],"c":"force2"},{"t":"line","p":[476.3,58.2,481.7,70],"c":"force3","w":2},{"t":"circle","p":[474.2,53.6,5],"c":"force2"},{"t":"line","p":[491.9,53.6,493.7,66.4],"c":"force3","w":2},{"t":"circle","p":[491.2,48.6,5],"c":"force2"},{"t":"line","p":[508.1,53.6,506.3,66.4],"c":"force3","w":2},{"t":"circle","p":[508.8,48.6,5],"c":"force2"},{"t":"line","p":[523.7,58.2,518.3,70],"c":"force3","w":2},{"t":"circle","p":[525.8,53.6,5],"c":"force2"},{"t":"line","p":[537.3,66.9,528.8,76.7],"c":"force3","w":2},{"t":"circle","p":[540.6,63.1,5],"c":"force2"},{"t":"line","p":[548,79.2,537,86.2],"c":"force3","w":2},{"t":"circle","p":[552.2,76.5,5],"c":"force2"},{"t":"line","p":[554.7,93.9,542.2,97.6],"c":"force3","w":2},{"t":"circle","p":[559.5,92.5,5],"c":"force2"},{"t":"line","p":[534.1,117.8,546.8,120.7],"c":"force3","w":2},{"t":"circle","p":[529.2,116.7,5],"c":"force2"},{"t":"line","p":[527.4,131.8,537.5,139.9],"c":"force3","w":2},{"t":"circle","p":[523.5,128.7,5],"c":"force2"},{"t":"line","p":[515.2,141.5,520.8,153.2],"c":"force3","w":2},{"t":"circle","p":[513,137,5],"c":"force2"},{"t":"line","p":[500,145,500,158],"c":"force3","w":2},{"t":"circle","p":[500,140,5],"c":"force2"},{"t":"line","p":[484.8,141.5,479.2,153.2],"c":"force3","w":2},{"t":"circle","p":[487,137,5],"c":"force2"},{"t":"line","p":[472.6,131.8,462.5,139.9],"c":"force3","w":2},{"t":"circle","p":[476.5,128.7,5],"c":"force2"},{"t":"line","p":[465.9,117.8,453.2,120.7],"c":"force3","w":2},{"t":"circle","p":[470.8,116.7,5],"c":"force2"},{"t":"line","p":[465.9,102.2,453.2,99.3],"c":"force3","w":2},{"t":"circle","p":[470.8,103.3,5],"c":"force2"},{"t":"line","p":[472.6,88.2,462.5,80.1],"c":"force3","w":2},{"t":"circle","p":[476.5,91.3,5],"c":"force2"},{"t":"line","p":[484.8,78.5,479.2,66.8],"c":"force3","w":2},{"t":"circle","p":[487,83,5],"c":"force2"},{"t":"line","p":[500,75,500,62],"c":"force3","w":2},{"t":"circle","p":[500,80,5],"c":"force2"},{"t":"line","p":[515.2,78.5,520.8,66.8],"c":"force3","w":2},{"t":"circle","p":[513,83,5],"c":"force2"},{"t":"line","p":[527.4,88.2,537.5,80.1],"c":"force3","w":2},{"t":"circle","p":[523.5,91.3,5],"c":"force2"},{"t":"line","p":[534.1,102.2,546.8,99.3],"c":"force3","w":2},{"t":"circle","p":[529.2,103.3,5],"c":"force2"},{"t":"text","p":[500,190],"s":"vesicle","c":"ax","size":13},{"t":"text","p":[500,207],"s":"water inside and outside","c":"muted","size":11}]}
---
Cross-sections of the three main aggregates. The micelle has an interior of chains only; the bilayer exposes heads on both faces; the vesicle is a closed bilayer that encloses a volume of water. Only the vesicle separates two aqueous solutions, and this is why it is the model of cell membranes.
:::

## Why a vesicle resembles a cell {#somiglia}

A vesicle has four of the characteristics that are attributed to cells.

**A boundary.** It separates an inside from an outside.

**A different internal composition.** What was in solution at the moment of closing stays inside, and the rest outside.

**Growth.** When amphiphilic molecules are added to the medium, the vesicle incorporates them and its surface increases.

**Division.** A vesicle that has grown beyond a certain size divides, spontaneously or under mechanical stress.

What it lacks is the subject of the module with the dialogue, and the short answer is metabolism and information.

## What is observed in the pools {#pozze}

Anselm Weiss has been sampling the pools of the hot-spring field for nine years, and the table gives what they contain.

| Pool | Temperature (°C) | pH | Fatty acids (mmol/L) | Vesicles observed |
|---|---|---|---|---|
| main spring | 91 | 9.4 | 0.02 | no |
| first terrace | 74 | 9.1 | 0.31 | few |
| second terrace | 58 | 8.6 | 1.8 | many |
| side pools | 41 | 8.2 | 4.6 | very many |
| dried pools | variable | 7.9 | 22 | films and vesicles |

The concentration grows as one moves away from the spring, because the water evaporates and the molecules become concentrated, and the vesicles appear when the concentration exceeds a threshold.

The threshold is called the critical micelle concentration, and the module on the experiment measures it.

## How the hydrophobic effect is measured {#misura}

The statement that aggregation is driven by entropy is verified with thermodynamic measurements, and it is worth seeing how.

The transfer of a hydrocarbon from water to a phase of pure hydrocarbon has a negative change in free energy, that is, it is spontaneous. Breaking it down into its two terms one obtains a remarkable result.

| Solute | $\Delta G$ (kJ/mol) | $\Delta H$ (kJ/mol) | $-T\Delta S$ (kJ/mol) |
|---|---|---|---|
| methane | −11.6 | +2.5 | −14.1 |
| ethane | −16.3 | +2.2 | −18.5 |
| propane | −20.4 | +2.0 | −22.4 |
| butane | −24.6 | +1.5 | −26.1 |
| benzene | −19.4 | −2.1 | −17.3 |

The enthalpy is small, and for four compounds out of five it is positive, so the transfer releases little heat or even absorbs it.

Almost all the gain comes from the entropy term, which is negative and large.

The result shows that the aggregation of the tails is not due to an attraction between them, because an attraction would release a great deal of heat and give a strongly negative enthalpy.

The column of the differences between successive rows gives another useful number: on adding a methylene group, the free energy falls by about 4 kilojoules per mole in this experiment, which become 3.1 in the conditions of the aggregates, where the tail stays partly exposed.

## Why the effect changes with temperature {#temperatura}

The dependence on temperature is the second argument in favour of the entropic origin.

An attraction between molecules gets weaker on heating, because thermal agitation overcomes it.

The hydrophobic effect, instead, grows stronger between zero and about seventy degrees, because the entropy term goes on paying while the enthalpy, almost nil at room temperature, becomes favourable in its turn.

Beyond seventy degrees the gain shrinks, because the structure of the water is by now disordered, the cage around the tail costs less entropy, and thermal agitation favours free molecules.

The consequence on {{pianeta}}, where the mean temperature is {{Tc|1}} degrees and the springs come out at ninety, is that the pools pass through the maximum of the effect as they cool.

Anselm Weiss’s measurements confirm the prediction: the critical concentration of the fatty acids of the pools has a minimum at around sixty-five degrees, with a value twenty per cent lower than the one at forty.

## The sizes of the aggregates {#dimensioni}

The aggregates have sizes fixed by the geometry of the molecules, and it is worth fixing the numbers.

**A micelle** has a radius equal to the length of the extended tail, because the tails have to reach the centre. For a chain of $n$ carbons the length is about $0.15 + 0.127n$ nanometres, so a micelle of decanoic acid has a radius of 1.42 nanometres.

The number of molecules in a micelle, called the aggregation number, is obtained by dividing the volume of the sphere by that of a tail. For decanoic acid, with a tail volume of 0.27 cubic nanometres, one obtains

$$N = \frac{\frac{4}{3}\pi (1.42)^3}{0.27} = \frac{12.0}{0.27} = 44 \ \text{molecules} .$$

**A bilayer** has a thickness equal to twice the length of the tail, minus an overlap: for chains of sixteen carbons, about 4 nanometres.

**A vesicle** can have any radius above a minimum, fixed by the curvature that the bilayer tolerates. The minimum observed is about 15 nanometres in radius.

| Aggregate | Typical size | Molecules |
|---|---|---|
| micelle of decanoic acid | radius 1.4 nm | 44 |
| micelle of oleic acid | radius 2.2 nm | 92 |
| small vesicle | radius 15-25 nm | 7×10³ - 2×10⁴ |
| medium vesicle | radius 50-100 nm | 10⁵ - 4×10⁵ |
| large vesicle | radius 1-10 μm | 10⁷ - 10⁹ |

The last row explains why large vesicles are seen under the optical microscope and small ones are not, and why the module on the instrument is necessary.

## Why a vesicle has a minimum radius {#minimo}

The lower limit deserves an explanation, because it is a case of geometry constraining chemistry.

In a curved bilayer, the molecules of the outer layer are more widely spaced at the heads and more compressed at the tails than those of the inner layer.

The smaller the radius, the greater the difference, and beyond a certain point the inner layer cannot pack.

The minimum radius is estimated by setting the area per molecule of the two layers equal with spherical geometry, and for a bilayer 4 nanometres thick the result is around 15 nanometres.

Vesicles of smaller radius exist and are unstable: they fuse with one another within minutes, because fusion reduces the curvature.

The phenomenon has a practical consequence in the colony’s reactors, where suspensions of small vesicles increase in mean size with time even without the addition of material.

## Questions {#esercizi}

::: esercizio The two parts [base]
What makes a molecule amphiphilic?
>>> soluzione
The presence of a polar or charged head, which water attracts, and of a hydrocarbon tail without charges, which water treats in the opposite way.
:::

::: esercizio The hydrophobic effect [avanzato]
Why is the aggregation of the tails driven by the entropy of water?
>>> soluzione
Because around a tail water forms an ordered cage to keep its own hydrogen bonds, with less entropy. Bringing the tails together reduces the exposed surface and frees those molecules, increasing the overall entropy.
:::

::: esercizio The packing parameter [avanzato]
Why does a phospholipid form bilayers and a fatty acid micelles?
>>> soluzione
Because the parameter $P = v/(a_0\ell)$ is about 1 for a phospholipid, which has two tails and a head of the same width, so the molecule is cylindrical; it is less than 1/2 for a single-tailed fatty acid, which is conical and packs into spheres.
:::

::: esercizio Why they close [medio]
Why does a flat bilayer close into a vesicle?
>>> soluzione
Because a flat sheet exposes its edges, where the tails would touch the water. Closing eliminates the edges, so it reduces the exposed hydrophobic surface.
:::
