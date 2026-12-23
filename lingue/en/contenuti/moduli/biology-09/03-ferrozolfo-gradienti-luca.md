---
id: m03
titolo: Surfaces, gradients and the common ancestor
sottotitolo: The iron-sulfur world, primordial chemiosmosis and the acetyl-CoA pathway
tipo: capitolo
livello: approfondisci
minuti: 65
luogo: base
concetti: iron-sulfur world; iron-sulfur cluster; chemiosmotic theory; gradient of protons; proton-motive force; acetyl-CoA pathway; LUCA; thermophoresis
fonti: G. Wächtershäuser, Microbiological Reviews 52, 452 (1988); W. Martin, M. J. Russell, Philosophical Transactions of the Royal Society B 362, 1887 (2007); M. C. Weiss et al., Nature Microbiology 1, 16116 (2016); Book of the galaxy, chapter “Hydrothermal vents and early metabolism”, sections “The iron-sulfur world”, “Natural proton gradients” and “The acetyl-CoA pathway and the last common ancestor”
c-gr: g/9.81
---

Kenji Watanabe runs the electrochemistry laboratory in the second base, and the first measurement he shows to a class is a potential difference between two chambers separated by a disc of iron sulfide half a millimetre thick.

The module arrives at that measurement by way of the hypotheses that make it interesting.

## The iron-sulfur world {#ferrozolfo}

At the end of the eighties Günter Wächtershäuser, a German chemist who worked as a patent consultant, proposed that life had begun with metabolism, before genes, as autocatalytic reactions on the surface of iron and sulfur minerals.

The source of energy would have been the formation of pyrite:

$$\mathrm{FeS} + \mathrm{H_2S} \longrightarrow \mathrm{FeS_2} + \mathrm{H_2}$$

With the Gibbs energies of formation, minus 100.4 kilojoules per mole for iron sulfide, minus 166.9 for pyrite and minus 27.8 for hydrogen sulfide in solution, the reaction has a standard energy of minus 38.7 kilojoules per mole.

In 1990 Karl Stetter’s group, with Wächtershäuser, showed that the reaction really takes place without oxygen at a hundred degrees, producing pyrite and hydrogen.

The second element of the hypothesis concerns the surface.

Pyrite has a positively charged surface, which attracts molecules with negatively charged groups, such as carboxylates and phosphates. The bound molecules move in two dimensions instead of in three, meet more often and escape dilution in the ocean.

| Advantage of the surface | Quantitative effect |
|---|---|
| reduction of dimensionality | frequency of encounters higher by orders of magnitude |
| local concentration | up to 10⁴ times that in solution |
| orientation of the molecules | partial selectivity of the reactions |
| protection from hydrolysis | partial, where water is excluded |

In 1997 Claudia Huber and Wächtershäuser made carbon monoxide and methanethiol react on a precipitate of iron and nickel sulfides at a hundred degrees, and obtained acetic acid and its thioester, an activated form chemically similar to acetyl-coenzyme A.

The result is suggestive because the active sites of many ancient enzymes contain **iron-sulfur clusters**, with a structure similar to that of some mineral sulfides. The ferredoxins are the simplest example.

The hypothesis has weak points: carbon monoxide is scarce in hydrothermal fluids, the yields are low, and an attempt made in 1995 by Stanley Miller’s group to reduce carbon dioxide to amino acids with iron sulfide and hydrogen sulfide gave a negative result.

## The chemiosmotic theory {#chemiosmotica}

In 1961 the English biochemist Peter Mitchell proposed that the electron transport chain uses the energy of the oxidation-reductions to pump protons across a membrane, and that their return through ATP synthase produces the ATP.

The energy therefore passes through an intermediate stage, a gradient of concentration and of charge.

The mechanism is universal: bacteria, archaea and eukaryotes use it, and ATP synthase is one of the most conserved proteins in biology, so the last common ancestor already possessed it.

The universality poses a problem: the pumps that generate the gradient are complex machines, produced by many genes, and a primitive organism could not have had them.

## The ready-made gradients {#gradienti}

Michael Russell, from the end of the eighties, and then William Martin and Nick Lane have proposed an answer: the first gradients were natural, in the alkaline chimneys.

The thin mineral walls of the pores separate the fluid of the chimney, at pH around 10, from the primitive ocean, at pH around 6.5. The difference has the same direction as that of modern cells, which are more acidic on the outside.

The energy of a gradient is calculated like that of any difference in concentration:

$$\Delta G = -RT\ln 10 \,(\mathrm{pH}_2 - \mathrm{pH}_1) ,$$

that is, 5.71 kilojoules per mole per unit of pH at twenty-five degrees.

| Difference in pH | Energy per mole of protons | Proton-motive force |
|---|---|---|
| 1 | 5.7 kJ/mol | 59 mV |
| 2 | 11.4 kJ/mol | 118 mV |
| 3.5 | 20.0 kJ/mol | 206 mV |
| 4 | 22.8 kJ/mol | 236 mV |

The third row corresponds to the gradient estimated between the fluid of a chimney and the primitive ocean, and its energy value coincides with the minimum threshold that a cell manages to use.

The membranes of modern cells maintain proton-motive forces between one hundred and fifty and two hundred millivolts, adding together the pH gradient and the difference in electrical potential.

::: figura libro-gradiente
{"w":730,"h":265,"items":[{"t":"text","p":[170,22],"s":"wall of an alkaline chimney","c":"ax","size":12},{"t":"rect","p":[160,40,22,190],"c":"force4","r":2},{"t":"poly","pts":[[160,40],[182,40],[182,230],[160,230]],"close":true,"c":"force4","w":1.4},{"t":"text","p":[171,248],"s":"FeS, NiS","c":"force4","size":11},{"t":"text","p":[80,66],"s":"fluid of the chimney","c":"force3","size":11},{"t":"text","p":[80,82],"s":"pH ≈ 10","c":"force3","size":11},{"t":"text","p":[262,66],"s":"primitive ocean","c":"force2","size":11},{"t":"text","p":[262,82],"s":"pH ≈ 6.5","c":"force2","size":11},{"t":"text","p":[80,130],"s":"H₂ → 2H⁺ + 2e⁻","c":"force3","size":11},{"t":"text","p":[262,130],"s":"CO₂ + 2H⁺ + 2e⁻","c":"force2","size":11},{"t":"text","p":[262,146],"s":"→ HCOOH","c":"force2","size":11},{"t":"arrow","p":[120,170,226,170],"c":"force","w":2,"head":9},{"t":"text","p":[132,162],"s":"e⁻","c":"force","size":11},{"t":"arrow","p":[226,206,120,206],"c":"force2","w":2,"head":9},{"t":"text","p":[244,210],"s":"H⁺","c":"force2","size":11,"a":"start"},{"t":"line","p":[360,20,360,250],"c":"muted","w":1,"dash":true},{"t":"text","p":[545,22],"s":"membrane of a cell","c":"ax","size":12},{"t":"rect","p":[530,40,30,190],"c":"force4","r":2},{"t":"poly","pts":[[530,40],[560,40],[560,230],[530,230]],"close":true,"c":"force4","w":1.4},{"t":"text","p":[545,248],"s":"membrane","c":"force4","size":11},{"t":"text","p":[445,66],"s":"outside","c":"force2","size":11},{"t":"text","p":[445,82],"s":"many H⁺","c":"force2","size":11},{"t":"text","p":[645,66],"s":"cytoplasm","c":"force3","size":11},{"t":"text","p":[645,82],"s":"few H⁺","c":"force3","size":11},{"t":"rect","p":[530,150,30,40],"c":"body","r":4},{"t":"poly","pts":[[530,150],[560,150],[560,190],[530,190]],"close":true,"c":"force","w":1.6},{"t":"arrow","p":[470,170,612,170],"c":"force2","w":2,"head":9},{"t":"text","p":[450,174],"s":"H⁺","c":"force2","size":11,"a":"end"},{"t":"text","p":[570,144],"s":"ATP synthase","c":"force","size":11,"a":"start"},{"t":"text","p":[645,206],"s":"ADP + Pᵢ → ATP","c":"force","size":11},{"t":"arrow","p":[612,110,470,110],"c":"force4","w":1.4,"head":8},{"t":"text","p":[450,114],"s":"pumps","c":"force4","size":11,"a":"end"}]}
---
On the left, the wall of a pore of an alkaline chimney: it separates the basic, hydrogen-rich fluid from the acidic ocean rich in carbon dioxide. The electrons of hydrogen could pass through the wall of sulfides, which are good conductors, and reduce the carbon dioxide on the other side. On the right, the membrane of a modern cell: the pumps carry protons outside and their return through ATP synthase produces ATP.
:::

## The second effect of the gradient {#secondo}

There is a subtler effect, and Watanabe considers it the most interesting.

The reduction potential of the couple between hydrogen ions and molecular hydrogen falls by about 59 millivolts per unit of pH: at a high pH hydrogen is a stronger reducing agent.

| pH | Potential of the H⁺/H₂ couple |
|---|---|
| 7 | −0.41 V |
| 8 | −0.47 V |
| 9 | −0.53 V |
| 10 | −0.59 V |

At pH 7 the potential of the couple between carbon dioxide and formate is about minus 0.43 volts, almost equal to that of hydrogen, and for this reason hydrogen struggles to reduce carbon dioxide at neutral pH.

In the fluid at pH 10 the potential of hydrogen falls to minus 0.59 volts, so the reduction becomes favourable by 160 millivolts.

If the electrons of the hydrogen could cross a conducting wall, such as those of iron and nickel sulfides, and reduce the carbon dioxide on the acidic side, the reaction would proceed.

In 2020 Nick Lane’s group built a microchannel reactor in which two fluids at different pH flow separated by a thin precipitate of sulfides, and measured the reduction of carbon dioxide to formate.

## The acetyl-CoA pathway {#acetilcoa}

At least six biological pathways are known for fixing carbon dioxide, and only one, the **acetyl-CoA pathway**, is exergonic overall when it uses hydrogen as the reducing agent: it fixes the carbon and supplies energy at the same time.

| Characteristic | Acetyl-CoA pathway | Calvin cycle |
|---|---|---|
| overall energy balance | exergonic with hydrogen | requires a lot of ATP |
| number of steps | 11, linear | 13, cyclic |
| metals in the enzymes | iron, nickel, cobalt, molybdenum | magnesium |
| present in | bacteria and archaea | plants, algae, cyanobacteria |
| phylogenetic distribution | both prokaryotic domains | a single group |

The pathway has two branches. In the methyl branch a molecule of carbon dioxide is reduced step by step to formate and then to a methyl group bound to a cofactor. In the carbonyl branch another molecule is reduced to carbon monoxide by an enzyme with nickel and iron.

A second enzyme with nickel joins the methyl, the carbon monoxide and coenzyme A into acetyl-CoA, from which the cell obtains acetate and ATP, or pyruvate.

The overall reaction of the acetogens has a standard biochemical energy of about minus 95 kilojoules per mole, less than methanogenesis, so acetogens need more hydrogen, and where the two compete the methanogens usually win.

::: figura libro-acetilcoa
{"w":730,"h":265,"items":[{"t":"rect","p":[20,30,120,40],"c":"body","r":4},{"t":"poly","pts":[[20,30],[140,30],[140,70],[20,70]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[80,54],"s":"CO₂","c":"force2","size":11},{"t":"rect","p":[20,150,120,40],"c":"body","r":4},{"t":"poly","pts":[[20,150],[140,150],[140,190],[20,190]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[80,174],"s":"CO₂","c":"force2","size":11},{"t":"rect","p":[200,30,160,40],"c":"body","r":4},{"t":"poly","pts":[[200,30],[360,30],[360,70],[200,70]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[280,54],"s":"formate → methyl","c":"force3","size":11},{"t":"rect","p":[200,150,160,40],"c":"body","r":4},{"t":"poly","pts":[[200,150],[360,150],[360,190],[200,190]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[280,174],"s":"carbon monoxide","c":"force3","size":11},{"t":"arrow","p":[142,50,198,50],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[142,170,198,170],"c":"ax","w":1.6,"head":8},{"t":"text","p":[280,22],"s":"methyl branch","c":"muted","size":11},{"t":"text","p":[280,208],"s":"carbonyl branch","c":"muted","size":11},{"t":"rect","p":[420,90,150,40],"c":"body","r":4},{"t":"poly","pts":[[420,90],[570,90],[570,130],[420,130]],"close":true,"c":"force","w":1.6},{"t":"text","p":[495,114],"s":"acetyl-CoA","c":"force","size":11},{"t":"arrow","p":[362,56,430,92],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[362,164,430,128],"c":"ax","w":1.6,"head":8},{"t":"rect","p":[600,30,110,40],"c":"body","r":4},{"t":"poly","pts":[[600,30],[710,30],[710,70],[600,70]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[655,54],"s":"acetate + ATP","c":"force4","size":11},{"t":"rect","p":[600,150,110,40],"c":"body","r":4},{"t":"poly","pts":[[600,150],[710,150],[710,190],[600,190]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[655,174],"s":"pyruvate","c":"force4","size":11},{"t":"arrow","p":[572,100,598,60],"c":"ax","w":1.6,"head":8},{"t":"arrow","p":[572,120,598,160],"c":"ax","w":1.6,"head":8},{"t":"text","p":[655,212],"s":"towards sugars","c":"muted","size":10},{"t":"text","p":[655,224],"s":"and amino acids","c":"muted","size":10},{"t":"text","p":[365,252],"s":"electrons from H₂; catalysts with Fe, Ni, Co, Mo or W","c":"force","size":11}]}
---
The acetyl-CoA pathway, simplified. Two molecules of carbon dioxide follow two branches, one that reduces them to a methyl group and one to carbon monoxide; the electrons come from hydrogen, and the catalysts contain transition metals. The acetyl-CoA that results supplies acetate and ATP or pyruvate, from which the other synthetic pathways start.
:::

## The last common ancestor {#luca}

In 2016 William Martin’s group searched the genomes of bacteria and archaea for the families of proteins that, from the shape of their family trees, probably go back to the last universal common ancestor.

Out of about 286,000 families it found 355.

Their functions describe an anaerobic organism that fixed carbon dioxide with the acetyl-CoA pathway, depended on hydrogen, used many enzymes with iron, sulfur and nickel, and probably lived at high temperature: a plausible inhabitant of a hydrothermal vent.

The method and the conclusions are debated, and the module on the limits takes up the objections.

The experiments on minerals have brought chemistry and biology closer: in 2018 Joseph Moran’s group showed that metallic iron, nickel and cobalt reduce carbon dioxide to acetate and pyruvate in water, and in 2020 Martina Preiner and her collaborators obtained formate, acetate and pyruvate from hydrogen and carbon dioxide in one night at a hundred degrees, with greigite, magnetite and awaruite.

Without any enzyme, the minerals reproduce the main products of the acetyl-CoA pathway.

## The measurement across the disc {#disco}

The apparatus that Watanabe shows to the classes reproduces the geometry of a pore in the laboratory.

Two chambers of five millilitres, separated by a disc of iron sulfide precipitated on a porous support, contain fluids of different composition.

| Chamber | Composition | pH |
|---|---|---|
| alkaline | water, dissolved hydrogen, sodium hydroxide | 10.2 |
| acidic | water, dissolved carbon dioxide, hydrochloric acid | 6.4 |

The disc has a thickness of 0.4 millimetres and a porosity of twenty per cent, measured by mercury intrusion.

| Measured quantity | Value |
|---|---|
| open-circuit potential difference | 198 mV |
| value predicted from the difference in pH | 224 mV |
| ratio | 88% |
| short-circuit current | 14 µA/cm² |
| internal resistance | 14 kΩ·cm² |

The difference between measured and predicted potential, twelve per cent, measures the permeability of the disc to protons, in the same way as the measurements in place have found for the natural walls.

The short-circuit current is the quantity of interest to the hypothesis of the gradients: fourteen microamperes per square centimetre correspond to a flow of electrons of

$$\frac{14\times10^{-6}}{96{,}485} = 1.45\times10^{-10} \ \text{mol/(cm}^2 \cdot \text{s)} ,$$

that is, over an hour and over a square centimetre, half a micromole of electrons.

Since the reduction of carbon dioxide to formate requires two electrons, that flow would be enough to produce a quarter of a micromole of formate per square centimetre per hour.

The comparison with the formate measured in the acidic chamber, 0.04 micromoles per square centimetre per hour, gives an efficiency of sixteen per cent: most of the electrons end up reducing something else, mostly water to hydrogen.

Watanabe considers this the most useful figure of the apparatus, because it quantifies the selectivity of the process instead of stopping at showing its existence.

## Questions {#esercizi}

::: esercizio The energy of the gradient [base]
How much energy is supplied by one mole of protons crossing a wall between pH 10 and pH 6.5, at 25 degrees?
>>> soluzione
$5.71 \times 3.5 = 20.0$ kilojoules per mole, that is, the order of magnitude of the minimum threshold usable by a cell.
:::

::: esercizio Why a high pH helps [medio]
Why does hydrogen reduce carbon dioxide better at pH 10 than at pH 7?
>>> soluzione
Because the potential of the couple between hydrogen ions and molecular hydrogen falls by 59 millivolts per unit of pH, so it goes from minus 0.41 to minus 0.59 volts. Hydrogen becomes a stronger reducing agent, and the difference from the carbon dioxide couple, fixed around minus 0.43 volts, becomes favourable by 160 millivolts.
:::

::: esercizio The problem of ATP synthase [avanzato]
The universality of ATP synthase is at once an argument in favour and a problem for the hypothesis of the vents. Explain both aspects.
>>> soluzione
It is an argument in favour because it shows that the chemiosmotic mechanism precedes the divergence between bacteria and archaea, and therefore goes back to the last common ancestor: life was already built around proton gradients when the two domains separated, and this suggests that gradients were available from the very beginning.
:::
