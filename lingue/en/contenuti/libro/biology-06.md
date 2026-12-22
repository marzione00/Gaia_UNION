---
unit: biology-06
titolo: Chirality and homochirality
sottotitolo: Right-handed and left-handed molecules, excesses in meteorites and amplification
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §1.3, 8.6; J. R. Morris et al., Biology: How Life Works, 2nd ed., §2.5, 4.1
---

## Before you start {#apertura}

In 1848 Louis Pasteur, who was twenty-five years old, was studying under the microscope the crystals of a salt of tartaric acid, a substance that settles in wine barrels. One form of that salt, obtained from the barrels, rotated the plane of polarised light; another form, with the same chemical composition, called racemic acid, did not rotate it. Pasteur noticed that the crystals of the inactive form were of two types, with small faces inclined in opposite directions, like a right hand and a left hand. With tweezers he separated them one by one into two little heaps, dissolved each heap in water and discovered that the two solutions rotated the light by equal and opposite angles. Mixed in equal parts, they became inactive again.

Pasteur had discovered that a molecule can exist in two forms that are mirror images of each other, and that a mixture in equal parts of the two forms behaves differently from either. He was also convinced that this asymmetry was a signature of life: the substances produced by organisms were often of a single form, those synthesised in the laboratory were almost always mixtures.

More than a century and a half later, his intuition has become one of the central questions of astrobiology. All the proteins of life on Earth are built with amino acids of a single form, and all the nucleic acids with sugars of a single form. How did this preference arise, in a prebiotic world in which chemistry produced the two forms in equal amounts? And would a similar preference, found in a sample from another planet, be a trace of life?

::: obiettivi
- recognise chiral molecules and their stereogenic centres, and use the notations L, D, R and S;
- describe the properties of enantiomers and how a polarimeter works, and calculate the specific rotation;
- calculate the enantiomeric excess of a mixture and interpret its meaning;
- explain why life requires molecules of a single form and what cross-inhibition is;
- compare the hypotheses on the origin of the first asymmetry and the data on the enantiomeric excesses in meteorites;
- use a model of amplification to discuss how a small excess can become an almost total preference.
:::

The chapter uses the tetrahedral geometry of carbon from the chapter [Molecular geometry and VSEPR](unit:chemistry-08) and the amino acids and sugars introduced in the chapter [Elements and molecules of life in space](unit:biology-04). The amino acids of meteorites are described in the chapter [Meteorites, comets and asteroid samples](unit:biology-05); the exponential functions of the amplification model are treated in the mathematics chapter [Exponentials and logarithms](unit:math-c06).

## Hands, mirrors and molecules {#chiralita}

A right hand and a left hand are mirror images of each other and remain impossible to superimpose: a right glove does not fit a left hand, however it is turned. An object with this property is called **chiral**, from the Greek word for hand. A sphere, a cube or a teacup are instead **achiral**: they coincide with their own mirror image.

Many organic molecules are chiral. The most common case is that of a carbon atom bonded to four groups that are all different. The four bonds of carbon point towards the vertices of a tetrahedron, and the four groups can be arranged in two ways that are mirror images of each other. An atom of this type is called a **stereogenic centre**, and the two forms of the molecule are called **enantiomers** (figure 1).

::: figura enantiomeri
{"w":640,"h":265,"items":[{"t":"line","p":[170,130,170,60],"c":"ax","w":2.4},{"t":"circle","p":[170,60,20],"c":"body"},{"t":"poly","pts":[[190,60],[189.5,64.5],[188,68.7],[185.6,72.5],[182.5,75.6],[178.7,78],[174.5,79.5],[170,80],[165.5,79.5],[161.3,78],[157.5,75.6],[154.4,72.5],[152,68.7],[150.5,64.5],[150,60],[150.5,55.5],[152,51.3],[154.4,47.5],[157.5,44.4],[161.3,42],[165.5,40.5],[170,40],[174.5,40.5],[178.7,42],[182.5,44.4],[185.6,47.5],[188,51.3],[189.5,55.5]],"c":"force3","w":2,"close":true},{"t":"text","p":[170,64],"s":"COOH","c":"force3","size":11},{"t":"line","p":[170,130,232,160],"c":"ax","w":2.4},{"t":"circle","p":[232,160,20],"c":"body"},{"t":"poly","pts":[[252,160],[251.5,164.5],[250,168.7],[247.6,172.5],[244.5,175.6],[240.7,178],[236.5,179.5],[232,180],[227.5,179.5],[223.3,178],[219.5,175.6],[216.4,172.5],[214,168.7],[212.5,164.5],[212,160],[212.5,155.5],[214,151.3],[216.4,147.5],[219.5,144.4],[223.3,142],[227.5,140.5],[232,140],[236.5,140.5],[240.7,142],[244.5,144.4],[247.6,147.5],[250,151.3],[251.5,155.5]],"c":"force2","w":2,"close":true},{"t":"text","p":[232,164],"s":"NH₂","c":"force2","size":11},{"t":"poly","pts":[[170,130],[111,172],[119,184]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"circle","p":[115,178,20],"c":"body"},{"t":"poly","pts":[[135,178],[134.5,182.5],[133,186.7],[130.6,190.5],[127.5,193.6],[123.7,196],[119.5,197.5],[115,198],[110.5,197.5],[106.3,196],[102.5,193.6],[99.4,190.5],[97,186.7],[95.5,182.5],[95,178],[95.5,173.5],[97,169.3],[99.4,165.5],[102.5,162.4],[106.3,160],[110.5,158.5],[115,158],[119.5,158.5],[123.7,160],[127.5,162.4],[130.6,165.5],[133,169.3],[134.5,173.5]],"c":"force4","w":2,"close":true},{"t":"text","p":[115,182],"s":"CH₃","c":"force4","size":11},{"t":"line","p":[170,130,144,112],"c":"ax","w":1.4,"dash":true},{"t":"circle","p":[144,112,12],"c":"body"},{"t":"poly","pts":[[156,112],[155.7,114.7],[154.8,117.2],[153.4,119.5],[151.5,121.4],[149.2,122.8],[146.7,123.7],[144,124],[141.3,123.7],[138.8,122.8],[136.5,121.4],[134.6,119.5],[133.2,117.2],[132.3,114.7],[132,112],[132.3,109.3],[133.2,106.8],[134.6,104.5],[136.5,102.6],[138.8,101.2],[141.3,100.3],[144,100],[146.7,100.3],[149.2,101.2],[151.5,102.6],[153.4,104.5],[154.8,106.8],[155.7,109.3]],"c":"muted","w":2,"close":true},{"t":"text","p":[144,116],"s":"H","c":"muted","size":11},{"t":"circle","p":[170,130,14],"c":"body"},{"t":"poly","pts":[[184,130],[183.5,133.6],[182.1,137],[179.9,139.9],[177,142.1],[173.6,143.5],[170,144],[166.4,143.5],[163,142.1],[160.1,139.9],[157.9,137],[156.5,133.6],[156,130],[156.5,126.4],[157.9,123],[160.1,120.1],[163,117.9],[166.4,116.5],[170,116],[173.6,116.5],[177,117.9],[179.9,120.1],[182.1,123],[183.5,126.4]],"c":"ax","w":1.6,"close":true},{"t":"text","p":[170,135],"s":"C","c":"ax","size":13},{"t":"line","p":[470,130,470,60],"c":"ax","w":2.4},{"t":"circle","p":[470,60,20],"c":"body"},{"t":"poly","pts":[[490,60],[489.5,64.5],[488,68.7],[485.6,72.5],[482.5,75.6],[478.7,78],[474.5,79.5],[470,80],[465.5,79.5],[461.3,78],[457.5,75.6],[454.4,72.5],[452,68.7],[450.5,64.5],[450,60],[450.5,55.5],[452,51.3],[454.4,47.5],[457.5,44.4],[461.3,42],[465.5,40.5],[470,40],[474.5,40.5],[478.7,42],[482.5,44.4],[485.6,47.5],[488,51.3],[489.5,55.5]],"c":"force3","w":2,"close":true},{"t":"text","p":[470,64],"s":"COOH","c":"force3","size":11},{"t":"line","p":[470,130,408,160],"c":"ax","w":2.4},{"t":"circle","p":[408,160,20],"c":"body"},{"t":"poly","pts":[[428,160],[427.5,164.5],[426,168.7],[423.6,172.5],[420.5,175.6],[416.7,178],[412.5,179.5],[408,180],[403.5,179.5],[399.3,178],[395.5,175.6],[392.4,172.5],[390,168.7],[388.5,164.5],[388,160],[388.5,155.5],[390,151.3],[392.4,147.5],[395.5,144.4],[399.3,142],[403.5,140.5],[408,140],[412.5,140.5],[416.7,142],[420.5,144.4],[423.6,147.5],[426,151.3],[427.5,155.5]],"c":"force2","w":2,"close":true},{"t":"text","p":[408,164],"s":"NH₂","c":"force2","size":11},{"t":"poly","pts":[[470,130],[521,172],[529,184]],"c":"ax","w":1.4,"close":true,"fill":true},{"t":"circle","p":[525,178,20],"c":"body"},{"t":"poly","pts":[[545,178],[544.5,182.5],[543,186.7],[540.6,190.5],[537.5,193.6],[533.7,196],[529.5,197.5],[525,198],[520.5,197.5],[516.3,196],[512.5,193.6],[509.4,190.5],[507,186.7],[505.5,182.5],[505,178],[505.5,173.5],[507,169.3],[509.4,165.5],[512.5,162.4],[516.3,160],[520.5,158.5],[525,158],[529.5,158.5],[533.7,160],[537.5,162.4],[540.6,165.5],[543,169.3],[544.5,173.5]],"c":"force4","w":2,"close":true},{"t":"text","p":[525,182],"s":"CH₃","c":"force4","size":11},{"t":"line","p":[470,130,496,112],"c":"ax","w":1.4,"dash":true},{"t":"circle","p":[496,112,12],"c":"body"},{"t":"poly","pts":[[508,112],[507.7,114.7],[506.8,117.2],[505.4,119.5],[503.5,121.4],[501.2,122.8],[498.7,123.7],[496,124],[493.3,123.7],[490.8,122.8],[488.5,121.4],[486.6,119.5],[485.2,117.2],[484.3,114.7],[484,112],[484.3,109.3],[485.2,106.8],[486.6,104.5],[488.5,102.6],[490.8,101.2],[493.3,100.3],[496,100],[498.7,100.3],[501.2,101.2],[503.5,102.6],[505.4,104.5],[506.8,106.8],[507.7,109.3]],"c":"muted","w":2,"close":true},{"t":"text","p":[496,116],"s":"H","c":"muted","size":11},{"t":"circle","p":[470,130,14],"c":"body"},{"t":"poly","pts":[[484,130],[483.5,133.6],[482.1,137],[479.9,139.9],[477,142.1],[473.6,143.5],[470,144],[466.4,143.5],[463,142.1],[460.1,139.9],[457.9,137],[456.5,133.6],[456,130],[456.5,126.4],[457.9,123],[460.1,120.1],[463,117.9],[466.4,116.5],[470,116],[473.6,116.5],[477,117.9],[479.9,120.1],[482.1,123],[483.5,126.4]],"c":"ax","w":1.6,"close":true},{"t":"text","p":[470,135],"s":"C","c":"ax","size":13},{"t":"line","p":[320,30,320,230],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[320,250],"s":"mirror","c":"muted","size":11},{"t":"text","p":[170,250],"s":"L-alanine","c":"force2","size":13},{"t":"text","p":[470,250],"s":"D-alanine","c":"force2","size":13}]}
---
The two forms of alanine, mirror images of each other with respect to the dashed plane. The central carbon carries four different groups: amino, carboxyl, methyl and a hydrogen. The dashed bond of the hydrogen points behind the plane of the drawing, that of the methyl group towards the viewer. No rotation turns one form into the other.
:::

The amino acid alanine has a carbon bonded to an amino group, $\mathrm{{-}NH_2}$, to a carboxyl group, $\mathrm{{-}COOH}$, to a methyl group, $\mathrm{{-}CH_3}$, and to a hydrogen atom: four different groups, and therefore two enantiomers. Glycine, the simplest amino acid, has a second hydrogen atom in place of the methyl group, and the two equal hydrogens make the molecule achiral. Of the twenty amino acids of proteins, nineteen are chiral, and two of them, isoleucine and threonine, have two stereogenic centres. Sugars have several: the ribose of RNA, in its ring form, has four.

### Names for the two forms {#nomi}

Two systems are used to distinguish the two enantiomers. The older one, introduced by Emil Fischer at the end of the nineteenth century, compares the molecule with glyceraldehyde, the simplest sugar, and calls **D** and **L** the forms that correspond to it, from the Latin words *dexter* and *laevus*. It is still the system used for amino acids and sugars: the proteins of life on Earth are built with **L-amino acids**, and the nucleic acids with **D-sugars**, D-ribose in RNA and D-deoxyribose in DNA.

The more general system, proposed by Cahn, Ingold and Prelog, orders the four groups by a priority rule based on atomic numbers, looks at the molecule with the lowest-priority group turned away from the observer and calls **R** the form in which the other three groups follow one another clockwise and **S** the anticlockwise one. The two notations answer different questions and the correspondence between them is irregular: almost all L-amino acids are S, whereas L-cysteine, for a matter of priority due to the sulfur atom, is R.

## Properties of enantiomers {#proprieta}

Two enantiomers have the same formula, the same bonds, the same distances and the same angles between the atoms. They therefore have the same melting and boiling temperatures, the same solubility in water, the same bond energy, the same infrared spectrum. They can be told apart only when they interact with something that is itself chiral.

Hands are a good example: a right hand and a left hand are equal for every measurement made with a ruler, and differ only when they have to go into a glove or shake another hand. Biological molecules are chiral gloves: enzymes, receptors and channels are made of L-amino acids and recognise a single enantiomer of many molecules. Carvone is an everyday example. One of its forms, R-carvone, smells of spearmint; the mirror form, S-carvone, smells of caraway seeds. The receptors of the nose distinguish two molecules that no achiral laboratory measurement would separate.

The same thing happens with medicines. Often only one of the two enantiomers has the desired effect, and the other is inactive or has different effects. This is why many modern medicines are produced and sold in a single form, and the chemical industry has developed chiral catalysts able to produce one enantiomer selectively, a result rewarded with the Nobel Prize in Chemistry in 2001 and in 2021.

## Optical activity {#attivita}

The only simple physical property that distinguishes two enantiomers is their effect on polarised light. Ordinary light vibrates in all directions perpendicular to the ray; a polarising filter lets through only the component that vibrates in one plane. When this light passes through a solution of a chiral substance, the plane of vibration rotates by an angle $\alpha$. The enantiomers rotate the plane by equal and opposite angles: to the right, clockwise for someone looking towards the source, the **dextrorotatory** form, denoted by $(+)$; to the left the **levorotatory** form, denoted by $(-)$. The phenomenon, discovered by Jean-Baptiste Biot in 1815, is called **optical activity**.

The instrument that measures the rotation is the **polarimeter** (figure 2). The light of a lamp passes through a polariser, then through a tube full of solution, then through a second filter, the analyser, which is turned until the maximum or the minimum of the transmitted light is obtained. The angle by which it has to be turned with respect to the position without a sample is the rotation $\alpha$.

::: figura polarimetro
{"w":640,"h":210,"items":[{"t":"circle","p":[50,120,22],"c":"accent"},{"t":"text","p":[50,162],"s":"lamp","c":"accent","size":11},{"t":"arrow","p":[75,120,600,120],"c":"ax","w":1.2,"head":8},{"t":"rect","p":[134,72,12,96],"c":"body","r":3},{"t":"poly","pts":[[134,72],[146,72],[146,168],[134,168]],"close":true,"c":"force2","w":1.6},{"t":"line","p":[140,90,140,150],"c":"force2","w":2.4},{"t":"text","p":[140,186],"s":"polariser","c":"force2","size":11},{"t":"rect","p":[220,94,200,52],"c":"body","r":6},{"t":"poly","pts":[[220,94],[420,94],[420,146],[220,146]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[320,124],"s":"chiral solution","c":"force3","size":12},{"t":"text","p":[320,186],"s":"length l, concentration c","c":"muted","size":11},{"t":"rect","p":[494,72,12,96],"c":"body","r":3},{"t":"poly","pts":[[494,72],[506,72],[506,168],[494,168]],"close":true,"c":"force2","w":1.6},{"t":"line","p":[487.3,92.8,512.7,147.2],"c":"force2","w":2.4},{"t":"text","p":[500,186],"s":"analyser","c":"force2","size":11},{"t":"line","p":[500,64,500,44],"c":"muted","w":1},{"t":"line","p":[500,120,516.9,83.7],"c":"force","w":1.6,"dash":true},{"t":"text","p":[530,60],"s":"α","c":"force","size":14},{"t":"text","p":[600,106],"s":"eye","c":"ax","size":11,"a":"end"}]}
---
Diagram of a polarimeter. The polariser selects a plane of vibration; the chiral solution rotates it by an angle $\alpha$; the analyser, turned by the same angle, lets the light through again.
:::

The rotation is proportional to the concentration $c$ of the substance and to the length $l$ of the path in the solution. The coefficient of proportionality is the **specific rotation**:

::: legge Specific rotation
$$[\alpha]=\frac{\alpha}{l\,c}$$
with $\alpha$ in degrees, $l$ in decimetres and $c$ in grams per millilitre. The value depends on the wavelength and on the temperature, and usually refers to the yellow line of sodium at $20\,^\circ\mathrm C$.
:::

Sucrose, table sugar, has $[\alpha]=+66.5^\circ$. A solution with thirty grams of sugar in a hundred millilitres, $c=0.30\un{g/mL}$, in a tube one decimetre long, therefore rotates the plane of the light by about $20^\circ$. The sign of the rotation is independent of the letters D and L: D-glucose is dextrorotatory, D-fructose is levorotatory, even though both belong to the D series.

A mixture in equal parts of the two enantiomers, called a **racemate** or racemic mixture, does not rotate the light, because the contributions of the two forms cancel. It is the mixture usually obtained when a chiral molecule forms from achiral reactants without any chiral catalyst: the two forms have the same energy and form with the same probability.

## The enantiomeric excess {#eccesso}

To measure how far a mixture departs from the racemate the **enantiomeric excess** is used.

::: definizione Enantiomeric excess
$$ee=\frac{L-D}{L+D}$$
where $L$ and $D$ are the amounts of the two enantiomers. It is $0$ for a racemate, $1$, that is, $100\%$, for a pure substance of L form, $-1$ for a pure substance of D form. Often the absolute value is given and it is specified which form prevails.
:::

A mixture with $75\%$ L form and $25\%$ D form has $ee=(75-25)/100=50\%$. We can think of it as half racemate and half pure L form: the molecules in excess are those that have no mirror partner. The inverse relation is just as simple: the fraction of L form is $(1+ee)/2$, so an excess of $30\%$ corresponds to $65\%$ of L form (figure 3).

::: figura eccesso
{"w":640,"h":290,"items":[{"t":"axes","o":[90,250],"x":[520,"fraction of L form (%)"],"y":[230,"ee (%)"],"sx":3.6,"sy":1.1,"xt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]],"yt":[[0,"−100"],[50,"−50"],[100,"0"],[150,"50"],[200,"100"]]},{"t":"plot","o":[90,250],"sx":3.6,"sy":1.1,"pts":[[0,0],[100,200]],"c":"force2","w":2.4},{"t":"line","p":[90,140,450,140],"c":"muted","w":0.8,"dash":true},{"t":"circle","p":[270,140,5],"c":"muted"},{"t":"text","p":[278,156],"s":"racemate","c":"muted","size":11,"a":"start"},{"t":"circle","p":[360,85,5],"c":"force"},{"t":"text","p":[350,79],"s":"75 % L: ee = 50 %","c":"force","size":11,"a":"end"},{"t":"circle","p":[450,30,5],"c":"force"},{"t":"text","p":[440,34],"s":"pure L","c":"force","size":11,"a":"end"},{"t":"circle","p":[90,250,5],"c":"force"},{"t":"text","p":[100,254],"s":"pure D","c":"force","size":11,"a":"start"}]}
---
Enantiomeric excess as a function of the fraction of L form in the mixture. The racemate, with $50\%$ of each form, has zero excess; the pure substance has an excess of $100\%$.
:::

Since the optical rotation is proportional to the excess, the ratio between the specific rotation of a mixture and that of the pure enantiomer gives the enantiomeric excess, a quantity that chemists also call optical purity. A mixture of sucrose with specific rotation $+13.3^\circ$ would have an excess of $20\%$. For small excesses, like those of meteorites, polarimetry is not sensitive enough, and the enantiomers are separated by chromatography on chiral stationary phases and measured with the mass spectrometer.

## The homochirality of life {#omochiralita}

The proteins of all organisms on Earth are made of L-amino acids, and the nucleic acids of D-sugars. This choice of a single form is called **homochirality**. D-amino acids exist in nature, in the walls of some bacteria, in some antibiotics and in certain poisons, while they are produced by special enzymes and never enter the proteins made by ribosomes.

Why does life need a single form? The reasons are structural. A chain of L-amino acids winds into the right-handed alpha helix, one of the constituent elements of proteins; a D-amino acid inserted in the chain introduces a defect that destabilises it, like an upside-down step in a spiral staircase. The double helix of DNA forms because the sugars of both strands have the same form: an L nucleotide inserted in a D strand does not pair correctly with the complementary strand.

The problem is even more serious for the copying of information. In 1984 Gerald Joyce and co-workers studied the copying of a strand of RNA made of D-nucleotides, starting from a mixture of activated nucleotides. In the presence of D-nucleotides alone the copying proceeded; when L-nucleotides were added in equal amount, it stopped almost at once, because an L-nucleotide incorporated at the end of the growing chain prevented the addition of other nucleotides. This phenomenon, the **cross-inhibition of enantiomers**, means that a replication system based on nucleic acids can hardly arise in a racemic mixture (figure 4). Homochirality therefore seems a necessary condition for an RNA world, the subject of the chapter [The RNA world](unit:biology-10).

::: figura inibizione
{"w":620,"h":230,"items":[{"t":"rect","p":[40,156,40,28],"c":"body","r":5},{"t":"poly","pts":[[40,156],[80,156],[80,184],[40,184]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[60,175],"s":"D","c":"force2","size":12},{"t":"rect","p":[96,156,40,28],"c":"body","r":5},{"t":"poly","pts":[[96,156],[136,156],[136,184],[96,184]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[116,175],"s":"D","c":"force2","size":12},{"t":"rect","p":[152,156,40,28],"c":"body","r":5},{"t":"poly","pts":[[152,156],[192,156],[192,184],[152,184]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[172,175],"s":"D","c":"force2","size":12},{"t":"rect","p":[208,156,40,28],"c":"body","r":5},{"t":"poly","pts":[[208,156],[248,156],[248,184],[208,184]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[228,175],"s":"D","c":"force2","size":12},{"t":"rect","p":[264,156,40,28],"c":"body","r":5},{"t":"poly","pts":[[264,156],[304,156],[304,184],[264,184]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[284,175],"s":"D","c":"force2","size":12},{"t":"rect","p":[320,156,40,28],"c":"body","r":5},{"t":"poly","pts":[[320,156],[360,156],[360,184],[320,184]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[340,175],"s":"D","c":"force2","size":12},{"t":"rect","p":[376,156,40,28],"c":"body","r":5},{"t":"poly","pts":[[376,156],[416,156],[416,184],[376,184]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[396,175],"s":"D","c":"force2","size":12},{"t":"rect","p":[432,156,40,28],"c":"body","r":5},{"t":"poly","pts":[[432,156],[472,156],[472,184],[432,184]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[452,175],"s":"D","c":"force2","size":12},{"t":"rect","p":[488,156,40,28],"c":"body","r":5},{"t":"poly","pts":[[488,156],[528,156],[528,184],[488,184]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[508,175],"s":"D","c":"force2","size":12},{"t":"rect","p":[40,96,40,28],"c":"body","r":5},{"t":"poly","pts":[[40,96],[80,96],[80,124],[40,124]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[60,115],"s":"D","c":"force3","size":12},{"t":"line","p":[60,124,60,156],"c":"muted","w":1,"dash":true},{"t":"rect","p":[96,96,40,28],"c":"body","r":5},{"t":"poly","pts":[[96,96],[136,96],[136,124],[96,124]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[116,115],"s":"D","c":"force3","size":12},{"t":"line","p":[80,110,96,110],"c":"ax","w":2},{"t":"line","p":[116,124,116,156],"c":"muted","w":1,"dash":true},{"t":"rect","p":[152,96,40,28],"c":"body","r":5},{"t":"poly","pts":[[152,96],[192,96],[192,124],[152,124]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[172,115],"s":"D","c":"force3","size":12},{"t":"line","p":[136,110,152,110],"c":"ax","w":2},{"t":"line","p":[172,124,172,156],"c":"muted","w":1,"dash":true},{"t":"rect","p":[208,96,40,28],"c":"body","r":5},{"t":"poly","pts":[[208,96],[248,96],[248,124],[208,124]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[228,115],"s":"D","c":"force3","size":12},{"t":"line","p":[192,110,208,110],"c":"ax","w":2},{"t":"line","p":[228,124,228,156],"c":"muted","w":1,"dash":true},{"t":"rect","p":[264,96,40,28],"c":"body","r":5},{"t":"poly","pts":[[264,96],[304,96],[304,124],[264,124]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[284,115],"s":"D","c":"force3","size":12},{"t":"line","p":[248,110,264,110],"c":"ax","w":2},{"t":"line","p":[284,124,284,156],"c":"muted","w":1,"dash":true},{"t":"rect","p":[320,96,40,28],"c":"body","r":5},{"t":"poly","pts":[[320,96],[360,96],[360,124],[320,124]],"close":true,"c":"force","w":1.6},{"t":"text","p":[340,115],"s":"L","c":"force","size":12},{"t":"line","p":[304,110,320,110],"c":"ax","w":2},{"t":"rect","p":[376,60,40,28],"c":"body","r":5},{"t":"poly","pts":[[376,60],[416,60],[416,88],[376,88]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[396,79],"s":"D","c":"force3","size":12},{"t":"line","p":[378,56,414,100],"c":"force","w":2.4},{"t":"line","p":[414,56,378,100],"c":"force","w":2.4},{"t":"text","p":[172,74],"s":"new chain","c":"force3","size":11},{"t":"text","p":[284,210],"s":"template of D-nucleotides","c":"force2","size":11},{"t":"text","p":[316,86],"s":"L incorporated","c":"force","size":11,"a":"end"},{"t":"text","p":[426,46],"s":"no addition","c":"force","size":11,"a":"start"}]}
---
Cross-inhibition in the copying of an RNA strand. On the template of D-nucleotides the new chain grows by adding D-nucleotides; when an L-nucleotide is added, its geometry prevents the addition of the next nucleotide and the copying stops.
:::

### A mirror life {#specchio}

The choice between L and D seems arbitrary. A cell made entirely of D-amino acids and L-sugars would be the mirror image of a cell on Earth, and by the symmetry of the laws of chemistry it would work in exactly the same way. In 1992 the group of Stephen Kent chemically synthesised the protease of the HIV virus made entirely of D-amino acids: the mirror enzyme was active and cut only mirror proteins. Since then mirror enzymes able to copy mirror DNA have been built.

The possible existence of a mirror life has two consequences for astrobiology. The first is that, if life arose independently on another planet, it could have chosen the forms opposite to ours with the same probability. The second is that homochirality, in an extraterrestrial sample, would be a powerful biosignature, whichever of the two forms prevails, because chemistry without life tends to produce mixtures that are racemic or have small excesses.

::: nota A warning about mirror bacteria
In December 2024 a group of thirty-eight scientists, including synthetic biologists, immunologists and ecologists, published an appeal against building mirror bacteria. Organisms of this type could escape the immune defences of animals and plants, which recognise the molecules of microbes through their shape, and the natural predators of bacteria. The technology to build them does not yet exist; the authors asked for the risks to be discussed before it becomes possible.
:::

## Where the first asymmetry comes from {#origine}

If chemistry without life produces racemates, life must have found a first asymmetry somewhere and amplified it. The hypotheses on the first asymmetry can be grouped into four families (figure 5).

::: figura origini
{"w":680,"h":275,"items":[{"t":"rect","p":[20,18,190,44],"c":"body","r":6},{"t":"poly","pts":[[20,18],[210,18],[210,62],[20,62]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[115,37],"s":"chance","c":"force2","size":12},{"t":"text","p":[115,53],"s":"statistical fluctuations","c":"muted","size":9},{"t":"arrow","p":[210,40,300,150],"c":"ax","w":1.6,"head":8},{"t":"rect","p":[20,76,190,44],"c":"body","r":6},{"t":"poly","pts":[[20,76],[210,76],[210,120],[20,120]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[115,95],"s":"circular light","c":"force2","size":12},{"t":"text","p":[115,111],"s":"star-forming clouds","c":"muted","size":9},{"t":"arrow","p":[210,98,300,150],"c":"ax","w":1.6,"head":8},{"t":"rect","p":[20,134,190,44],"c":"body","r":6},{"t":"poly","pts":[[20,134],[210,134],[210,178],[20,178]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[115,153],"s":"minerals","c":"force2","size":12},{"t":"text","p":[115,169],"s":"quartz, calcite, magnetite","c":"muted","size":9},{"t":"arrow","p":[210,156,300,150],"c":"ax","w":1.6,"head":8},{"t":"rect","p":[20,192,190,44],"c":"body","r":6},{"t":"poly","pts":[[20,192],[210,192],[210,236],[20,236]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[115,211],"s":"weak force","c":"force2","size":12},{"t":"text","p":[115,227],"s":"tiny effect","c":"muted","size":9},{"t":"arrow","p":[210,214,300,150],"c":"ax","w":1.6,"head":8},{"t":"rect","p":[300,128,150,44],"c":"body","r":6},{"t":"poly","pts":[[300,128],[450,128],[450,172],[300,172]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[375,147],"s":"small excess","c":"force3","size":12},{"t":"text","p":[375,163],"s":"from 10⁻¹⁷ to a few %","c":"muted","size":9},{"t":"arrow","p":[450,150,490,150],"c":"ax","w":2,"head":9},{"t":"rect","p":[490,128,150,44],"c":"body","r":6},{"t":"poly","pts":[[490,128],[640,128],[640,172],[490,172]],"close":true,"c":"force","w":1.6},{"t":"text","p":[565,147],"s":"amplification","c":"force","size":12},{"t":"text","p":[565,163],"s":"autocatalysis, crystals","c":"muted","size":9},{"t":"arrow","p":[565,172,565,222],"c":"ax","w":2,"head":9},{"t":"rect","p":[470,218,190,44],"c":"body","r":6},{"t":"poly","pts":[[470,218],[660,218],[660,262],[470,262]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[565,237],"s":"homochirality","c":"force4","size":12},{"t":"text","p":[565,253],"s":"preserved by copying","c":"muted","size":9}]}
---
The main hypotheses on the origin of homochirality. A source of asymmetry, random or physical, produces a small excess; a mechanism of amplification turns it into an almost total preference, which life preserves by copying itself.
:::

The first is **chance**. In a small sample the two forms are always present in slightly different amounts: if $N$ coins are tossed, the typical difference between heads and tails is of the order of $\sqrt N$. In a mixture of a million molecules the typical random difference is therefore about a thousand molecules, an excess of $0.1\%$. A sufficiently powerful mechanism of amplification can turn a fluctuation of this type into a total preference, and in this case the choice between L and D would have been a historical accident, like that between driving on the right and on the left.

The second is **circularly polarised light**. In circularly polarised light the electric field rotates while the wave advances, clockwise or anticlockwise, and it is therefore chiral. Light of this type destroys one enantiomer slightly faster than the other, and in the laboratory, irradiating racemic mixtures of amino acids or simulated interstellar ices, it produces excesses of a few per cent at most. In 1998 infrared observations of the Orion nebula measured a circular polarisation of up to $17\%$, produced by the scattering of starlight on dust grains aligned by the magnetic field. If the solar system formed in a similar region, its organic matter may have received a small excess even before the formation of the planets.

The third is the **chiral surfaces of minerals**. Some crystals have chiral faces: quartz exists in right-handed and left-handed forms, and certain faces of calcite adsorb one enantiomer of aspartic acid more than the other. In a small enough region, where a single type of crystal or of face prevails, a mineral surface could select one form. In 2023 a group at Harvard showed that magnetite, a magnetic iron oxide common in sediments, can make a precursor of nucleotides crystallise in pure form thanks to the interaction between the chirality of the molecules and the spin of the electrons of the magnetised surface.

The fourth is the **weak nuclear force**, the only fundamental interaction that distinguishes right from left. It introduces a difference in energy between two enantiomers, though an extremely small one: at room temperature the equilibrium excess would be of the order of one part in $10^{17}$. So small an effect could count only with extraordinary amplification, and many researchers consider it negligible.

## The excesses in meteorites {#meteoriti}

In 1997 John Cronin and Sandra Pizzarello measured in the amino acids of the Murchison meteorite excesses of the L form of a few per cent. They did so by carefully choosing the molecules to be analysed: the **α-methyl amino acids**, such as isovaline, which have a methyl group in place of the hydrogen on the central carbon. These molecules are not used by life on Earth, and so cannot come from contamination; moreover they do not racemise easily in water, because the hydrogen that would have to detach to invert the form is missing.

In 2009 Daniel Glavin and Jason Dworkin measured for isovaline L excesses of $18.5\%$ in Murchison and of $15.2\%$ in Orgueil, a chondrite of another class, while in the most primitive chondrites, those least altered by water, they found no excess. They concluded that the excess had grown during the long phase in which liquid water circulated in the parent bodies of the meteorites, starting from a small initial asymmetry. L excesses have also been found in amino acids of proteins, such as aspartic acid, in the Tagish Lake meteorite, with isotopic compositions that rule out contamination. Other studies have found excesses of the D form in the acids derived from sugars: the same preference as life on Earth, L for amino acids and D for sugars.

The samples of the asteroid Bennu, analysed in 2025, have complicated the picture: their chiral amino acids not bound to other molecules are racemic or nearly so, within the uncertainties of the measurements. The authors deduced from this that the preference of life on Earth might not depend on an asymmetry brought by asteroids. The data, as a whole, show that small excesses form in the solar system without life and can grow in water, while they do not yet say whether it was they that decided the choice made by life.

::: errore An excess is not a biosignature
An excess of some tens of per cent in a single non-biological amino acid, such as the isovaline of meteorites, forms without life. A convincing chiral biosignature would require an excess close to one hundred per cent in many different molecules, consistent across classes of molecules, as in the organic matter produced by organisms.
:::

## Amplifying a small excess {#amplificazione}

Whatever its origin, an initial excess of a few per cent, or of a fraction of a per cent, must become almost one hundred per cent. In 1953 the physicist Frederick Charles Frank proposed the first model of **amplification**: a chiral molecule that catalyses its own formation, **autocatalysis**, and that also inhibits the formation of the opposite enantiomer. In a system of this type the form that starts with a slight advantage grows faster, consumes the reactants and holds back the rival form, until it dominates.

For more than forty years Frank’s model remained a theoretical exercise. In 1995 the Japanese chemist Kenso Soai discovered a reaction that realises it: a chiral alcohol with a pyrimidine ring catalyses the addition of an isopropyl group to an aldehyde, forming other molecules of itself with the same chirality, while the opposite enantiomers bind to each other in inactive pairs. By repeating the reaction in successive cycles, a variant developed in the following years takes an initial excess of $0.6\%$ to more than $99.5\%$. The Soai reaction uses zinc-based reagents incompatible with water, and so it is foreign to prebiotic chemistry; it proves, however, that Frank’s amplification is chemically possible.

Other mechanisms use crystals. In 2005 Cristobal Viedma showed that on continuously grinding a suspension of crystals of sodium chlorate, which exist in right-handed and left-handed forms, the mixture becomes all of one form: the small crystals dissolve and the material is deposited again on the large crystals, and one form wins. Similar effects are obtained with amino acids that racemise in solution. For some amino acids, such as serine, the solution in equilibrium with the crystals can have an excess much higher than that of the starting mixture, because the racemate crystallises more easily than the single enantiomers.

### The model of the laboratory {#modello}

The interactive model of this unit represents amplification schematically. Suppose that, at every reaction cycle, the quantity $ee/\sqrt{1-ee^2}$, which for small excesses almost coincides with the excess itself, is multiplied by a constant **gain** $g$. After $n$ cycles the excess is

::: legge Amplification at constant gain
$$ee_n=\frac{ee_0\,g^n}{\sqrt{1+ee_0^2\,(g^{2n}-1)}}$$
As long as the excess is small it grows as $ee_0\,g^n$, that is, exponentially; when it approaches $100\%$ the growth slows down, and the excess tends to $100\%$ without exceeding it.
:::

In the laboratory you choose the initial excess $ee_0$, from $0.1$ to $10\%$, and the gain $g$, from $1$ to $5$; the graph shows the excess after each of the first ten cycles (figure 6).

::: figura amplificazione
{"w":600,"h":290,"items":[{"t":"axes","o":[80,260],"x":[500,"cycle n"],"y":[230,"ee (%)"],"sx":1,"sy":2.2,"xt":[],"yt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]]},{"t":"rect","p":[100,257.8,32,2.2],"c":"force2","r":3},{"t":"text","p":[116,251.8],"s":"1.0","c":"force2","size":10},{"t":"text","p":[116,278],"s":"0","c":"muted","size":11},{"t":"rect","p":[150,253.4,32,6.6],"c":"force2","r":3},{"t":"text","p":[166,247.4],"s":"3.0","c":"force2","size":10},{"t":"text","p":[166,278],"s":"1","c":"muted","size":11},{"t":"rect","p":[200,240.3,32,19.7],"c":"force2","r":3},{"t":"text","p":[216,234.3],"s":"9.0","c":"force2","size":10},{"t":"text","p":[216,278],"s":"2","c":"muted","size":11},{"t":"rect","p":[250,202.7,32,57.3],"c":"force2","r":3},{"t":"text","p":[266,196.7],"s":"26.1","c":"force2","size":10},{"t":"text","p":[266,278],"s":"3","c":"muted","size":11},{"t":"rect","p":[300,121.5,32,138.5],"c":"force2","r":3},{"t":"text","p":[316,115.5],"s":"62.9","c":"force2","size":10},{"t":"text","p":[316,278],"s":"4","c":"muted","size":11},{"t":"rect","p":[350,56.6,32,203.4],"c":"force2","r":3},{"t":"text","p":[366,50.6],"s":"92.5","c":"force2","size":10},{"t":"text","p":[366,278],"s":"5","c":"muted","size":11},{"t":"rect","p":[400,42,32,218],"c":"force2","r":3},{"t":"text","p":[416,36],"s":"99.1","c":"force2","size":10},{"t":"text","p":[416,278],"s":"6","c":"muted","size":11},{"t":"rect","p":[450,40.2,32,219.8],"c":"force2","r":3},{"t":"text","p":[466,34.2],"s":"99.9","c":"force2","size":10},{"t":"text","p":[466,278],"s":"7","c":"muted","size":11},{"t":"rect","p":[500,40,32,220],"c":"force2","r":3},{"t":"text","p":[516,34],"s":"100.0","c":"force2","size":10},{"t":"text","p":[516,278],"s":"8","c":"muted","size":11}]}
---
Enantiomeric excess after each cycle according to the constant-gain model, with an initial excess of $1\%$ and gain $g=3$. In the first cycles the excess triples at every step; after five cycles it exceeds $90\%$.
:::

::: esempio From 1 to 99 per cent
With $ee_0=1\%$ and $g=3$, after three cycles $ee_0g^3=0.27$ and

$$ee_3=\frac{0.27}{\sqrt{1+10^{-4}\cdot728}}\simeq0.261,$$

that is, about $26\%$. After five cycles the excess is about $92\%$, after six about $99\%$. With a lower gain, $g=2$, after five cycles we reach only about $30\%$, and eight cycles are needed to exceed $90\%$.
:::

The model is schematic and refers to no specific reaction: the constant gain is an idealisation, and in real reactions the amplification depends on the concentrations, on the temperature and on the rate at which the products racemise. It shows, however, the logic common to all mechanisms of amplification: a positive feedback, in which the form that is ahead increases its own advantage, turns small differences into large ones in a few steps.

## An experiment: a home-made polarimeter {#esperienza}

Two polarising filters and a sugar solution are enough to see optical activity.

::: metodo The sugar that rotates light
**Materials.** Two polarising filters, for example the lenses of a pair of three-dimensional cinema glasses with linearly polarised lenses, or sheets of polarising film; a torch; a measuring cylinder or a transparent tube about $20\un{cm}$ long with a transparent bottom; table sugar; water; a protractor; paper and adhesive tape.

**Procedure.** Fix one filter on the torch and hold the second in front of your eye; turn the second until the light goes out almost completely, and mark this position on the protractor. Fill the tube with water, place it in between and check that the dark position does not change. Replace the water with a solution of thirty grams of sugar in a hundred millilitres of water and turn the second filter again until it is dark. Measure the angle by which it had to be turned and repeat with a more dilute solution and with a shorter tube.

**Analysis.** Calculate the specific rotation of the sugar with $[\alpha]=\alpha/(l\,c)$, with $l$ in decimetres and $c$ in grams per millilitre, and compare it with the tabulated value, $+66.5^\circ$. Check that the angle doubles when the length of the tube or the concentration is doubled. With the white light of the torch the darkness is never perfect and colours appear, because the rotation depends on the wavelength: explain why a laboratory polarimeter uses the yellow light of sodium.

**Safety.** An experiment without particular risks. Never look at the Sun through the filters.
:::

## Common mistakes {#errori}

::: errore Confusing D and L with dextrorotatory and levorotatory
The letters D and L indicate the relation of a molecule with glyceraldehyde; the signs $(+)$ and $(-)$ indicate the direction in which it rotates light. D-fructose is levorotatory.
:::

::: errore Thinking that two enantiomers have different chemical properties
In an achiral environment two enantiomers have the same physical and chemical properties. They behave differently only with polarised light and with other chiral molecules, such as enzymes and receptors.
:::

::: errore Considering all amino acids chiral
Glycine has two hydrogen atoms on the central carbon and is achiral. The other nineteen amino acids of proteins are chiral.
:::

::: errore Reading the enantiomeric excess as the fraction of the prevailing form
An excess of $50\%$ corresponds to $75\%$ of one form and $25\%$ of the other. The fraction of the prevailing form is $(1+ee)/2$.
:::

::: errore Believing that the homochirality of life on Earth is necessary for chemical reasons
An entirely mirror biochemistry would work in the same way. What is necessary is homochirality; the choice between L and D may have been random or linked to a physical asymmetry of the environment.
:::

## Summary {#sintesi}

::: sintesi In short
- A molecule is chiral if it does not coincide with its own mirror image. The most common case is a carbon bonded to four different groups, called a stereogenic centre; the two mirror forms are called enantiomers.
- Enantiomers have the same properties in an achiral environment and are distinguished by polarised light and by other chiral molecules, such as enzymes and receptors.
- Optical activity is measured with the polarimeter; the specific rotation is $[\alpha]=\alpha/(l\,c)$. A racemate, a mixture in equal parts of the two enantiomers, does not rotate light.
- The enantiomeric excess is $ee=(L-D)/(L+D)$; the fraction of the prevailing form is $(1+ee)/2$.
- Life on Earth is homochiral: L-amino acids in proteins, D-sugars in nucleic acids. Homochirality is necessary for the structure of helices and for the copying of information, which in a racemic mixture is blocked by cross-inhibition.
- The first asymmetry could come from chance, from circularly polarised light, from the surfaces of minerals or, with a tiny effect, from the weak force.
- In meteorites L excesses of up to $18.5\%$ are found in isovaline, having grown during alteration in water; the samples of Bennu are instead almost racemic.
- Autocatalysis and inhibition of the opposite enantiomer, as in Frank’s model and in the Soai reaction, or crystallisation with racemisation, amplify small excesses up to almost $100\%$.
:::

## Glossary {#glossario}

- **Achiral**: object or molecule that coincides with its own mirror image.
- **Optical activity**: rotation of the plane of polarisation of light by a chiral substance.
- **Autocatalysis**: process in which the product of a reaction catalyses its own formation.
- **Stereogenic centre**: atom, usually a carbon, bonded to four different groups.
- **Chiral**: object or molecule that does not coincide with its own mirror image.
- **Enantiomeric excess**: difference between the amounts of the two enantiomers divided by their sum.
- **Enantiomers**: two molecules that are mirror images of each other.
- **Cross-inhibition**: blocking of the copying of a chiral polymer caused by the insertion of a monomer of opposite form.
- **Circularly polarised light**: light in which the electric field rotates about the direction of propagation, clockwise or anticlockwise.
- **Homochirality**: use of only one of the two mirror forms for every class of molecules.
- **Polarimeter**: instrument that measures the rotation of the plane of polarised light.
- **Racemate**: mixture in equal parts of the two enantiomers, optically inactive.
- **Specific rotation**: rotation produced by a solution of unit concentration in a tube of unit length.

## Exercises {#esercizi}

::: esercizio Chiral or not [base]
Which of these molecules are chiral: glycine, $\mathrm{H_2N{-}CH_2{-}COOH}$; alanine, $\mathrm{H_2N{-}CH(CH_3){-}COOH}$; ethanol, $\mathrm{CH_3{-}CH_2{-}OH}$; 2-butanol, $\mathrm{CH_3{-}CH(OH){-}CH_2{-}CH_3}$?
>>> soluzione
Alanine and 2-butanol are chiral, since they have a carbon bonded to four different groups. Glycine and ethanol have no stereogenic centres, because none of their carbon atoms carries four different groups.
:::

::: esercizio An excess from the composition [base]
A mixture contains $80\%$ L-alanine and $20\%$ D-alanine. What is the enantiomeric excess?
>>> soluzione
$ee=(80-20)/100=0.60$, that is, $60\%$ in favour of the L form.
:::

::: esercizio The composition from an excess [base]
An amino acid has an enantiomeric excess of $30\%$ in favour of the L form. What fraction of the molecules is L?
>>> soluzione
The L fraction is $(1+ee)/2=(1+0.30)/2=0.65$, that is, $65\%$; the remaining $35\%$ is D.
:::

::: esercizio Sugar in the tube [base]
Sucrose has specific rotation $+66.5^\circ$. By how much does a solution of $30\un{g}$ of sucrose in $100\un{mL}$, in a tube $10\un{cm}$ long, rotate the plane of the light?
>>> soluzione
With $c=0.30\un{g/mL}$ and $l=1\un{dm}$: $\alpha=[\alpha]\,l\,c=66.5\cdot1\cdot0.30\simeq20^\circ$, clockwise.
:::

::: esercizio Measuring a specific rotation [base]
A $0.05\un{g/mL}$ solution of a substance, in a tube of $20\un{cm}$, rotates the light by $-4.6^\circ$. What is the specific rotation? Is the substance dextrorotatory or levorotatory?
>>> soluzione
$[\alpha]=\alpha/(l\,c)=-4.6/(2\cdot0.05)=-46^\circ$. The negative sign indicates a levorotatory substance.
:::

::: esercizio Letters and signs [base]
D-glucose has a positive specific rotation and D-fructose a negative one. What do the letter D and the sign of the rotation indicate? Why do the two sugars, both D, rotate light in opposite directions?
>>> soluzione
The letter D indicates the relation of the structure with that of D-glyceraldehyde; the sign indicates the direction in which it rotates polarised light. The two pieces of information are independent: the direction of rotation depends on the whole structure of the molecule and cannot be deduced from the configuration of a single centre.
:::

::: esercizio Optical purity [medio]
A sample of sucrose partly replaced by its enantiomer has specific rotation $+13.3^\circ$. What is its enantiomeric excess? What are the fractions of the two forms?
>>> soluzione
The excess is the ratio between the measured rotation and that of the pure form: $13.3/66.5=0.20$. The fractions are $(1+0.20)/2=60\%$ for the natural form and $40\%$ for the mirror one.
:::

::: esercizio Invert sugar [medio]
The hydrolysis of sucrose produces equal amounts of glucose and fructose. With specific rotations $+52.7^\circ$ for glucose and $-92.4^\circ$ for fructose, at equilibrium, what is the specific rotation of the mixture, referred to the total mass of the two sugars? Why is the mixture called invert sugar?
>>> soluzione
With equal masses of the two sugars the specific rotation is the average, $(52.7-92.4)/2\simeq-19.9^\circ$. The initial sucrose is dextrorotatory, the final mixture levorotatory: hydrolysis inverts the sign of the rotation.
:::

::: esercizio Excesses by chance [medio]
In a mixture of $N$ molecules formed at random, the typical difference between the number of L and D molecules is about $\sqrt N$. Estimate the typical enantiomeric excess for $N=10^4$ and for $N=10^{12}$.
>>> soluzione
The excess is about $\sqrt N/N=1/\sqrt N$. For $N=10^4$ it is $10^{-2}$, that is, $1\%$; for $N=10^{12}$ it is $10^{-6}$, one ten-thousandth of a per cent. Random fluctuations count only in very small systems, such as a droplet or a protocell.
:::

::: esercizio Four cycles of amplification [medio]
With the model of the laboratory, $ee_0=1\%$ and $g=3$, calculate the excess after four cycles.
>>> soluzione
$ee_0g^4=0.01\cdot81=0.81$ and $ee_0^2(g^8-1)=10^{-4}\cdot6560=0.656$. So $ee_4=0.81/\sqrt{1.656}\simeq0.629$, about $63\%$.
:::

::: esercizio A lower gain [medio]
Repeat the calculation with $g=2$: what is the excess after five cycles? After how many cycles does it exceed $90\%$?
>>> soluzione
After five cycles $ee_0g^5=0.32$ and $ee_5=0.32/\sqrt{1+10^{-4}\cdot1023}\simeq0.305$, about $30\%$. After seven cycles the excess is about $79\%$, after eight about $93\%$: eight cycles are needed.
:::

::: esercizio The light of Orion [medio]
A laboratory experiment with circularly polarised light produces in alanine an excess of $1.3\%$. What are the fractions of the two forms? Why is so small an excess not enough on its own to explain homochirality?
>>> soluzione
The fractions are $(1\pm0.013)/2$, that is, $50.65\%$ and $49.35\%$. Such a mixture is almost racemic: a polymer of a hundred units built at random would contain on average about forty-nine units of the minority form, and copying would be blocked by cross-inhibition. A mechanism of amplification is needed.
:::

::: esercizio How many cycles are needed [avanzato]
In the model the quantity $y=ee/\sqrt{1-ee^2}$ is multiplied by $g$ at every cycle. Starting from $ee_0=0.1\%$, how many cycles are needed to exceed $90\%$ with $g=2$ and with $g=4$?
>>> soluzione
The final value required is $y=0.9/\sqrt{1-0.81}\simeq2.065$; the initial one is $y_0\simeq0.001$. We need $g^n\ge2065$, that is, $n\ge\ln2065/\ln g$. With $g=2$: $n\ge11.01$, so twelve cycles. With $g=4$: $n\ge5.5$, so six cycles.
:::

::: esercizio The meaning of the amplified quantity [avanzato]
Prove that $ee/\sqrt{1-ee^2}=(L-D)/(2\sqrt{LD})$, and interpret the result.
>>> soluzione
With $ee=(L-D)/(L+D)$ we have

$$\begin{aligned}1-ee^2&=\frac{(L+D)^2-(L-D)^2}{(L+D)^2}\\&=\frac{4LD}{(L+D)^2}.\end{aligned}$$

So $\sqrt{1-ee^2}=2\sqrt{LD}/(L+D)$ and the ratio is $(L-D)/(2\sqrt{LD})$. The quantity multiplied at every cycle is the difference between the two forms measured against their geometric mean: for small excesses it coincides with the excess, and it becomes infinite when the minority form disappears.
:::

::: esercizio A protein from a mixture [avanzato]
A chain of a hundred amino acids forms by choosing the units at random from a mixture. What is the probability that they are all of L form if the mixture is racemic, if it has an excess of $50\%$ and if it has an excess of $99\%$?
>>> soluzione
The probability that a unit is L is $(1+ee)/2$. For a racemic mixture: $0.5^{100}\simeq7.9\times10^{-31}$. With an excess of $50\%$: $0.75^{100}\simeq3.2\times10^{-13}$. With an excess of $99\%$: $0.995^{100}\simeq0.61$. Only with excesses very close to one hundred per cent do homochiral chains become common.
:::

::: esercizio The isovaline of Murchison [avanzato]
In the Murchison meteorite isovaline has an L excess of $18.5\pm2.6\%$. What range of fractions of the L form corresponds to this measurement? Why are α-methyl amino acids used precisely to measure the excesses in meteorites?
>>> soluzione
The fractions go from $(1+0.159)/2\simeq58\%$ to $(1+0.211)/2\simeq61\%$, with a central value of about $59\%$. α-methyl amino acids are not used by organisms on Earth, so they cannot come from contamination; moreover they lack the hydrogen on the central carbon, so they racemise with great difficulty and preserve the excess formed billions of years ago.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §1.3 (homochirality as a property of living things) and §8.6 (homochirality and its possible origins), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §2.5 (organic molecules and their isomers) and §4.1 (amino acids and the structure of proteins). Data and experiments come from the following primary sources.

1. L. Pasteur, *Annales de chimie et de physique* 24, 442 (1848): separation of the crystals of the tartrate.
2. G. F. Joyce and co-workers, *Nature* 310, 602 (1984): cross-inhibition in the copying of oligonucleotides.
3. R. C. Milton, S. C. Milton, S. B. H. Kent, *Science* 256, 1445 (1992): synthesis of the mirror HIV protease; K. P. Adamala and co-workers, *Science* 386, 1351 (2024): the risks of mirror life.
4. J. Bailey and co-workers, *Science* 281, 672 (1998): circular polarisation in the Orion nebula; P. de Marcellus and co-workers, *Astrophysical Journal Letters* 727, L27 (2011): enantiomeric excesses from the irradiation of ices with circularly polarised light.
5. R. M. Hazen, T. R. Filley, G. A. Goodfriend, *PNAS* 98, 5487 (2001): selective adsorption of aspartic acid on the faces of calcite; S. F. Ozturk, Z. Liu, J. D. Sutherland, D. D. Sasselov, *Science Advances* 9, eadg8274 (2023): homochiral crystallisation of an RNA precursor on magnetite.
6. D. K. Kondepudi, G. W. Nelson, *Nature* 314, 438 (1985): parity violation and homochirality.
7. J. R. Cronin, S. Pizzarello, *Science* 275, 951 (1997): enantiomeric excesses in the amino acids of Murchison; D. P. Glavin, J. P. Dworkin, *PNAS* 106, 5487 (2009): isovaline in Murchison and Orgueil; D. P. Glavin and co-workers, *Meteoritics & Planetary Science* 47, 1347 (2012): L excesses in the Tagish Lake meteorite; G. Cooper, A. C. Rios, *PNAS* 113, E3322 (2016): D excesses in the acids derived from sugars.
8. D. P. Glavin and co-workers, *Nature Astronomy* 9, 199 (2025): almost racemic amino acids in the samples of Bennu.
9. F. C. Frank, *Biochimica et Biophysica Acta* 11, 459 (1953): model of amplification by autocatalysis; K. Soai, T. Shibata, H. Morioka, K. Choji, *Nature* 378, 767 (1995): asymmetric autocatalysis with amplification; K. Soai, I. Sato, T. Shibata, *Chemical Record* 1, 321 (2001): amplification from $0.6\%$ to more than $99.5\%$.
10. C. Viedma, *Physical Review Letters* 94, 065504 (2005): deracemisation by grinding of crystals; M. Klussmann and co-workers, *Nature* 441, 621 (2006): thermodynamic amplification in the solubility equilibria of amino acids.
11. Specific rotations of sucrose, glucose and fructose: W. M. Haynes (ed.), *CRC Handbook of Chemistry and Physics*, 97th edition, CRC Press, 2016.
