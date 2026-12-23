---
id: m03
titolo: Averages and properties
sottotitolo: Average molar mass, dispersity and what decides the behaviour of a material
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: number-average molar mass; weight-average molar mass; polydispersity index; glass transition temperature; crystallinity; thermoplastic; thermosetting; elastomer; cross-linking
fonti: P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, chapters 7 and 8; R. J. Young, P. A. Lovell, Introduction to Polymers, 3rd edition, CRC Press, 2011, chapters 4 and 5; F. W. Billmeyer, Textbook of Polymer Science, 3rd edition, Wiley, 1984, chapters 3 and 8; Book of the galaxy, chapter “Polymers and materials”, sections “The average molar mass” and “From structure to properties”
---

## Why an average is needed {#media}

A sample of polyethylene contains chains of different lengths. A synthetic polymer with all its chains equal is out of reach, because polymerisation is a statistical process and the product is a distribution.

The consequence is that the molar mass of a polymer is an average, and that different averages give different numbers for the same sample.

## The two averages {#due}

The two averages in use answer different questions.

The **number-average molar mass** is the arithmetic mean over the molecules:

$$\bar{M}_n = \frac{\sum_i N_i M_i}{\sum_i N_i} ,$$

where $N_i$ is the number of molecules with mass $M_i$. It counts every molecule once, so it weighs the short chains as much as the long ones.

The **weight-average molar mass** is the mean weighted by mass:

$$\bar{M}_w = \frac{\sum_i N_i M_i^2}{\sum_i N_i M_i} ,$$

where every molecule counts in proportion to its own mass, so the long chains weigh more.

The second is always greater than or equal to the first, and equality holds only if all the chains have the same length.

## A numerical example {#esempio}

The chain register gives an example built on purpose, with only two populations, because it shows the difference sharply.

A sample contains 100 chains of 10,000 and 10 chains of 100,000.

The number average is

$$\bar{M}_n = \frac{100 \times 10{,}000 + 10 \times 100{,}000}{110} = \frac{2{,}000{,}000}{110} = 18{,}182 .$$

The weight average is

$$\bar{M}_w = \frac{100 \times 10{,}000^2 + 10 \times 100{,}000^2}{2{,}000{,}000} = \frac{1.1\times10^{11}}{2\times10^{6}} = 55{,}000 .$$

The two averages differ by a factor of three, for the same sample, and neither of them is wrong: they answer different questions.

The ratio between the two is called the **polydispersity index**:

$$D = \frac{\bar{M}_w}{\bar{M}_n} ,$$

and it is 3.03 for the example. A value close to one indicates chains of uniform length, a high value a wide distribution.

::: figura libro-distribuzione
{"w":680,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[215,""],"sx":0.25,"sy":110000,"xt":[[400,"400"],[800,"800"],[1200,"1200"],[1600,"1600"],[2000,"2000"]],"yt":[]},{"t":"text","p":[40,28],"s":"mass fraction","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"units per chain","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":0.25,"sy":110000,"pts":[[1,0.000025],[11,0.0002616],[21,0.0004749],[31,0.0006668],[41,0.0008388],[51,0.0009923],[61,0.0011289],[71,0.0012497],[81,0.001356],[91,0.001449],[101,0.0015296],[111,0.0015988],[121,0.0016577],[131,0.0017069],[141,0.0017474],[151,0.0017798],[161,0.0018049],[171,0.0018233],[181,0.0018356],[191,0.0018423],[201,0.001844],[211,0.0018411],[221,0.001834],[231,0.0018233],[241,0.0018092],[251,0.0017922],[261,0.0017725],[271,0.0017504],[281,0.0017263],[291,0.0017003],[301,0.0016727],[311,0.0016438],[321,0.0016137],[331,0.0015826],[341,0.0015508],[351,0.0015182],[361,0.0014851],[371,0.0014516],[381,0.0014179],[391,0.0013839],[401,0.0013499],[411,0.001316],[421,0.0012821],[431,0.0012484],[441,0.0012149],[451,0.0011817],[461,0.0011488],[471,0.0011164],[481,0.0010843],[491,0.0010528],[501,0.0010217],[511,0.0009911],[521,0.0009611],[531,0.0009317],[541,0.0009028],[551,0.0008746],[561,0.0008469],[571,0.0008198],[581,0.0007934],[591,0.0007676],[601,0.0007424],[611,0.0007179],[621,0.000694],[631,0.0006707],[641,0.000648],[651,0.0006259],[661,0.0006045],[671,0.0005836],[681,0.0005634],[691,0.0005437],[701,0.0005246],[711,0.0005061],[721,0.0004881],[731,0.0004707],[741,0.0004538],[751,0.0004374],[761,0.0004216],[771,0.0004062],[781,0.0003914],[791,0.000377],[801,0.0003631],[811,0.0003497],[821,0.0003367],[831,0.0003241],[841,0.000312],[851,0.0003003],[861,0.0002889],[871,0.000278],[881,0.0002674],[891,0.0002573],[901,0.0002474],[911,0.0002379],[921,0.0002288],[931,0.00022],[941,0.0002115],[951,0.0002033],[961,0.0001954],[971,0.0001877],[981,0.0001804],[991,0.0001733],[1001,0.0001665],[1011,0.00016],[1021,0.0001536],[1031,0.0001476],[1041,0.0001417],[1051,0.0001361],[1061,0.0001307],[1071,0.0001254],[1081,0.0001204],[1091,0.0001156],[1101,0.0001109],[1111,0.0001065],[1121,0.0001022],[1131,0.0000981],[1141,0.0000941],[1151,0.0000903],[1161,0.0000866],[1171,0.0000831],[1181,0.0000797],[1191,0.0000764],[1201,0.0000733],[1211,0.0000703],[1221,0.0000674],[1231,0.0000647],[1241,0.000062],[1251,0.0000594],[1261,0.000057],[1271,0.0000546],[1281,0.0000524],[1291,0.0000502],[1301,0.0000481],[1311,0.0000461],[1321,0.0000442],[1331,0.0000423],[1341,0.0000406],[1351,0.0000389],[1361,0.0000373],[1371,0.0000357],[1381,0.0000342],[1391,0.0000328],[1401,0.0000314],[1411,0.0000301],[1421,0.0000288],[1431,0.0000276],[1441,0.0000264],[1451,0.0000253],[1461,0.0000242],[1471,0.0000232],[1481,0.0000222],[1491,0.0000213],[1501,0.0000204],[1511,0.0000195],[1521,0.0000187],[1531,0.0000179],[1541,0.0000171],[1551,0.0000164],[1561,0.0000157],[1571,0.000015],[1581,0.0000144],[1591,0.0000138],[1601,0.0000132],[1611,0.0000126],[1621,0.0000121],[1631,0.0000115],[1641,0.000011],[1651,0.0000106],[1661,0.0000101],[1671,0.0000097],[1681,0.0000093],[1691,0.0000089],[1701,0.0000085],[1711,0.0000081],[1721,0.0000078],[1731,0.0000074],[1741,0.0000071],[1751,0.0000068],[1761,0.0000065],[1771,0.0000062],[1781,0.0000059],[1791,0.0000057],[1801,0.0000054],[1811,0.0000052],[1821,0.000005],[1831,0.0000048],[1841,0.0000045],[1851,0.0000043],[1861,0.0000042],[1871,0.000004],[1881,0.0000038],[1891,0.0000036],[1901,0.0000035],[1911,0.0000033],[1921,0.0000032],[1931,0.000003],[1941,0.0000029],[1951,0.0000028],[1961,0.0000027],[1971,0.0000025],[1981,0.0000024],[1991,0.0000023],[2001,0.0000022],[2011,0.0000021],[2021,0.000002],[2031,0.0000019],[2041,0.0000018],[2051,0.0000018],[2061,0.0000017],[2071,0.0000016],[2081,0.0000015],[2091,0.0000015],[2101,0.0000014],[2111,0.0000013],[2121,0.0000013],[2131,0.0000012],[2141,0.0000012],[2151,0.0000011],[2161,0.0000011],[2171,0.000001],[2181,0.000001],[2191,9e-7]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":0.25,"sy":110000,"pts":[[200,0],[200,0.001844]],"c":"force4","w":1.4,"dash":true},{"t":"plot","o":[80,250],"sx":0.25,"sy":110000,"pts":[[399,0],[399,0.0013567]],"c":"force3","w":1.4,"dash":true},{"t":"text","p":[420,92],"s":"number average Mₙ ≈ 200 units","c":"force4","size":12,"a":"start"},{"t":"text","p":[420,114],"s":"weight average Mw ≈ 400 units","c":"force3","size":12,"a":"start"}]}
---
Distribution by mass of the chain lengths in a condensation polymer with $99.5\%$ of the groups reacted, calculated with the statistical distribution proposed by Paul Flory. The number average is $200$ units, the weight average about $400$: the dispersity tends to $2$, a value typical of condensation polymers.
:::

## Which values one meets {#valori}

The table gathers the typical indices for the processes that the plant of {{colonia}} uses.

| Process | Polydispersity index |
|---|---|
| controlled anionic polymerisation | 1.02-1.10 |
| ideal polycondensation | 2.0 |
| radical polymerisation | 1.5-5 |
| Ziegler-Natta polymerisation | 4-10 |
| radical polymerisation with branching | up to 50 |

The value 2.0 of the ideal polycondensation is a theoretical result, due to Paul Flory: for a condensation in which all the functional groups have the same reactivity, the distribution of the lengths is completely determined and the index tends to two at high conversion.

## Which average for which property {#quale}

The distinction between the two averages counts because the properties depend on different averages, and the chain register gives the correspondence.

**Colligative properties** depend on the number average, because they count the molecules: the lowering of the freezing point and the osmotic pressure of a polymer solution give $\bar{M}_n$.

**The viscosity of the melt** depends on the weight average, because the long chains contribute disproportionately to the entanglement.

**Mechanical strength** depends above all on the weight average, and in particular on the tail of the long chains: a few very long chains hold the material together.

**Brittleness** depends on the tail of the short chains, because a chain too short to entangle with its neighbours is a weak point.

The practical consequence is that a material with a high polydispersity index has both long chains and short ones, so it is at the same time viscous to work and brittle in use. Control of the distribution, besides that of the average, is what distinguishes a quality polymer.

## The four classes of materials {#classi}

The structure of the chains determines the class of the material, and the classes are four.

**Thermoplastics.** Linear or branched chains, without bonds between one chain and another. On heating, the chains slide and the material softens; on cooling, it solidifies again. The process is reversible and the material can be melted again and recycled. Polyethylene, polypropylene, polyvinyl chloride and nylon are thermoplastics.

**Thermosets.** Chains bonded to one another by numerous covalent bonds, that is, densely cross-linked. The material is a single giant molecule, which on heating decomposes instead of melting. Phenolic and epoxy resins are thermosets.

**Elastomers.** Sparsely cross-linked chains, with the glass transition below the working temperature. The chains between two cross-linking points are free to move, so the material stretches a great deal, and the cross-linking points bring it back to its initial shape. Rubbers are elastomers.

**Fibres.** Linear chains, highly oriented and crystalline, obtained by drawing. The strength along the axis is very high and crosswise it is low.

The distinction between elastomer and thermoset is quantitative: both are cross-linked, and the difference lies in the cross-linking density and in the position of the glass transition.

::: figura libro-struttura
{"w":660,"h":225,"items":[{"t":"poly","pts":[[30,50],[50,56.3],[70,57.8],[90,53.4],[110,46.5],[130,42.2],[150,43.8],[170,50.1],[190,56.3]],"c":"force2","w":2.2},{"t":"poly","pts":[[30,78],[50,84.3],[70,85.8],[90,81.4],[110,74.5],[130,70.2],[150,71.8],[170,78.1],[190,84.3]],"c":"force2","w":2.2},{"t":"poly","pts":[[30,106],[50,112.3],[70,113.8],[90,109.4],[110,102.5],[130,98.2],[150,99.8],[170,106.1],[190,112.3]],"c":"force2","w":2.2},{"t":"poly","pts":[[30,134],[50,140.3],[70,141.8],[90,137.4],[110,130.5],[130,126.2],[150,127.8],[170,134.1],[190,140.3]],"c":"force2","w":2.2},{"t":"text","p":[110,190],"s":"linear","c":"ax","size":12},{"t":"text","p":[110,208],"s":"(high-density polyethylene)","c":"muted","size":11},{"t":"poly","pts":[[250,60],[270,64.7],[290,65.8],[310,62.6],[330,57.3],[350,54.1],[370,55.4],[390,60.1],[410,64.8]],"c":"force3","w":2.2},{"t":"poly","pts":[[290,65.8],[298,81.8],[310,87.8]],"c":"force3","w":2},{"t":"poly","pts":[[350,54.1],[358,70.1],[370,76.1]],"c":"force3","w":2},{"t":"poly","pts":[[250,100],[270,104.7],[290,105.8],[310,102.6],[330,97.3],[350,94.1],[370,95.4],[390,100.1],[410,104.8]],"c":"force3","w":2.2},{"t":"poly","pts":[[290,105.8],[298,121.8],[310,127.8]],"c":"force3","w":2},{"t":"poly","pts":[[350,94.1],[358,110.1],[370,116.1]],"c":"force3","w":2},{"t":"poly","pts":[[250,140],[270,144.7],[290,145.8],[310,142.6],[330,137.3],[350,134.1],[370,135.4],[390,140.1],[410,144.8]],"c":"force3","w":2.2},{"t":"poly","pts":[[290,145.8],[298,161.8],[310,167.8]],"c":"force3","w":2},{"t":"poly","pts":[[350,134.1],[358,150.1],[370,156.1]],"c":"force3","w":2},{"t":"text","p":[330,190],"s":"branched","c":"ax","size":12},{"t":"text","p":[330,208],"s":"(low-density polyethylene)","c":"muted","size":11},{"t":"poly","pts":[[470,60],[490,64.7],[510,65.8],[530,62.6],[550,57.3],[570,54.1],[590,55.4],[610,60.1],[630,64.8]],"c":"force","w":2.2},{"t":"poly","pts":[[470,105],[490,109.7],[510,110.8],[530,107.6],[550,102.3],[570,99.1],[590,100.4],[610,105.1],[630,109.8]],"c":"force","w":2.2},{"t":"poly","pts":[[470,150],[490,154.7],[510,155.8],[530,152.6],[550,147.3],[570,144.1],[590,145.4],[610,150.1],[630,154.8]],"c":"force","w":2.2},{"t":"line","p":[490,64.7,490,109.7],"c":"force4","w":2.2},{"t":"line","p":[490,109.7,490,154.7],"c":"force4","w":2.2},{"t":"line","p":[550,57.3,550,102.3],"c":"force4","w":2.2},{"t":"line","p":[550,102.3,550,147.3],"c":"force4","w":2.2},{"t":"line","p":[610,60.1,610,105.1],"c":"force4","w":2.2},{"t":"line","p":[610,105.1,610,150.1],"c":"force4","w":2.2},{"t":"text","p":[550,190],"s":"cross-linked","c":"ax","size":12},{"t":"text","p":[550,208],"s":"(vulcanised rubber, resins)","c":"muted","size":11}]}
---
Three chain architectures. Linear chains line up and form crystalline regions; branches hinder order and lower density and rigidity; covalent bonds between different chains, in cross-linking, form a single three-dimensional network that does not melt.
:::

## The summary picture {#quadro}

The chain register closes the chapter with the table that Kasper Nygaard keeps hanging in the laboratory, and that links five structural quantities to five properties.

| Structural quantity | Property it determines |
|---|---|
| average molar mass | mechanical strength, viscosity of the melt |
| polydispersity index | workability and brittleness together |
| crystallinity | rigidity, opacity, resistance to solvents |
| glass transition temperature | minimum working temperature |
| cross-linking density | class of the material, elasticity |

Kasper points out that all five quantities are measured in the laboratory, with instruments that the outpost owns, and that a material characterised on all five is a material whose behaviour one can predict.

## How the two averages are measured {#misure}

The two averages are obtained with different techniques, and the difference between the techniques explains why the two quantities exist separately.

**The number average is measured by counting the molecules**, through a colligative property. Membrane osmometry measures the osmotic pressure of a dilute solution of the polymer: the pressure depends on the number of particles per unit volume, whatever their size, so it gives directly the number of molecules and, once the dissolved mass is known, the number average.

The method has a lower limit and an upper one. Below twenty thousand, the chains pass through the membrane and the measurement fails; above five hundred thousand, the pressure becomes too small to be measured precisely.

**The weight average is measured by light scattering.** A polymer solution scatters light in proportion to the mass of the particles, so the long chains contribute more than the short ones, and the result is weighted by mass.

**Size exclusion chromatography gives both.** The solution passes through a column filled with a porous solid, the large chains do not enter the pores and pass at once, the small ones enter them and linger. The detector at the outlet records the concentration as a function of time, and the curve obtained in this way is the complete distribution, from which both averages and the index are calculated.

The technique requires calibration with samples of known mass, and the calibration holds for the polymer on which it was made. The chain register reports that the department maintains three calibrations, one for polyethylene in trichlorobenzene at a hundred and forty degrees, one for polystyrene in tetrahydrofuran at thirty-five, one for polyesters in hexafluoroisopropanol.

## Viscosity as a quick measurement {#viscosimetria}

There is a fourth way, quicker than the three before, which the plant uses as a production check.

The viscosity of a dilute solution of polymer grows with the length of the chains, according to a relation that Staudinger established and that today is written

$$[\eta] = K \bar{M}_v^{a} ,$$

where $[\eta]$ is the intrinsic viscosity, that is, the increase in viscosity per unit of concentration extrapolated to infinite dilution, while $K$ and $a$ are constants of the polymer-solvent-temperature system.

The exponent $a$ is between 0.5 and 0.8 for flexible polymers and reaches one and beyond for rigid ones, because a rigid chain occupies a larger volume for the same mass.

The average that results, called the viscosity average, lies between the number average and the weight average, closer to the second.

| Method | Average obtained | Time per measurement | Calibration needed |
|---|---|---|---|
| osmometry | number | 4-8 hours | no |
| light scattering | weight | 2 hours | no |
| chromatography | both, and the curve | 1 hour | yes |
| viscometry | viscosity | 20 minutes | yes |

The department uses viscometry to check every batch and chromatography once a week, to verify that the relation between viscosity and mass has not changed.

## A recurring mistake in reading {#lettura}

The chain register devotes a note to a misunderstanding that keeps coming back.

Two batches of polyethylene have the same weight average, 150,000, and indices of 2.2 and 6.8 respectively. A hasty reading concludes that they are the same material with a different dispersity, and the conclusion fails in practice.

The number averages are 68,000 and 22,100, so the second batch contains a much greater fraction of short chains, which lower the softening temperature, migrate to the surface and worsen the resistance to cracking.

It also contains, of necessity, a fraction of chains much longer than the average, which raise the viscosity of the melt at low rates of deformation and make it difficult to mould thin parts.

The two batches therefore behave differently in processing and in service, although they have the same weight average, and the register concludes that one average by itself describes a batch only when the index is known and stable.

## Questions {#esercizi}

::: esercizio The two averages [base]
Why is the weight-average molar mass always greater than or equal to the number-average one?
>>> soluzione
Because it weighs every molecule in proportion to its own mass, so the long chains contribute more. Equality holds only if all the chains have the same length.
:::

::: esercizio The polydispersity index [medio]
A sample has $\bar{M}_n = 40{,}000$ and $\bar{M}_w = 120{,}000$. What is the index, and what does it indicate?
>>> soluzione
$D = 3.0$, that is, a wide distribution: the sample contains both very long chains and short ones, so it will be viscous to work and brittle in use.
:::

::: esercizio Elastomer and thermoset [medio]
What distinguishes an elastomer from a thermoset, if both are cross-linked?
>>> soluzione
The cross-linking density, sparse in the first and dense in the second, and the position of the glass transition, which for an elastomer lies below the working temperature and for a thermoset above it.
:::

::: esercizio The two tails [avanzato]
Why is a material with a high polydispersity index both viscous and brittle?
>>> soluzione
Because it contains both tails of the distribution: the very long chains increase the viscosity of the melt, making it difficult to work, and the short chains, too short to entangle, constitute weak points that start the fracture.
:::
