---
id: m03
titolo: Charges, radii and properties
sottotitolo: How the charge and size of the ions decide the energy of a crystal, why magnesium forms MgCl₂, where the properties of salts come from and where the ionic bond shades into the covalent one
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:miniera
concetti: charge and radius of ions; Madelung constant and Born-Landé equation; lattice energy; stoichiometry of ionic compounds; properties of ionic compounds; conductivity of molten salts and solutions; ionic character and electronegativity difference
fonti: M. Born, A. Landé, Über die Berechnung der Kompressibilität regulärer Kristalle aus der Gittertheorie, Verhandlungen der Deutschen Physikalischen Gesellschaft 20 (1918) 210-216; E. Madelung, Das elektrische Feld in Systemen von regelmäßig angeordneten Punktladungen, Physikalische Zeitschrift 19 (1918) 524-532; L. Pauling, The Nature of the Chemical Bond, 3rd edition, Cornell University Press, 1960, chapters 3 and 13; Book of the galaxy, chapter “Ionic bonding and electrostatic interactions”, sections from “Charge and size of the ions” to “Between ionic and covalent bonding”
---
## In the salt mine {#miniera}

The mine of {{colonia}} goes down some fifty metres into the salt layers of the ancient sea bed. The tunnels have walls of grey and pinkish rock salt, crossed by darker bands of sylvite and thin levels of gypsum. In a niche dug into the salt, the mine laboratory keeps in glass jars the salts that are extracted or produced there: fluorides, chlorides, bromides, iodides, oxides. Zainab Mansour uses them for a question the miners often ask her: why do some salts melt at six hundred degrees and others at almost three thousand? Why do some dissolve in water and others not? The answers come from Coulomb’s law applied to the crystal.

## Coulomb’s law in the crystal {#tendenze}

The energy of attraction between two ions grows with the product of the charges and decreases with the distance between the centres, that is, with the sum of the radii of the cation and the anion. For a set of crystals with the same structure one therefore expects

$$U \propto \frac{|z_+ z_-|}{r_+ + r_-}.$$

The data confirm the prediction. Among the sodium halides, from the fluoride, with the ion $\mathrm{F^-}$ of 133 picometres, to the iodide, with the ion $\mathrm{I^-}$ of 220, the lattice energy falls from 928 to 703 kilojoules per mole, and the melting temperature from 993 to 661 degrees. Among the alkali chlorides, from lithium to sodium to potassium, the energy falls from 861 to 787 and to 718. The effect of the charge is even stronger: going from singly to doubly charged ions the numerator is multiplied by four, and magnesium oxide has a lattice energy of about 3790 kilojoules per mole and a melting temperature of about 2800 degrees. It is the material with which the mine lines the furnace where the salts for electrolysis are melted.

::: figura libro-tendenze
{"w":640,"h":275,"items":[{"t":"text","p":[320,22],"s":"lattice energy from the Born–Haber cycle (kJ/mol)","c":"ax","size":12},{"t":"text","p":[70,58],"s":"NaF","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,44,389.6,22],"c":"force2","r":1},{"t":"text","p":[473.6,60],"s":"928","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,60],"s":"melts at 993 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,92],"s":"NaCl","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,78,330.7,22],"c":"force2","r":1},{"t":"text","p":[414.7,94],"s":"787","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,94],"s":"melts at 801 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,126],"s":"NaBr","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,112,315.7,22],"c":"force2","r":1},{"t":"text","p":[399.7,128],"s":"752","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,128],"s":"melts at 747 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,160],"s":"NaI","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,146,295.1,22],"c":"force2","r":1},{"t":"text","p":[379.1,162],"s":"703","c":"ax","size":11,"a":"start"},{"t":"text","p":[620,162],"s":"melts at 661 °C","c":"muted","size":11,"a":"end"},{"t":"text","p":[70,194],"s":"KCl","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,180,301.5,22],"c":"force2","r":1},{"t":"text","p":[385.5,196],"s":"718","c":"ax","size":11,"a":"start"},{"t":"text","p":[70,228],"s":"LiCl","c":"ax","size":12,"a":"end"},{"t":"rect","p":[78,214,361.7,22],"c":"force2","r":1},{"t":"text","p":[445.7,230],"s":"861","c":"ax","size":11,"a":"start"},{"t":"text","p":[320,262],"s":"MgO, with doubly charged ions: about 3790 kJ/mol","c":"force4","size":12}]}
---
Lattice energies of some alkali halides, calculated with Born–Haber cycles, and melting temperatures of the sodium halides. Going down from the fluoride to the iodide the anion becomes larger and the lattice energy decreases; the same happens for the cations from lithium to potassium.
:::

## The Madelung constant {#madelung}

The calculation can be made quantitative. In the crystal every ion interacts with all the others: the six neighbours of opposite charge attract it, the twelve of the same charge at the next distance repel it, then eight of opposite charge, and so on. Adding up all the contributions for the rock salt structure gives the energy of a pair of ions multiplied by a geometrical factor, the Madelung constant, which is 1.7476. Erwin Madelung published the method for calculating it in 1918. Adding a short-range repulsion that grows as $1/r^n$, Max Born and Alfred Landé obtained

$$U = \frac{N_A M |z_+ z_-| e^2}{4\pi\varepsilon_0 r_0}\left(1 - \frac1n\right),$$

where $r_0$ is the distance between neighbouring ions and $n$, the Born exponent, is about 8 for rock salt. With $r_0 = 282$ picometres, and with the product of the constants $N_A e^2/(4\pi\varepsilon_0)$ equal to $1.389\cdot10^{5}$ kilojoule picometres per mole, the result is about 753 kilojoules per mole. The Born–Haber cycle gives 787: the model, which treats the ions as point charges with a rigid shell, is wrong by only four per cent. The agreement confirms that the bond in rock salt is essentially electrostatic; the small difference comes from neglected contributions, such as the weak attractions between the electron clouds.

## Why magnesium forms MgCl₂ {#stechiometria}

The Born–Haber cycle also explains why each metal forms ions of a precise charge. Magnesium could in principle give up a single electron and form $\mathrm{MgCl}$, with $\mathrm{Mg^+}$ ions in a lattice similar to that of rock salt. For the real chloride, $\mathrm{MgCl_2}$, the cycle gives a lattice energy of about 2523 kilojoules per mole: the ion $\mathrm{Mg^{2+}}$, small and doubly charged, binds its chloride ions much more strongly than a singly charged ion. For the hypothetical $\mathrm{MgCl}$ one can estimate a lattice energy similar to that of rock salt, about 760 kilojoules per mole, and an enthalpy of formation of about $-102$ kilojoules per mole.

The hypothetical compound would therefore be stable with respect to the elements, and unstable with respect to the transformation $2\,\mathrm{MgCl} \rightarrow \mathrm{Mg} + \mathrm{MgCl_2}$, which would release about 437 kilojoules. Any $\mathrm{MgCl}$ that formed would turn at once into metallic magnesium and magnesium chloride. The same balance explains why aluminium forms $\mathrm{Al^{3+}}$ and no alkali metal forms doubly charged ions: the preferred charge is the highest that can be reached without touching the core, because up to that point the increase in lattice energy exceeds the cost of the extra ionisations.

## The properties of salts {#proprieta}

The macroscopic properties of ionic compounds follow from the lattice. Melting temperatures are high, because melting the crystal means overcoming intense attractions between a very large number of ions. The crystals are hard and brittle: they resist deformation, and a blow that makes one layer of ions slide over another by even half a step brings ions of the same charge face to face, and the repulsion splits the crystal. In the solid the ions are fixed and the crystal is an insulator; molten or dissolved in water it conducts current, because the ions become mobile, and for this reason solutions of salts are called electrolytes. Many salts dissolve in water, because water molecules, being polar, surround the ions and make up for their mutual attraction; others, with very high lattice energies, such as magnesium oxide or calcium phosphate, are poorly soluble.

On the planet solubility has a practical side. The colony’s water is carefully distilled or recovered, and every kilogram of brine needed to dissolve and recrystallise salts costs energy. For this reason Zainab Mansour chooses the purification processes by looking at the solubility curves of the salts, as the case of separating sylvite tells.

## A balance almost level {#scioglimento}

The dissolving of a salt in water is in its turn an energy balance. To separate the ions of the crystal the lattice energy must be spent; the ions released are surrounded by water molecules and give back the hydration energy. For sodium chloride the two quantities are almost equal, both around eight hundred kilojoules per mole, and the difference is only a few kilojoules: on dissolving the salt the solution cools very slightly. For other salts the balance tips one way or the other, and anyone who has dissolved anhydrous calcium chloride in water knows that the solution warms up. The sign of the balance is not enough by itself to decide solubility, because the disorder produced by the dissolving counts too; but it explains why the oxides of doubly or triply charged metals, with enormous lattice energies, remain almost insoluble.

## Polyatomic ions in the crystal {#poliatomici}

The same rules hold for salts with polyatomic ions, with one more detail. The carbonates of the group 2 metals, when heated, decompose into oxide and carbon dioxide, and the decomposition temperature rises going down the group: magnesium carbonate decomposes at a few hundred degrees, barium carbonate at over a thousand. The magnesium ion, small and highly charged, forms with the oxide ion a lattice much more stable than the one it forms with the large carbonate ion, and the reaction towards the oxide is favoured; for the barium ion, which is large, the difference between the two lattices is smaller. On the planet, where the partial pressure of carbon dioxide is some forty times higher than on Earth, the decompositions require slightly higher temperatures.

## Between ionic and covalent {#carattere}

The complete transfer of electrons is a limiting case. When an atom of low electronegativity binds to one of high electronegativity, the electron pair is shifted almost entirely towards the second, and the bond is ionic. When the electronegativities are similar, the electrons are shared almost equally, and the bond is covalent. Between the two extremes there is a continuous range of polar covalent bonds. Linus Pauling proposed estimating the ionic character of a bond from the difference in electronegativity with the empirical expression

$$\text{ionic character} \simeq 1 - e^{-(\Delta\chi)^2/4}.$$

For sodium chloride, with a difference of 2.23, it gives about 71 per cent; for potassium fluoride, with 3.16, about 92; for gaseous hydrogen chloride, with 0.96, about 21. The practical rule regards as mainly ionic the bonds with a difference greater than about 1.7. The thresholds are conventional, and it is best to look above all at the properties: a compound that melts at high temperature and conducts in the molten state behaves as an ionic compound.

## Exercises {#esercizi}

::: esercizio In order of melting [base]
Arrange in order of increasing predicted melting temperature $\mathrm{KCl}$, $\mathrm{NaCl}$, $\mathrm{MgO}$ and $\mathrm{NaF}$, justifying the order with charges and radii.
>>> soluzione
$\mathrm{KCl} < \mathrm{NaCl} < \mathrm{NaF} < \mathrm{MgO}$: for equal charge, smaller ions give greater lattice energies; magnesium oxide, with double charges, exceeds them all.
:::

::: esercizio Born and Landé for sodium fluoride [avanzato]
Sodium fluoride has the structure of rock salt, a distance between neighbouring ions of 231 picometres and a Born exponent of about 7. Estimate the lattice energy with the Born–Landé equation and compare it with the value from the cycle, 928.
>>> soluzione
$U \approx 1.389\cdot10^{5} \times 1.7476/231 \times 6/7 \approx 901$ kilojoules per mole, about 3 per cent less than the value from the cycle.
:::

::: esercizio Ionic character [medio]
Estimate the ionic character of the bond in magnesium fluoride, with electronegativity 1.31 for magnesium and 3.98 for fluorine, and in a bond between aluminium, 1.61, and chlorine, 3.16.
>>> soluzione
For magnesium fluoride $\Delta\chi = 2.67$ and about 83 per cent; for aluminium and chlorine $\Delta\chi = 1.55$ and about 45 per cent: a more covalent bond, and indeed aluminium chloride sublimes at about 180 degrees.
:::
