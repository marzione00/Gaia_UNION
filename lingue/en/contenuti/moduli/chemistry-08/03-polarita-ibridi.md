---
id: m03
titolo: Shape, polarity and hybrid orbitals
sottotitolo: How shape decides whether a molecule is polar, how hybrid orbitals describe the same shapes and where the VSEPR model begins to go wrong, at the outpost that measures the acid rain of {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:avamposto
concetti: shape and polarity; vector sum of dipoles; hybrid orbitals; s character and Coulson's relation; limits of the VSEPR model; lone pairs and bond angles; orders of magnitude
fonti: A. L. McClellan, Tables of Experimental Dipole Moments, W. H. Freeman, 1963; L. Pauling, The nature of the chemical bond, Journal of the American Chemical Society 53 (1931) 1367-1400; C. A. Coulson, Valence, 2nd edition, Oxford University Press, 1961, chapter 8; R. Sander, Compilation of Henry’s law constants (version 5.0.0) for water as solvent, Atmospheric Chemistry and Physics 23 (2023) 10901-12440; Book of the galaxy, chapter “Molecular geometry and VSEPR”, sections “Shape and polarity”, “Hybrid orbitals” and “When the model goes wrong”
---
## The rain outpost {#avamposto}

Halfway between the volcanic region and {{colonia}}, a small outpost collects the rain in large plastic funnels and measures its acidity. When the wind carries the plume of the fumaroles towards the city, the water collected becomes acid within a few hours; when the wind turns, the acidity goes back to modest values, due to the carbon dioxide of the atmosphere. Obiageli Ezeh and Lin Yuhan work there together for one week every month, and the question that guides them is the one from which the first chapter set out: why does sulfur dioxide end up in the rain much more than carbon dioxide? The answer passes through polarity, and polarity passes through shape.

## Bond dipoles and the dipole of the molecule {#dipoli}

A bond between atoms of different electronegativity is polar: the bonding electrons are shifted towards the more electronegative atom, which carries a small negative charge, while the other carries a small positive charge. Every polar bond has a dipole moment, a vector directed along the bond. A molecule is polar if it has an overall dipole moment different from zero, that is, if the centre of the positive charges does not coincide with that of the negative charges. To a first approximation the moment of the molecule is the vector sum of the moments of its bonds, with an additional contribution from the lone pairs.

The vector sum takes account of directions. In carbon dioxide the two bonds between carbon and oxygen are polar, but the molecule is linear: the two dipoles are equal and opposite, and cancel out. The molecule is non-polar. In sulfur dioxide the two bonds form an angle of 119 degrees, and their dipoles add up along the bisector of the angle: the molecule has a moment of 1.63 debyes. Water, bent at 104.5 degrees, has a moment of 1.85 debyes.

::: figura libro-dipoli
{"w":660,"h":236,"items":[{"t":"line","p":[64,106,97,106],"c":"ax","w":2},{"t":"line","p":[64,114,97,114],"c":"ax","w":2},{"t":"line","p":[123,106,156,106],"c":"ax","w":2},{"t":"line","p":[123,114,156,114],"c":"ax","w":2},{"t":"circle","p":[54,110,10],"c":"ax"},{"t":"text","p":[54,114.5],"s":"O","c":"ax","size":11},{"t":"circle","p":[166,110,10],"c":"ax"},{"t":"text","p":[166,114.5],"s":"O","c":"ax","size":11},{"t":"circle","p":[110,110,13],"c":"body"},{"t":"text","p":[110,114.5],"s":"C","c":"ax","size":12},{"t":"arrow","p":[102,80,58,80],"c":"force4","w":2.4,"head":8},{"t":"arrow","p":[118,80,162,80],"c":"force4","w":2.4,"head":8},{"t":"text","p":[110,162],"s":"CO₂ linear","c":"ax","size":12},{"t":"text","p":[110,180],"s":"μ = 0","c":"force2","size":13},{"t":"line","p":[320,99,320,74],"c":"ax","w":2.2},{"t":"circle","p":[320,64,10],"c":"ax"},{"t":"text","p":[320,68.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[336,96,336,68],"c":"force4","w":2.4,"head":8},{"t":"line","p":[308.7,118.5,287.1,131],"c":"ax","w":2.2},{"t":"circle","p":[278.4,136,10],"c":"ax"},{"t":"text","p":[278.4,140.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[298.1,106.1,273.9,120.1],"c":"force4","w":2.4,"head":8},{"t":"line","p":[331.3,118.5,352.9,131],"c":"ax","w":2.2},{"t":"circle","p":[361.6,136,10],"c":"ax"},{"t":"text","p":[361.6,140.5],"s":"F","c":"ax","size":11},{"t":"arrow","p":[325.9,133.9,350.1,147.9],"c":"force4","w":2.4,"head":8},{"t":"circle","p":[320,112,13],"c":"body"},{"t":"text","p":[320,116.5],"s":"B","c":"ax","size":12},{"t":"text","p":[320,172],"s":"BF₃ trigonal","c":"ax","size":12},{"t":"text","p":[320,190],"s":"μ = 0","c":"force2","size":13},{"t":"line","p":[519.7,94,493.6,114.2],"c":"ax","w":2.2},{"t":"circle","p":[485.7,120.3,10],"c":"ax"},{"t":"text","p":[485.7,124.8],"s":"H","c":"ax","size":11},{"t":"arrow","p":[483.8,104.1,510.4,83.5],"c":"force4","w":2.4,"head":8},{"t":"line","p":[540.3,94,566.4,114.2],"c":"ax","w":2.2},{"t":"circle","p":[574.3,120.3,10],"c":"ax"},{"t":"text","p":[574.3,124.8],"s":"H","c":"ax","size":11},{"t":"arrow","p":[576.2,104.1,549.6,83.5],"c":"force4","w":2.4,"head":8},{"t":"circle","p":[530,86,13],"c":"body"},{"t":"text","p":[530,90.5],"s":"O","c":"ax","size":12},{"t":"arrow","p":[530,156,530,106],"c":"force2","w":3,"head":10},{"t":"text","p":[530,172],"s":"H₂O bent","c":"ax","size":12},{"t":"text","p":[530,190],"s":"μ = 1.85 D","c":"force2","size":13},{"t":"text","p":[330,222],"s":"red arrows: bond dipoles, towards the negative end","c":"muted","size":11}]}
---
The dipoles of the bonds, in red, and their sum. In carbon dioxide and in boron trifluoride the dipoles cancel out by symmetry; in water the bent shape leaves a resultant dipole moment, in blue, directed towards the oxygen.
:::

## The dipole of a bond in water {#acqua}

The moment of water makes it possible to estimate that of each bond between oxygen and hydrogen. The two dipoles, of magnitude $\mu_{\mathrm{OH}}$, each form an angle of $52.25^\circ$ with the bisector. The components perpendicular to the bisector cancel out, the parallel ones add up:

$$\mu = 2\,\mu_{\mathrm{OH}}\cos 52.25^\circ ,$$

whence $\mu_{\mathrm{OH}} = 1.85/1.224 \simeq 1.51$ debyes. The value also includes the contribution of the lone pairs of the oxygen, which the additive calculation attributes to the bonds.

## Symmetry and outer atoms {#simmetria}

In all the symmetrical arrangements with identical outer atoms, the bond dipoles compensate one another: non-polar are boron trifluoride, trigonal, methane and carbon tetrachloride, tetrahedral, and sulfur hexafluoride, octahedral. If the outer atoms are different, the compensation is broken. Chloromethane has a moment of 1.89 debyes, dichloromethane 1.60, chloroform 1.04; carbon tetrachloride, symmetrical once more, goes back to zero.

Lone pairs can add to the bond dipoles or oppose them. Ammonia and nitrogen trifluoride have the same pyramidal shape. In ammonia nitrogen is more electronegative than hydrogen, the bond dipoles point towards the nitrogen, in the same sense as the contribution of the lone pair, and the moment is 1.47 debyes. In nitrogen trifluoride fluorine is more electronegative than nitrogen, the bond dipoles point the opposite way to the lone pair, and the moment falls to 0.23 debyes, although the bonds with fluorine are more polar than those with hydrogen.

## Acid rain {#pioggia}

A polar molecule dissolves better in water, itself polar, because the partial charges of the two molecules attract each other. In the outpost’s diary Lin has compared the Henry constants of the two gases, which measure how much gas dissolves for every bar of partial pressure. At 25 degrees sulfur dioxide dissolves at a rate of about 1.2 moles per litre per bar, carbon dioxide at about 0.034: a ratio of about 35. Part of the dissolved sulfur dioxide then reacts with the water itself and turns into sulfurous acid and, on oxidation, into sulfuric acid. The difference in solubility depends on more than polarity, because the reaction with water counts too; but polarity is the first step, and polarity is a consequence of shape.

## Hybrid orbitals {#ibridi}

The VSEPR model predicts shapes without saying anything about orbitals. Valence bond theory, by contrast, has to explain the same shapes with the overlap of atomic orbitals, and at once meets a difficulty. Carbon, with configuration $1s^2\,2s^2\,2p^2$, has two unpaired electrons in the $2p$ orbitals, perpendicular to each other: with them it would form two bonds at 90 degrees. Methane instead has four equivalent bonds at 109.5 degrees.

In 1931 Linus Pauling proposed the solution of hybridisation. The orbitals of one and the same atom can be combined with one another, as two waves are added, and the combinations are still orbitals of the atom. Combining the $2s$ orbital with the three $2p$ orbitals gives four equivalent $sp^3$ hybrids, pointing to the corners of a tetrahedron, each with a quarter $s$ character. By promoting an electron from the $2s$ orbital to a $2p$ orbital, carbon has four unpaired electrons, one per hybrid, and forms four sigma bonds; the energy of the promotion is more than repaid by the two extra bonds.

Combining the $s$ orbital with only two $p$ orbitals gives three $sp^2$ hybrids, in a plane at 120 degrees, and one perpendicular $p$ orbital is left, which in ethylene forms the pi bond. Combining the $s$ orbital with a single $p$ orbital gives two opposite $sp$ hybrids, at 180 degrees, and two $p$ orbitals are left, which in acetylene form the two pi bonds of the triple bond.

The hybridisation is chosen once the geometry is known, from the VSEPR model or from measurement: four groups correspond to $sp^3$ hybrids, even if some are lone pairs; three groups to $sp^2$ hybrids; two to $sp$ hybrids. For five and six groups, hybrids with $d$ orbitals were once used, which modern calculations have shown to be of little relevance.

## The s character {#carattere-s}

A hybrid can be written as $s + \sqrt{\lambda}\,p$, where $\lambda$ measures the weight of the $p$ orbitals; the fraction of $s$ character is $1/(1+\lambda)$. For two equivalent hybrids of the same atom, the condition that they be orthogonal links $\lambda$ to the angle $\theta$ between them by Coulson’s relation:

$$\cos\theta = -\frac{1}{\lambda} .$$

For $\lambda = 1$, 2 and 3 one recovers the angles of the $sp$, $sp^2$ and $sp^3$ hybrids. Applied to water, with $\theta = 104.5^\circ$, the relation gives $\lambda \simeq 4$: the bonding hybrids have about 20 per cent $s$ character, less than an $sp^3$ hybrid, and the lone pairs receive the rest. The full proof is worked out in a later module.

## Where the angles come from {#misure}

The angles and dipole moments quoted in this chapter come from measurements, which Lin knows well because she makes similar ones at the observatory. X-ray diffraction on a crystal reveals the distribution of the electrons and hence the position of the atoms in solid molecules. Electron diffraction in a gas gives the distances between all the pairs of atoms of isolated molecules. Rotational spectroscopy measures the frequencies of the microwaves absorbed by polar molecules as they rotate, which depend on their moments of inertia; comparing several isotopic versions of the same molecule gives lengths and angles with accuracies of fractions of a picometre and hundredths of a degree. The dipole moment itself is measured from the shift of the rotational lines in an electric field. The predictions of the model should always be compared with these numbers.

## Where the model goes wrong {#limiti}

At the outpost, along with the acidity, hydrogen sulfide is measured too, the gas smelling of rotten eggs that comes out of the fumaroles. Its molecule has the same Lewis structure as water, two bonds and two lone pairs, and the VSEPR model predicts for it an angle slightly smaller than that of water. The measured angle is instead 92.1 degrees. The same happens to phosphine, $\mathrm{PH_3}$, with 93.3 degrees against the 106.7 of ammonia; silane, $\mathrm{SiH_4}$, without lone pairs, stays tetrahedral.

The model predicts that a lone pair squeezes the angles a little; a decrease of some fifteen degrees is beyond it. The explanation requires orbitals. In the atoms of the third period the $3s$ and $3p$ orbitals are larger and more diffuse than those of the second, and the energy gained by hybridisation no longer compensates for the difference in energy between the $s$ and $p$ orbitals. Phosphorus and sulfur bind the hydrogens with almost pure $p$ orbitals, at about 90 degrees, and leave the $s$ orbital almost whole to the lone pairs. By Coulson’s relation, the angle of hydrogen sulfide corresponds to an $s$ character of the bonds of barely 3.5 per cent or so.

::: figura libro-idruri
{"w":660,"h":272,"items":[{"t":"axes","o":[90,236],"x":[470,""],"y":[170,""],"sx":170,"sy":6,"xt":[],"yt":[[5,"90"],[15,"100"],[25,"110"]]},{"t":"text","p":[52,40],"s":"bond angle (°)","c":"ax","size":12,"a":"start"},{"t":"line","p":[91,89.2,532,89.2],"c":"force3","w":1.2,"dash":true},{"t":"text","p":[532,83.2],"s":"tetrahedron","c":"force3","size":11,"a":"end"},{"t":"plot","o":[90,236],"sx":170,"sy":6,"pts":[[0.5,24.47],[1.4,21.67],[2.3,19.48]],"c":"force2","w":2.2},{"t":"plot","o":[90,236],"sx":170,"sy":6,"pts":[[0.5,24.47],[1.4,8.3],[2.3,7.1]],"c":"force","w":2.2},{"t":"circle","p":[175,89.2,5],"c":"force2"},{"t":"circle","p":[328,106,5],"c":"force2"},{"t":"circle","p":[481,119.1,5],"c":"force2"},{"t":"circle","p":[175,89.2,5],"c":"force"},{"t":"circle","p":[328,186.2,5],"c":"force"},{"t":"circle","p":[481,193.4,5],"c":"force"},{"t":"text","p":[175,77.2],"s":"CH₄ and SiH₄ 109.5°","c":"ax","size":11},{"t":"text","p":[328,128],"s":"NH₃  106.7°","c":"force2","size":11},{"t":"text","p":[328,206.2],"s":"PH₃  93.3°","c":"force","size":11},{"t":"text","p":[481,141.1],"s":"H₂O  104.5°","c":"force2","size":11},{"t":"text","p":[481,213.4],"s":"H₂S  92.1°","c":"force","size":11},{"t":"text","p":[175,256],"s":"0 lone pairs","c":"muted","size":11},{"t":"text","p":[328,256],"s":"1 lone pair","c":"muted","size":11},{"t":"text","p":[481,256],"s":"2 lone pairs","c":"muted","size":11},{"t":"text","p":[300,40],"s":"second period","c":"force2","size":12,"a":"start"},{"t":"text","p":[300,58],"s":"third period","c":"force","size":12,"a":"start"}]}
---
Bond angles of the hydrides of the second period, in blue, and of the third period, in yellow, as a function of the number of lone pairs on the central atom. For the second period the decrease is gradual; in the third the angle collapses close to $90^\circ$ as soon as a lone pair appears.
:::

## A consequence for the outpost {#conseguenza}

The shape of hydrogen sulfide has a practical consequence. With an angle close to 90 degrees and bonds of low polarity, because sulfur and hydrogen have similar electronegativities, the molecule has a dipole moment of barely 0.97 debyes, about half that of water, and dissolves in the rain much less than sulfur dioxide. Its fate in the atmosphere of {{pianeta}} is another: it slowly oxidises to sulfur dioxide, and only then does it end up in the rain.

## Questions {#esercizi}

::: esercizio Polar or non-polar [medio]
Establish which of these molecules are polar: $\mathrm{BF_3}$, $\mathrm{NF_3}$, $\mathrm{CH_2Cl_2}$, $\mathrm{XeF_4}$, $\mathrm{OCS}$.
>>> soluzione
Polar: $\mathrm{NF_3}$, pyramidal; $\mathrm{CH_2Cl_2}$, tetrahedral with different outer atoms; $\mathrm{OCS}$, linear with different ends. Non-polar: $\mathrm{BF_3}$, symmetrical trigonal, and $\mathrm{XeF_4}$, symmetrical square planar.
:::

::: esercizio The s character of phosphine [avanzato]
Use Coulson’s relation to calculate the $s$ character of the bonding orbitals of phosphine, with an angle of 93.3 degrees.
>>> soluzione
$\cos 93.3^\circ \simeq -0.0576$, so $\lambda \simeq 17.4$ and the $s$ character is $1/18.4 \approx 5.4$ per cent.
:::
