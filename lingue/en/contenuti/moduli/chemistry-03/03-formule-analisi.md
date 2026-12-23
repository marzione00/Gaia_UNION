---
id: m03
titolo: Formulas from analyses
sottotitolo: Percentage composition, empirical formula, combustion analysis and molecular formula of a residue found in the ice, with a hydrate as a second example
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: percentage composition; empirical formula; molecular formula; elemental analysis by combustion; hydrates and water of crystallisation; molar mass; significant figures in molar calculations
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Brooks/Cole, 2014, chapters on gravimetric analysis and on elemental analysis; J. M. Hollis, F. J. Lovas, P. R. Jewell, Interstellar glycolaldehyde. The first sugar, The Astrophysical Journal 540 (2000) L107-L110; Book of the galaxy, chapter “The mole and the amount of substance”, paragraphs “Percentage composition”, “From composition to empirical formula”, “Elemental analysis by combustion” and “Hydrates and analysis by heating”
c-mc: 7.333*12.011/44.009
c-mh: 3.002*2.016/18.015
c-mo: 5.000-mc-mh
c-nc: mc/12.011
c-nh: mh/1.008
c-no: mo/15.999
c-pc: mc/5*100
c-ph: mh/5*100
c-po: mo/5*100
c-me: 12.011+2*1.008+15.999
c-k: 60.05/me
c-mg: 40.078+32.06+4*15.999+2*18.015
c-pw: 2*18.015/mg*100
c-pca: 40.078/mg*100
c-nw: 0.2093/18.015
c-ns: 0.7907/136.14
c-x: nw/ns
---
## The residue in the crater {#residuo}

When the ice from a new working face, in the southernmost crater, was melted in the plant at {{colonia}}, a thin white layer remained at the bottom of the filters, different from the usual regolith dust. Bastien Leclerc, the colony’s analytical chemist, collected a few milligrams of it and took it to the small laboratory beside the observatory, where the elemental analyser and the mass spectrometer are kept. The question is clear: what substance is it? The road to the answer goes through the moles, and it is the one chemists have followed for two centuries to establish the formula of a new compound. The method Bastien uses was developed in the first half of the nineteenth century, when Justus von Liebig built a glass apparatus with five bulbs to collect the carbon dioxide produced by burning organic compounds; modern analysers have automated it and brought it down to a few milligrams of sample, without changing its principle.

## Percentage composition {#composizione}

The percentage composition of a compound is the fraction of its mass due to each element, expressed as a percentage. If the formula is known, it is calculated from the molar mass: for water, with molar mass 18.015 grams per mole, hydrogen contributes $2 \times 1.008 = 2.016$ grams, that is, 11.19%, and oxygen 15.999 grams, 88.81%. The reverse path is the one that interests Bastien: working back from the measured composition to the formula.

The reasoning rests on a simple observation. The percentages by mass say how many grams of each element there are in a hundred grams of compound; dividing by the molar masses of the elements gives the moles of atoms; the ratio between the moles is the ratio between the atoms in the formula. So only two ingredients are needed: the masses of the elements in a sample and their molar masses.

::: figura libro-procedura
{"w":600,"h":250,"items":[{"t":"rect","p":[20,30,170,56],"c":"body","s":"percentages by mass","size":13},{"t":"rect","p":[215,30,170,56],"c":"body","s":"grams in 100 g","size":13},{"t":"rect","p":[410,30,170,56],"c":"body","s":"moles: m / M","size":13},{"t":"rect","p":[410,150,170,56],"c":"body","s":"divide by the smallest","size":13},{"t":"rect","p":[215,150,170,56],"c":"body","s":"small integers","size":13},{"t":"rect","p":[20,150,170,56],"c":"body","s":"empirical formula","size":14},{"t":"arrow","p":[191,58,214,58],"c":"force","w":2.2,"head":9},{"t":"arrow","p":[386,58,409,58],"c":"force","w":2.2,"head":9},{"t":"arrow","p":[495,87,495,149],"c":"force","w":2.2,"head":9},{"t":"arrow","p":[409,178,386,178],"c":"force","w":2.2,"head":9},{"t":"arrow","p":[214,178,191,178],"c":"force","w":2.2,"head":9},{"t":"text","p":[300,232],"s":"× 2, 3, 4… if fractions such as 1.5 or 1.33 appear","c":"muted","size":12}]}
---
The procedure for deriving the empirical formula from the percentage composition by mass. The decisive step is the division by the molar mass of each element, which transforms grams into moles of atoms.
:::

## Combustion analysis {#combustione}

For a compound containing carbon, hydrogen and possibly oxygen, the masses of the elements are measured by burning it. The sample is weighed on a microbalance and burnt in a stream of pure oxygen, at high temperature. All the carbon becomes carbon dioxide and all the hydrogen becomes water; the two products are absorbed in two separate traps, or measured with detectors, and weighed. The oxygen of the sample cannot be measured this way, because it mixes with the oxygen of the combustion: it is obtained by difference.

Bastien burns 5.000 milligrams of the residue and obtains 7.333 milligrams of carbon dioxide and 3.002 milligrams of water. Every mole of carbon dioxide, of mass 44.009 grams, contains one mole of carbon atoms, of 12.011 grams; the carbon in the sample is therefore

$$m_C = 7.333 \times \frac{12.011}{44.009} \approx {{mc|4}}\un{mg} .$$

In the same way every mole of water contains two moles of hydrogen atoms, and the hydrogen in the sample is $3.002 \times 2.016/18.015 \approx {{mh|4}}$ milligrams. By difference, the oxygen is {{mo|4}} milligrams. The percentage composition comes out as {{pc|2}}% carbon, {{ph|2}}% hydrogen and {{po|2}}% oxygen.

::: figura libro-combustione
{"w":640,"h":210,"items":[{"t":"arrow","p":[8,100,58,100],"c":"force2","w":2.4,"s":"O₂","v":false,"i":false,"at":"mid","off":[0,-12],"size":13},{"t":"rect","p":[60,70,170,60],"c":"muted","s":"sample in furnace","size":13,"r":6},{"t":"line","p":[230,100,285,100],"c":"ax","w":3},{"t":"rect","p":[285,70,130,60],"c":"body","s":"absorbs H₂O","size":13},{"t":"line","p":[415,100,460,100],"c":"ax","w":3},{"t":"rect","p":[460,70,130,60],"c":"body","s":"absorbs CO₂","size":13},{"t":"arrow","p":[590,100,632,100],"c":"muted","w":2},{"t":"text","p":[145,160],"s":"C → CO₂ ; H → H₂O","c":"ax","size":12},{"t":"text","p":[350,160],"s":"increase in mass:","c":"muted","size":12},{"t":"text","p":[350,178],"s":"hydrogen of the sample","c":"muted","size":12},{"t":"text","p":[525,160],"s":"increase in mass:","c":"muted","size":12},{"t":"text","p":[525,178],"s":"carbon of the sample","c":"muted","size":12}]}
---
Diagram of a combustion analysis. The water absorber comes before the carbon dioxide one, because the reagent that retains $\mathrm{CO_2}$ also retains water and would falsify the measurement.
:::

## The empirical formula {#minima}

Dividing the masses by the molar masses gives the moles of atoms: {{nc|5}} millimoles of carbon, {{nh|5}} of hydrogen and {{no|5}} of oxygen. To find the ratio between whole numbers, everything is divided by the smallest of the three:

$$\mathrm{C} : \mathrm{H} : \mathrm{O} \approx 1.00 : 2.00 : 1.00 .$$

The empirical formula, which gives the simplest ratio between the atoms, is $\mathrm{CH_2O}$. The ratio has come out almost exactly whole, and it is worth asking how nearly. The masses of the combustion products are known to four significant figures, and the ratios turn out to be whole to within a few thousandths: enough to rule out ratios such as 1 : 2.1 : 1. When a ratio comes out instead as, for example, 1.50 or 1.33, rounding is wrong: everything is multiplied by two or by three, because the empirical formula must contain whole numbers, and $\mathrm{C_2H_3}$ is not the same thing as $\mathrm{CH_2}$.

## The molecular formula {#molecolare}

The empirical formula gives the ratio between the atoms and is silent about their number in the molecule. Many different substances have the empirical formula $\mathrm{CH_2O}$: formaldehyde, $\mathrm{CH_2O}$, acetic acid, $\mathrm{C_2H_4O_2}$, lactic acid, $\mathrm{C_3H_6O_3}$, glucose, $\mathrm{C_6H_{12}O_6}$. To choose among them the molar mass is needed, which Bastien measures with the mass spectrometer: the residue gives a molecular ion at 60 units. The mass of the empirical formula is {{me|2}} grams per mole, and the ratio between the two masses is about {{k|2}}. The molecular formula therefore contains two units of the empirical formula: $\mathrm{C_2H_4O_2}$.

Bastien has not finished yet. The formula $\mathrm{C_2H_4O_2}$ corresponds to at least three known substances, with the same atoms arranged differently: acetic acid, methyl formate and glycolaldehyde, a simple sugar. Compounds with the same molecular formula and a different structure are called isomers, and elemental analysis alone does not tell them apart. Recognising them takes other measurements, such as the infrared spectrum, which reveals the groups of atoms present, or the way the molecular ion breaks up in the spectrometer. Glycolaldehyde would be an interesting discovery: it has been observed in interstellar clouds and in comets, and is considered one of the possible ingredients of the chemistry that comes before life.

## How an analysis is checked {#controllo-analisi}

An elemental analysis can go wrong for many reasons: a damp sample, which adds hydrogen and oxygen; incomplete combustion, which leaves carbon unoxidised; a trap that does not absorb all the water. Bastien uses three checks. Before each series he analyses a pure reference compound, whose composition he knows, and verifies that the instrument finds it again to within a few tenths of a percentage point. Then he checks that the sample has been dried to constant mass. Finally, when the oxygen is obtained by difference, he looks at the result with suspicion: all the errors on the masses of carbon and hydrogen end up in the oxygen, which is thus the least reliable datum in the series.

A fourth check comes from the formula itself. A molecular formula must obey certain valence rules: in a compound of carbon, hydrogen and oxygen the number of hydrogen atoms is always even, and a formula such as $\mathrm{C_2H_5O_2}$ would point to an error in the analysis or to an unstable radical, improbable in a residue preserved for millions of years in the ice.

## Formulas without molecules {#formule-ioniche}

For ionic compounds, such as salts, and for many minerals, the formula does not describe a molecule, because the solid is a continuous lattice of ions. The formula then gives the ratio between the ions, that is, the formula unit: $\mathrm{NaCl}$ says that the crystal holds as many sodium ions as chloride ions. The molar mass refers to a mole of formula units, and the reasoning on moles stays the same.

Some minerals have a variable composition, because ions of similar size and charge replace one another in the lattice. The olivine of basalts is written $\mathrm{(Mg,Fe)_2SiO_4}$: the two metal sites are occupied by magnesium or iron in proportions that vary from one crystal to another. For a mineral of this kind the analysis gives a formula with fractional subscripts, such as $\mathrm{Mg_{1,8}Fe_{0,2}SiO_4}$, and the fraction correctly describes a solid solution, in which the ratio between magnesium and iron can take any value within a range.

## Hydrates {#idrati}

Among the residues in the filters Bastien also finds transparent crystals, which he recognises as gypsum, hydrated calcium sulfate. Many salts crystallise from water keeping in the lattice a fixed number of water molecules per formula unit, written after a dot: gypsum is $\mathrm{CaSO_4\cdot 2H_2O}$. The water of crystallisation is part of the molar mass, {{mg|2}} grams per mole, and makes up {{pw|2}}% of it.

The number of water molecules is determined by heating the crystal until the water is driven off and weighing before and after. One gram of crystals loses 0.2093 grams; 0.7907 grams of anhydrous calcium sulfate remain, with molar mass 136.14 grams per mole. The moles of water lost are {{nw|5}}, those of sulfate {{ns|5}}, and their ratio is {{x|2}}: two water molecules per formula unit, as expected for gypsum. Bastien repeats the measurement on two more samples and obtains ratios of 1.98 and 2.01: the deviations from two are of the order of the uncertainty of the weighings, and the formula remains that of gypsum. Heating too gently would have left part of the water in the crystal, heating too strongly could have decomposed the sulfate; for this reason the temperature and duration of the heating are fixed by the procedures. On {{pianeta}} gypsum is a precious clue, because it forms only in the presence of liquid water: in a distant past, the crater held salt water.

## Check questions {#controllo}

::: esercizio A non-integer ratio [medio]
An analysis gives moles of carbon and hydrogen in the ratio 1 : 1.33. Which empirical formula should be written, and why would rounding to 1 : 1 be a mistake?
>>> soluzione
A ratio of 1.33 corresponds to 4/3: multiplying by three gives 3 : 4, that is, $\mathrm{C_3H_4}$. Rounding to 1 : 1 would introduce an error of 25% on the hydrogen, far greater than the uncertainty of an elemental analysis.
:::

::: esercizio Glucose [base]
What mass of carbon dioxide and of water is obtained by completely burning 5.000 milligrams of glucose?
>>> soluzione
Glucose has the same percentage composition as Bastien’s residue, because it has the same empirical formula. The result is therefore 7.329 milligrams of carbon dioxide and 3.000 milligrams of water, the values of the residue within the uncertainty of the measurement: combustion alone does not distinguish substances with the same empirical formula.
:::
