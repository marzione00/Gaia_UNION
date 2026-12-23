---
id: m18
titolo: Where counting by weighing stops being enough
sottotitolo: Polymers with chains of different lengths, enriched isotopes, solids without a fixed formula and cells with few molecules: the limits of the molar approach
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:serre-abbandonate
concetti: counting by weighing; molar mass; amount of substance; empirical formula; orders of magnitude; Avogadro constant
fonti: IUPAC, Dispersity in polymer science (IUPAC Recommendations 2009), Pure and Applied Chemistry 81 (2009) 351-353; T. Prohaska et al., Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; R. Milo, R. Phillips, Cell Biology by the Numbers, Garland Science, 2015; Book of the galaxy, chapter “The mole and the amount of substance”
c-mn: (100*10000+100*50000)/200
c-mw: (100*10000^2+100*50000^2)/(100*10000+100*50000)
c-d: mw/mn
c-md2o: 2*2.014+15.999
c-err: (md2o/18.015-1)*100
c-nc: 1e-9*1e-15*6.02214076e23
c-p0: exp(-nc)*100
---
## The abandoned greenhouses {#serre}

In the abandoned greenhouses from the colony’s first phase, a few hundred metres from the present domes, there remain yellowed plastic sheets, hardened irrigation pipes and tanks with the residues of evaporated nutrient solutions. Bastien Leclerc takes the students of the advanced course there for an unusual lesson. All the preceding modules have shown how useful counting by weighing is; this time the aim is to find the cases in which the method works badly or loses its meaning. The abandoned greenhouses offer several, and each teaches something about the assumptions hidden behind the mole.

## First limit: molecules of different lengths {#polimeri}

The sheets of the greenhouses are made of polyethylene, a polymer formed of long chains of $\mathrm{CH_2}$ units. In a sample of polyethylene the chains have different lengths: some contain a few thousand units, others tens of thousands. What, then, does “the molar mass of polyethylene” mean?

Consider a simplified sample with a hundred chains of molar mass 10,000 grams per mole and a hundred of 50,000. The number-average molar mass, that is, the total mass divided by the number of chains, is

$$M_n = \frac{\sum N_i M_i}{\sum N_i} = {{mn|0}}\un{g/mol} .$$

But the long chains contain most of the mass: in this sample, five sixths. Many properties of the material, such as its mechanical strength or the viscosity of the melt, depend above all on the long chains, and to describe them the weight-average molar mass is used, which weights each chain with its mass:

$$M_w = \frac{\sum N_i M_i^2}{\sum N_i M_i} \approx {{mw|0}}\un{g/mol} .$$

The ratio between the two, the dispersity, is about {{d|2}}. For a polymer “the” molar mass is an ambiguous expression: there are different averages, suited to different uses, and an amount in moles of polyethylene chains makes sense only if it is stated which average is used. The count of $\mathrm{CH_2}$ units, on the other hand, stays precise, because the units are all alike: a kilogram of polyethylene contains about 71.3 moles of units, whatever the length of the chains.

## Second limit: isotopes that are not the usual ones {#isotopi}

The molar mass of water, 18.015 grams per mole, holds for water with the natural isotopic composition. In the tanks of the abandoned greenhouses, evaporation has left water slightly enriched in heavy isotopes, but the effect is of parts in ten thousand. The extreme case is heavy water, $\mathrm{D_2O}$, which the colony keeps in small quantities as a tracer: its molar mass is about {{md2o|2}} grams per mole. Anyone who weighed heavy water using the molar mass of ordinary water would get the number of moles wrong by about {{err|0}}%.

The same problem concerns artificially enriched materials, such as the silicon-28 of the metrological spheres or the lithium depleted in lithium-6 of some commercial reagents. In all these cases the molar mass in the periodic table is wrong, and must be calculated from the real isotopic composition. For many elements IUPAC gives a range of atomic masses precisely as a reminder that natural isotopic composition varies.

## Third limit: solids without a fixed formula {#solidi}

Some solids do not have a constant composition. The iron oxide that forms at high temperature, wüstite, has less iron than the formula $\mathrm{FeO}$ would require, and its composition varies with the conditions of formation between about $\mathrm{Fe_{0,84}O}$ and $\mathrm{Fe_{0,95}O}$. The clays in the abandoned tanks continually exchange ions with the water that wets them, and their formula depends on the history of the sample. For these materials a “mole of compound” has to be defined case by case, usually as a mole of formula units with the measured composition, and the molar mass changes from one sample to another.

## Fourth limit: few objects {#pochi}

The last limit is the deepest. Counting by weighing assumes that the entities are so numerous that fluctuations in their number are negligible. A gram of any substance holds billions of billions of molecules, and the assumption is more than justified. In cells things are different. A bacterial cell has a volume of about one femtolitre, a millionth of a billionth of a litre. A substance at a concentration of one nanomole per litre, typical of many regulatory molecules, corresponds in that volume to about {{nc|2}} molecules: on average less than one.

What does a concentration of one nanomole per litre mean in a cell that contains zero, one or two molecules? It means an average over many cells, or over a long time. In a single cell, if the molecules are distributed at random, the probability of having none is about {{p0|0}}%. The behaviour of the cell then depends on single events, the arrival or disappearance of one molecule, and the description in terms of concentrations, which works in a test tube, becomes a statistical description. Biologists who study gene regulation work right on this border, where the chemistry of moles gives way to the counting of single molecules.

## What remains valid {#valido}

Bastien closes the lesson with a distinction. In all these cases the mole remains defined: it is always a fixed number of entities. What cracks is the step from mass to number, because the mass of an entity is no longer the same for all the entities, or because the entities are too few for the average to make sense. The questions to ask before counting by weighing are therefore two: do the entities all have the same, known average mass? Are they numerous enough? If the answer to both is yes, the balance counts. Otherwise a different method is needed, or at least a more careful definition of what is being counted.

## Check questions {#controllo}

::: esercizio A single average [medio]
For a sample in which all the chains have the same length, what are the number-average molar mass, the weight-average molar mass and the dispersity?
>>> soluzione
The two averages coincide with the common molar mass of the chains, and the dispersity is exactly one. A dispersity greater than one measures how much the chains differ in length.
:::

::: esercizio A thousand cells [avanzato]
In a thousand bacterial cells, with an average concentration of one nanomole per litre, how many cells contain no molecule at all, if the number of molecules follows the Poisson distribution?
>>> soluzione
With an average of about 0.60 molecules per cell, the probability of zero molecules is $e^{-0.60} \approx 0.55$: about 550 cells in a thousand do not contain the substance. In a population like this, speaking of the concentration of a single cell makes little sense.
:::
