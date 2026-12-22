---
unit: chemistry-03
titolo: The mole and the amount of substance
sottotitolo: Counting particles by weighing matter
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §2-7, 2-8, 3-2, 3-3
---

## Before you start {#apertura}

In the kitchen of the orbital station the cook works with a balance: grams of flour, grams of salt, grams of water. In the laboratory next door, a chemist prepares the hydrogen and the oxygen for the fuel cells that power the modules. Her recipe is written in another language: two molecules of hydrogen for each molecule of oxygen. Molecules, however, are too small to be seen and too numerous to be counted one by one, and on the station, as in every laboratory, the only reliable instrument for measuring out the reactants remains the balance. A bridge is needed between the number of particles, which decides how a reaction proceeds, and mass, which we know how to measure.

That bridge is the **mole**, the unit of measurement of the amount of substance. This chapter builds it step by step: where it comes from, what it counts, why its value was chosen as it was, how we pass from mass to number of particles and back, how the amount of each element is read in a chemical formula and, conversely, how a formula is derived from the results of an analysis.

::: obiettivi
- distinguish mass, amount of substance and number of elementary entities;
- state the definition of the mole in force since 2019 and the role of the Avogadro constant;
- calculate the molar mass of elements, molecules, ionic compounds and hydrates;
- convert between mass, amount of substance and number of particles, checking the units;
- calculate the percentage composition by mass of a compound;
- derive the empirical formula and the molecular formula from composition data and from a combustion analysis;
- estimate orders of magnitude and recognise the most frequent errors.
:::

The chapter assumes the ideas of atom, mass number and isotope from the chapter [Atoms, isotopes and average mass](unit:chemistry-02), and the careful use of units and significant figures from the chapter [Measurements, units and uncertainty](unit:physics-01). The mole will be the main tool of [Stoichiometry and limiting reactant](unit:chemistry-14), of [Solutions and concentration](unit:chemistry-12) and of [Gases and the gaseous state](unit:chemistry-10).

## Counting by weighing {#contare}

A bank that has to count thousands of one-euro coins does not count them one by one. It puts them on a balance: knowing that each coin has a mass of $7.5\un{g}$, a bag of $3.75\un{kg}$ contains $3750/7.5=500$ of them. The method works on two conditions: all the coins must have the same mass, or at least the same average mass, and the mass of one coin must be known.

Chemistry faces the same problem on an enormously smaller scale. In a gram of water there are about $3\times10^{22}$ molecules: even counting a billion of them per second, it would take a million years to finish. Counting by weighing is the only practicable way, and it requires the same two pieces of information as the bank. The first is the mass of each particle, or at least the average mass; the second is a counting unit suited to such large numbers.

For common objects we have always used counting units: a dozen is twelve objects, a ream five hundred sheets. No one confuses a dozen eggs with a dozen watermelons: the number is the same, the mass very different. The mole is a counting unit of the same type, with a much larger number. A mole of carbon atoms and a mole of sugar molecules contain the same number of entities; their masses are in the same ratio as the masses of the single entities.

::: quotidiano Counting screws with a balance
In a hardware warehouse screws are sold by weight. The storekeeper weighs a sample packet of a hundred screws, obtains $236\un{g}$, and from then on weighs the packets instead of counting them: $1.18\un{kg}$ of screws correspond to about five hundred pieces. The chemist does the same thing, with one important difference: the reference mass for atoms and molecules has been measured once and for all and is collected in the tables of atomic masses.
:::

The rest of the chapter develops this idea in three steps. First we must establish how the masses of different atoms are compared: this is the scale of relative atomic masses. Then we need the counting unit: the mole, with the Avogadro constant. Finally the two come together in the molar mass, which makes it possible to pass from the balance to the number of particles with a single division.

## From relative masses to the Avogadro constant {#storia}

At the beginning of the nineteenth century chemistry already had an important experimental regularity: elements combine in fixed mass ratios, and when two elements form several compounds, the masses of one that combine with a fixed mass of the other are in ratios of small whole numbers. John Dalton interpreted these laws with the atomic hypothesis: every element is made of atoms that are all equal, and a compound is made of atoms of different elements joined in fixed ratios. From this hypothesis followed a precise programme of work: to measure the **relative masses** of atoms, that is, how many times heavier one atom is than another.

The programme immediately ran into a difficulty. To derive the relative mass of an atom from the masses that combine we must know the formula of the compound, and to know the formula we need the relative masses. Dalton, for example, assigned to water the simplest possible formula, one atom of hydrogen and one of oxygen, and obtained for oxygen a relative mass about half the correct one.

In 1811 Amedeo Avogadro proposed a way out: equal volumes of different gases, at the same temperature and the same pressure, contain the same number of molecules, and the molecules of elementary gases such as hydrogen and oxygen can be made of two atoms. With this hypothesis the ratios between the volumes of the gases that react become ratios between numbers of molecules, and the formula of water turns out to be $\mathrm{H_2O}$. The idea remained almost ignored for half a century. In 1858 Stanislao Cannizzaro took it up again in a summary of his lectures in Genoa and used it to build a consistent table of atomic masses; at the Karlsruhe congress of 1860 Cannizzaro’s pamphlet convinced many chemists, and modern atomic masses derive from that work.

One question remained open: how many molecules are there really in a given amount of gas? In 1865 Josef Loschmidt obtained the first estimate, using the kinetic theory of gases and measurements of viscosity. The value was approximate, but for the first time the order of magnitude was known. At the end of the nineteenth century Wilhelm Ostwald introduced the term *Mol*, short for molecule, to indicate the amount of substance whose mass in grams is numerically equal to the relative molecular mass. In 1909 Jean Perrin, after measuring the number of molecules in a mole in many independent ways and obtaining concordant values, proposed calling it Avogadro’s number. That agreement between different methods was one of the decisive proofs of the real existence of atoms and molecules.

::: figura linea-tempo
{"w":620,"h":220,"items":[{"t":"line","p":[30,110,600,110],"c":"ax","w":2},{"t":"line","p":[57,103,57,117],"c":"ax","w":2},{"t":"text","p":[57,92],"s":"1811","c":"force","size":13},{"t":"text","p":[57,74],"s":"Avogadro","c":"ax","size":12},{"t":"line","p":[172,103,172,117],"c":"ax","w":2},{"t":"text","p":[172,92],"s":"1858","c":"force","size":13},{"t":"text","p":[172,74],"s":"Cannizzaro","c":"ax","size":12},{"t":"line","p":[189,103,189,117],"c":"ax","w":2},{"t":"text","p":[189,136],"s":"1865","c":"force","size":13},{"t":"text","p":[189,154],"s":"Loschmidt","c":"ax","size":12},{"t":"line","p":[262,103,262,117],"c":"ax","w":2},{"t":"text","p":[262,92],"s":"late 1800s","c":"force","size":13},{"t":"text","p":[262,74],"s":"Ostwald, “Mol”","c":"ax","size":12},{"t":"line","p":[296,103,296,117],"c":"ax","w":2},{"t":"text","p":[296,136],"s":"1909","c":"force","size":13},{"t":"text","p":[296,154],"s":"Perrin","c":"ax","size":12},{"t":"line","p":[448,103,448,117],"c":"ax","w":2},{"t":"text","p":[448,92],"s":"1971","c":"force","size":13},{"t":"text","p":[448,74],"s":"the mole enters the SI","c":"ax","size":12},{"t":"line","p":[565,103,565,117],"c":"ax","w":2},{"t":"text","p":[600,136],"s":"2019","c":"force","size":13,"a":"end"},{"t":"text","p":[600,154],"s":"constant fixed","c":"ax","size":12,"a":"end"},{"t":"text","p":[30,200],"s":"1800","c":"muted","size":11,"a":"start"},{"t":"text","p":[600,200],"s":"2025","c":"muted","size":11,"a":"end"}]}
---
The main stages in the history of the mole, on a linear time scale from 1800 to 2025.
:::

In 1971 the fourteenth General Conference on Weights and Measures introduced the mole as the seventh base unit of the International System, defining it as the amount of substance that contains as many elementary entities as there are atoms in $0.012\un{kg}$ of carbon-12. With this definition the molar mass of carbon-12 was exactly $12\un{g/mol}$, and Avogadro’s number was a quantity to be measured. Since 20 May 2019 the situation has been reversed: the number is fixed by definition and the molar mass of carbon-12 becomes a measured quantity, equal to $12\un{g/mol}$ to within one part in a billion. The section [The mole and the Avogadro constant](#mole) explains what changes in practice.

## Relative atomic mass and the dalton {#massa-atomica}

The masses of atoms are extremely small: a carbon-12 atom has a mass of about $2\times10^{-26}\un{kg}$. Expressing them in kilograms is inconvenient, and for chemical calculations what is needed above all is their ratio. For this reason a unit of mass tailored to atoms is used.

::: definizione Atomic mass unit
The **unified atomic mass unit**, symbol $\mathrm{u}$, also called the **dalton** (symbol $\mathrm{Da}$), is one twelfth of the mass of a carbon-12 atom in its ground state and at rest:
$$1\un{u}=\frac{m(^{12}\mathrm{C})}{12}=1.660{,}539{,}068\,92(52)\times10^{-27}\un{kg}.$$
The value in kilograms is the one recommended by CODATA in 2022; the figures in brackets indicate the uncertainty in the last figures.
:::

The **relative atomic mass** of an atom, $A_r$, is the ratio between its mass and the unit $\mathrm{u}$: it is a pure number. The carbon-12 atom has $A_r=12$ exactly; the hydrogen-1 atom has $A_r\simeq1.007\,83$; oxygen-16 has $A_r\simeq15.994\,91$. The relative atomic masses of nuclides are close to the mass number, without coinciding with it, for two reasons: protons and neutrons have masses slightly different from $1\un{u}$, and the binding energy of the nucleus, through the relation $E=mc^2$, reduces the mass of the atom with respect to the sum of the masses of its constituents.

A natural sample of an element contains in general several isotopes. Chlorine, for example, is made up of about $75.76\%$ atoms of chlorine-35, with $A_r=34.969$, and of about $24.24\%$ atoms of chlorine-37, with $A_r=36.966$. In a chemical reaction the two isotopes behave in almost the same way, and the balance always weighs the mixture. The useful value is therefore the average weighted with the abundances:

$$\bar A_r(\mathrm{Cl})=0.7576\cdot34.969+0.2424\cdot36.966\simeq35.45.$$

::: figura cloro
{"w":560,"h":270,"items":[{"t":"axes","o":[80,225],"x":[470,"relative atomic mass"],"y":[190,"abundance (%)"],"sx":90,"sy":2,"xt":[[1,"35"],[2,"36"],[3,"37"]],"yt":[[25,"25"],[50,"50"],[75,"75"]]},{"t":"rect","p":[158.2,73.5,18,151.5],"c":"force2","r":1},{"t":"rect","p":[337.9,176.5,18,48.5],"c":"force2","r":1},{"t":"text","p":[167,64],"s":"chlorine-35: 75.76%","c":"force2","size":12},{"t":"text","p":[347,167],"s":"chlorine-37: 24.24%","c":"force2","size":12},{"t":"line","p":[210.8,225,210.8,100],"c":"force","dash":true,"w":2},{"t":"text","p":[217,104],"s":"average 35.45","c":"force","size":13,"a":"start"}]}
---
The isotopes of chlorine and their abundances in a typical terrestrial sample. The average atomic mass, $35.45$, falls between the two isotopes, closer to chlorine-35, which is the more abundant; no single chlorine atom has that mass.
:::

The average values for terrestrial samples are published by IUPAC’s Commission on Isotopic Abundances and Atomic Weights (CIAAW) as **standard atomic weights**. For some elements the isotopic composition varies slightly according to the origin of the sample, and the commission gives an interval; for ordinary calculations abridged values are used, rounded so as to cover that variability. In this chapter we shall use the values of the following table, with $1.008$ for hydrogen.

| Element | Symbol | Abridged standard atomic weight |
|---|---|---|
| hydrogen | H | $1.0080$ |
| carbon | C | $12.011$ |
| nitrogen | N | $14.007$ |
| oxygen | O | $15.999$ |
| sodium | Na | $22.990$ |
| magnesium | Mg | $24.305$ |
| sulfur | S | $32.06$ |
| chlorine | Cl | $35.45$ |
| potassium | K | $39.098$ |
| calcium | Ca | $40.078$ |
| iron | Fe | $55.845$ |
| copper | Cu | $63.546$ |

The number of figures in these values is not uniform. Iron is known to five significant figures, sulfur only to four, because natural samples of sulfur have more variable isotopic compositions. In calculations the result cannot be more precise than the least precise datum that enters into it.

## The mole and the Avogadro constant {#mole}

The amount of substance is one of the seven base quantities of the International System, alongside length, mass, time, electric current, temperature and luminous intensity. Its symbol is $n$ and its unit is the mole.

::: definizione Mole
The **mole**, symbol $\mathrm{mol}$, is the unit of amount of substance of the International System. One mole contains exactly $6.022{,}140\,76\times10^{23}$ elementary entities. This number is the numerical value of the **Avogadro constant** $N_A$ expressed in $\mathrm{mol^{-1}}$:
$$N_A=6.022{,}140\,76\times10^{23}\un{mol^{-1}}\qquad\text{(exact value)}.$$
:::

The amount of substance of a sample that contains $N$ entities is therefore

$$n=\frac{N}{N_A}.$$

The Avogadro constant has a unit, $\mathrm{mol^{-1}}$, and it is worth keeping it in calculations at all times: $N$ is a pure number, $n$ is measured in moles, and the ratio between the two must have the dimensions of a number of entities per mole.

::: legge Amount of substance
$$n=\frac{N}{N_A}\qquad\Longleftrightarrow\qquad N=n\,N_A.$$
:::

**A mole of what?** The definition speaks of elementary entities, and the entities must always be specified. They can be atoms, molecules, ions, electrons, or groups of particles indicated by a formula, such as the formula unit $\mathrm{NaCl}$ of an ionic crystal. The expression “a mole of oxygen” is ambiguous: one mole of $\mathrm{O_2}$ molecules contains two moles of oxygen atoms. This is why the formula is always written next to the amount: $n(\mathrm{O_2})=1\un{mol}$ or $n(\mathrm{O})=2\un{mol}$.

::: figura entita
{"w":580,"h":220,"items":[{"t":"circle","p":[85,95,20],"c":"muted","s":"O","size":13},{"t":"circle","p":[60,121,12],"c":"body","s":"H","size":11},{"t":"circle","p":[110,121,12],"c":"body","s":"H","size":11},{"t":"text","p":[85,170],"s":"1 mol of H₂O molecules","c":"ax","size":13},{"t":"arrow","p":[150,105,240,105],"c":"muted","w":2,"s":"contains","v":false,"at":"mid","off":[0,-12],"size":12},{"t":"circle","p":[272,68,12],"c":"body","s":"H","size":11},{"t":"circle","p":[302,68,12],"c":"body","s":"H","size":11},{"t":"text","p":[328,73],"s":"2 mol of H atoms","c":"ax","size":13,"a":"start"},{"t":"circle","p":[287,138,19],"c":"muted","s":"O","size":13},{"t":"text","p":[328,143],"s":"1 mol of O atoms","c":"ax","size":13,"a":"start"},{"t":"text","p":[290,205],"s":"mass: 2 · 1.008 g + 15.999 g = 18.015 g","c":"force","size":13}]}
---
One mole of water molecules contains two moles of hydrogen atoms and one mole of oxygen atoms: three moles of atoms in all. The masses add up in the same way and give the molar mass of water.
:::

**Why that number?** The value of $N_A$ was no arbitrary choice. When fixing it in 2019, the scientific community took it equal to the best available measurement of the old constant, the one that made the mass of one mole of carbon-12 exactly equal to $12\un{g}$. In this way all the tables, books and instruments calibrated before 2019 have remained valid. The useful consequence is this: the mass in grams of one mole of any substance is numerically equal, to an excellent approximation, to the average mass of the single entity expressed in daltons.

::: approfondimento The molar mass constant after 2019
The link between the atomic mass unit and the gram per mole passes through the **molar mass constant** $M_u=N_A\cdot1\un{u}$. Before 2019 it was exactly $1\un{g/mol}$. Today $N_A$ is exact and $1\un{u}$ is a measured quantity, so $M_u$ is measured too: according to the CODATA 2022 values, the molar mass of carbon-12 is $12.000{,}000\,0126(37)\un{g/mol}$, that is, $M_u\simeq1.000{,}000{,}001\un{g/mol}$. The difference from $1\un{g/mol}$ is one part in a billion, far below the uncertainty of any laboratory weighing and the uncertainty of the standard atomic weights. In chemical calculations we continue to set $M_u=1\un{g/mol}$ without any appreciable error.
:::

## How large a mole is {#grandezza}

The number $6.022\times10^{23}$ is so large that everyday analogies struggle to convey it. A few comparisons help to fix its order of magnitude.

- If all the eight billion inhabitants of the Earth counted a million particles per second each, without ever stopping, it would take about $2.4$ years to count one mole of them.
- One mole of water has a mass of about $18\un{g}$ and occupies about $18\un{mL}$: slightly more than a tablespoon. A glass of $250\un{mL}$ contains about $13.9\un{mol}$ of water, that is, about $8.4\times10^{24}$ molecules.
- A drop of water of $0.05\un{mL}$ contains about $1.7\times10^{21}$ molecules.
- A single water molecule has a mass of about $3.0\times10^{-26}\un{kg}$.

The last figure is obtained directly from the definition of the dalton, $18.015\un{u}\cdot1.6605\times10^{-27}\un{kg/u}$, or by dividing the mass of one mole by the number of molecules it contains:

$$m(\mathrm{H_2O})=\frac{18.015\un{g/mol}}{6.022\times10^{23}\un{mol^{-1}}}\simeq2.99\times10^{-23}\un{g}.$$

The two calculations give the same result, as they must: this is precisely the meaning of the molar mass constant.

::: nota The mole and the macroscopic world
The value of $N_A$ is enormous because atoms and molecules are very light, and the mole was constructed so that the samples we handle in the laboratory, from a few milligrams to a few kilograms, correspond to amounts roughly between a thousandth of a mole and tens of moles. The mole is therefore a unit on the human scale for counting objects on the atomic scale.
:::

## Molar mass {#massa-molare}

The **molar mass** $M$ of a substance is the ratio between the mass of a sample and its amount of substance:

$$M=\frac{m}{n},\qquad[M]=\mathrm{g/mol}.$$

It is a property of the substance, independent of the size of the sample: a grain of salt and a sack of salt have the same molar mass. Thanks to the molar mass constant, the numerical value of $M$ in grams per mole coincides with the relative atomic mass for an element, and with the **relative molecular mass** $M_r$, the sum of the relative atomic masses of all the atoms in the formula, for a compound.

::: metodo Calculating the molar mass from a formula
1. Read the formula and count the atoms of each element, multiplying the subscripts inside the brackets by the external subscript.
2. Multiply each atomic weight by the corresponding number of atoms.
3. Add the contributions and express the result in $\mathrm{g/mol}$, with the number of decimals allowed by the least precise datum.
:::

::: esempio Molar masses of some substances
For water,
$$M(\mathrm{H_2O})=2\cdot1.008+15.999=18.015\un{g/mol}.$$

For glucose,
$$\begin{aligned}M(\mathrm{C_6H_{12}O_6})&=6\cdot12.011+12\cdot1.008+6\cdot15.999\\&=72.066+12.096+95.994=180.156\un{g/mol}.\end{aligned}$$

For calcium carbonate,
$$\begin{aligned}M(\mathrm{CaCO_3})&=40.078+12.011+3\cdot15.999\\&=100.086\un{g/mol}.\end{aligned}$$

For sulfuric acid,
$$\begin{aligned}M(\mathrm{H_2SO_4})&=2\cdot1.008+32.06+4\cdot15.999\\&=98.07\un{g/mol}.\end{aligned}$$
The result has two decimals because the atomic weight of sulfur has two.
:::

Ionic compounds, such as sodium chloride, are made of lattices of ions: in the crystal the ions $\mathrm{Na^+}$ and $\mathrm{Cl^-}$ alternate in a ratio of one to one, and no group of atoms forms an isolated molecule. The elementary entity is then the **formula unit** $\mathrm{NaCl}$, and the molar mass $58.44\un{g/mol}$ is the mass of one mole of formula units. For ions the mass of the electrons added or removed is neglected, which is about $0.000\,55\un{u}$ per electron, much less than the uncertainty of the atomic weights.

::: figura massa-una-mole
{"w":580,"h":300,"items":[{"t":"axes","o":[70,250],"x":[480,""],"y":[225,"mass of 1 mol (g)"],"sx":1,"sy":0.58,"yt":[[100,"100"],[200,"200"],[300,"300"]]},{"t":"rect","p":[95,248.83,46,1.17],"c":"force","r":1},{"t":"rect","p":[169,239.55,46,10.45],"c":"force","r":1},{"t":"rect","p":[243,216.1,46,33.9],"c":"force","r":1},{"t":"rect","p":[317,191.95,46,58.05],"c":"force","r":1},{"t":"rect","p":[391,145.5,46,104.5],"c":"force","r":1},{"t":"rect","p":[465,51.5,46,198.5],"c":"force","r":1},{"t":"text","p":[118,240],"s":"2.0 g","c":"force","size":12},{"t":"text","p":[192,231],"s":"18.0 g","c":"force","size":12},{"t":"text","p":[266,208],"s":"58.4 g","c":"force","size":12},{"t":"text","p":[340,184],"s":"100.1 g","c":"force","size":12},{"t":"text","p":[414,137],"s":"180.2 g","c":"force","size":12},{"t":"text","p":[488,43],"s":"342.3 g","c":"force","size":12},{"t":"text","p":[118,272],"s":"H₂","c":"ax","size":13},{"t":"text","p":[192,272],"s":"H₂O","c":"ax","size":13},{"t":"text","p":[266,272],"s":"NaCl","c":"ax","size":13},{"t":"text","p":[340,272],"s":"CaCO₃","c":"ax","size":13},{"t":"text","p":[414,272],"s":"C₆H₁₂O₆","c":"ax","size":13},{"t":"text","p":[488,272],"s":"C₁₂H₂₂O₁₁","c":"ax","size":13}]}
---
Mass of one mole of six substances: hydrogen, water, sodium chloride, calcium carbonate, glucose and sucrose. Each column contains the same number of entities, $6.022\times10^{23}$; the masses differ because the masses of the single entities differ.
:::

**Hydrates** are ionic compounds that contain water molecules in a fixed ratio to the formula units, bound in the crystal. Copper sulfate pentahydrate, the blue crystal of school laboratories, is written $\mathrm{CuSO_4\cdot5H_2O}$: for each $\mathrm{CuSO_4}$ unit there are five water molecules. The molar mass also includes the water:

$$M(\mathrm{CuSO_4\cdot5H_2O})=159.60+5\cdot18.015=249.68\un{g/mol}.$$

The dot in the formula indicates an aggregation in the crystal; in calculating the molar mass it corresponds to a sum.

## Mass, moles and number of particles {#conversioni}

The two relations $n=m/M$ and $N=n\,N_A$ are enough to pass in every direction between the three quantities that describe a sample: the mass, which is measured with the balance; the amount of substance, which governs reactions; the number of entities, which gives the microscopic meaning.

::: figura ponte
{"w":620,"h":200,"items":[{"t":"text","p":[95,45],"s":"scale","c":"muted","size":12},{"t":"text","p":[310,45],"s":"reactions","c":"muted","size":12},{"t":"text","p":[525,45],"s":"particles","c":"muted","size":12},{"t":"rect","p":[20,70,150,60],"c":"body","s":"mass m","size":15},{"t":"rect","p":[235,70,150,60],"c":"body","s":"amount n","size":15},{"t":"rect","p":[450,70,150,60],"c":"body","s":"number N","size":15},{"t":"arrow","p":[172,84,233,84],"c":"force","w":2.4,"s":": M","v":false,"i":false,"at":"mid","off":[0,-10],"size":13},{"t":"arrow","p":[233,116,172,116],"c":"force2","w":2.4,"s":"× M","v":false,"i":false,"at":"mid","off":[0,24],"size":13},{"t":"arrow","p":[387,84,448,84],"c":"force","w":2.4,"s":"× N","sub":"A","v":false,"i":false,"at":"mid","off":[-3,-10],"size":13},{"t":"arrow","p":[448,116,387,116],"c":"force2","w":2.4,"s":": N","sub":"A","v":false,"i":false,"at":"mid","off":[-3,24],"size":13},{"t":"text","p":[95,160],"s":"g","c":"ax","size":13},{"t":"text","p":[310,160],"s":"mol","c":"ax","size":13},{"t":"text","p":[525,160],"s":"pure number","c":"ax","size":13}]}
---
The bridge between the balance and the particles. To pass from mass to amount of substance we divide by the molar mass; to pass from amount of substance to number of entities we multiply by the Avogadro constant. The reverse routes use the inverse operations.
:::

Checking the units is the most effective tool for avoiding errors. Grams divided by grams per mole give moles; moles multiplied by entities per mole give entities. If a chain of calculation produces the wrong units, the number is wrong too.

::: esempio From mass to molecules
How many molecules does a teaspoon of table sugar, sucrose $\mathrm{C_{12}H_{22}O_{11}}$, with a mass of $4.0\un{g}$, contain?

The molar mass is
$$\begin{aligned}M&=12\cdot12.011+22\cdot1.008+11\cdot15.999\\&=342.30\un{g/mol}.\end{aligned}$$
The amount of substance is
$$n=\frac{m}{M}=\frac{4.0\un{g}}{342.30\un{g/mol}}\simeq1.17\times10^{-2}\un{mol},$$
and the number of molecules
$$N=n\,N_A\simeq1.17\times10^{-2}\un{mol}\cdot6.022\times10^{23}\un{mol^{-1}}\simeq7.0\times10^{21}.$$
The result has two significant figures, like the mass of the teaspoonful.
:::

::: esempio From the number of atoms to mass
A copper wire contains $2.50\times10^{23}$ atoms. How much does it weigh?

The amount of substance is
$$\begin{aligned}n&=N/N_A=2.50\times10^{23}/6.022\times10^{23}\un{mol}\\&\simeq0.415\un{mol},\end{aligned}$$
and the mass
$$m=nM=0.415\un{mol}\cdot63.546\un{g/mol}\simeq26.4\un{g}.$$
:::

When the same calculation involves several steps it is best to write it as a single chain of conversion factors, each of which is equal to one because numerator and denominator represent the same quantity. For the sucrose of the example:

$$4.0\un{g}\cdot\frac{1\un{mol}}{342.30\un{g}}\cdot\frac{6.022\times10^{23}\ \text{molecules}}{1\un{mol}}\simeq7.0\times10^{21}\ \text{molecules}.$$

The units cancel diagonally, and what remains is exactly the unit we are looking for.

## Significant figures and plausibility checks {#controlli}

Calculations with moles involve quantities of very different natures, and it is useful to know which ones limit the precision of the result. The Avogadro constant is exact and introduces no uncertainty. Standard atomic weights have four or five significant figures, and the molar mass of a molecule usually has as many. The measured quantity, almost always a mass or a volume, generally has fewer figures than all the others, and fixes the number of figures of the result. This is why a teaspoonful of sugar weighed as $4.0\un{g}$ gives a number of molecules with two significant figures, even though the molar mass of sucrose is known to six.

Before accepting a result it is best to compare it with some familiar orders of magnitude:

- a few grams of a common substance correspond to an amount between a hundredth of a mole and a few moles;
- a visible sample contains roughly between $10^{18}$ and $10^{26}$ entities;
- the mass of a single molecule, in grams, has an exponent between $-24$ and $-20$, except for macromolecules.

A result outside these ranges almost always signals an error in setting up the calculation. Multiplying the mass by the molar mass instead of dividing, for example, would lead us to say that a teaspoonful of sugar contains $4.0\cdot342\simeq1370$ moles: more than four hundred kilograms of sucrose, an evidently absurd result. Checking the units would have flagged the error even before the number, because grams times grams per mole give grams squared per mole.

A second check, always available, is the inverse calculation: from the result we return to the starting datum by crossing the bridge in the other direction. If we find the datum again, the set-up is consistent.

## The moles inside a formula {#formule}

A chemical formula is also a table of ratios between amounts of substance. The formula $\mathrm{C_6H_{12}O_6}$ says that every glucose molecule contains six carbon atoms, twelve hydrogen atoms and six oxygen atoms; so every mole of glucose contains six moles of carbon atoms, twelve of hydrogen and six of oxygen. The subscripts of the formula are conversion factors between the amount of the compound and that of its elements:

$$n(\mathrm{C})=6\,n(\mathrm{C_6H_{12}O_6}),\qquad n(\mathrm{H})=12\,n(\mathrm{C_6H_{12}O_6}),\qquad n(\mathrm{O})=6\,n(\mathrm{C_6H_{12}O_6}).$$

::: esempio How much iron there is in haematite
Haematite, a mineral from which iron is extracted, is made largely of iron(III) oxide, $\mathrm{Fe_2O_3}$, with molar mass $2\cdot55.845+3\cdot15.999=159.687\un{g/mol}$. How much iron at most can be obtained from $1.00\un{kg}$ of pure oxide?

The amount of oxide is $n=1000\un{g}/159.687\un{g/mol}\simeq6.262\un{mol}$; the amount of iron is double, $12.52\un{mol}$, and the mass of iron is $12.52\un{mol}\cdot55.845\un{g/mol}\simeq699\un{g}$. Iron represents about $70\%$ of the mass of the oxide.
:::

The same reasoning holds for ions. In one mole of sodium sulfate, $\mathrm{Na_2SO_4}$, there are two moles of $\mathrm{Na^+}$ ions and one mole of sulfate ions $\mathrm{SO_4^{2-}}$: three moles of ions in all. This information will become important in the study of solutions, where some properties depend on the total number of dissolved particles.

## Percentage composition {#composizione}

The **percentage composition by mass** of a compound indicates what fraction of its mass is due to each element. For an element E present with $k$ atoms in the formula,

$$w(\mathrm{E})=\frac{k\,A_r(\mathrm{E})}{M_r}\cdot100\%.$$

The composition is independent of the size of the sample and is a property of the compound, a consequence of the law of definite proportions.

::: esempio Composition of glucose
For $\mathrm{C_6H_{12}O_6}$, with $M_r=180.156$:
$$\begin{aligned}w(\mathrm{C})&=\frac{72.066}{180.156}\simeq40.00\%,\\ w(\mathrm{H})&=\frac{12.096}{180.156}\simeq6.71\%,\\ w(\mathrm{O})&=\frac{95.994}{180.156}\simeq53.28\%.\end{aligned}$$
The sum is $99.99\%$; the discrepancy of one hundredth comes from rounding.
:::

::: figura glucosio
{"w":580,"h":230,"items":[{"t":"text","p":[124,73],"s":"number of atoms","c":"ax","size":13,"a":"end"},{"t":"rect","p":[135,50,100,36],"c":"force","r":0},{"t":"rect","p":[235,50,200,36],"c":"force2","r":0},{"t":"rect","p":[435,50,100,36],"c":"force4","r":0},{"t":"text","p":[185,108],"s":"C 25%","c":"force","size":12},{"t":"text","p":[335,108],"s":"H 50%","c":"force2","size":12},{"t":"text","p":[485,108],"s":"O 25%","c":"force4","size":12},{"t":"text","p":[124,163],"s":"mass","c":"ax","size":13,"a":"end"},{"t":"rect","p":[135,140,160,36],"c":"force","r":0},{"t":"rect","p":[295,140,26.8,36],"c":"force2","r":0},{"t":"rect","p":[321.8,140,213.2,36],"c":"force4","r":0},{"t":"text","p":[215,198],"s":"C 40.0%","c":"force","size":12},{"t":"text","p":[308,216],"s":"H 6.7%","c":"force2","size":12},{"t":"text","p":[428,198],"s":"O 53.3%","c":"force4","size":12}]}
---
Glucose $\mathrm{C_6H_{12}O_6}$ described in two ways. By number of atoms hydrogen is half of the molecule; by mass it is less than seven per cent, because each hydrogen atom weighs about twelve times less than a carbon atom and sixteen times less than an oxygen atom.
:::

The figure highlights the difference between two descriptions that are easy to confuse. Percentages by mass interest those who weigh: they say how many grams of each element there are in a hundred grams of compound. Fractions of atoms interest those who count: they say how the molecules are made. The passage between the two requires the atomic weights, and it is exactly the passage that makes it possible to derive a formula from the composition.

::: quotidiano Fertiliser labels
On fertiliser bags the nitrogen content is given as a percentage by mass. Ammonium nitrate, $\mathrm{NH_4NO_3}$, contains $35\%$ nitrogen by mass; urea, $\mathrm{CO(NH_2)_2}$, about $46.6\%$. For the same nitrogen to be spread, a farmer has to use about a quarter less urea, and pays less for transport. An exercise at the end of the chapter verifies these numbers.
:::

## From composition to empirical formula {#formula-minima}

An elemental analysis returns the percentages by mass of the elements in an unknown compound. The formula that can be derived from these data is the **empirical formula**, or simplest formula: the simplest whole-number ratio between the atoms of the different elements. The route goes back along the calculation of the composition.

::: figura procedura
{"w":600,"h":250,"items":[{"t":"rect","p":[20,30,170,56],"c":"body","s":"percentages by mass","size":13},{"t":"rect","p":[215,30,170,56],"c":"body","s":"grams in 100 g","size":13},{"t":"rect","p":[410,30,170,56],"c":"body","s":"moles: m / M","size":13},{"t":"rect","p":[410,150,170,56],"c":"body","s":"divide by the smallest","size":13},{"t":"rect","p":[215,150,170,56],"c":"body","s":"small integers","size":13},{"t":"rect","p":[20,150,170,56],"c":"body","s":"empirical formula","size":14},{"t":"arrow","p":[191,58,214,58],"c":"force","w":2.2,"head":9},{"t":"arrow","p":[386,58,409,58],"c":"force","w":2.2,"head":9},{"t":"arrow","p":[495,87,495,149],"c":"force","w":2.2,"head":9},{"t":"arrow","p":[409,178,386,178],"c":"force","w":2.2,"head":9},{"t":"arrow","p":[214,178,191,178],"c":"force","w":2.2,"head":9},{"t":"text","p":[300,232],"s":"× 2, 3, 4… if fractions such as 1.5 or 1.33 appear","c":"muted","size":12}]}
---
The procedure for deriving the empirical formula from the percentage composition by mass. The decisive step is the division by the molar mass of each element, which transforms grams into moles of atoms.
:::

::: metodo Empirical formula from the composition
1. Assume a sample of $100\un{g}$: the percentages become grams.
2. Divide the mass of each element by its atomic weight, obtaining the moles of atoms.
3. Divide all the amounts by the smallest.
4. If the ratios are close to whole numbers, they are the subscripts of the formula. If recognisable fractions appear, such as $1.5$, $1.33$, $1.25$ or $1.67$, multiply everything by the whole number that makes them integers: $2$, $3$, $4$ or $3$.
5. Check the result by recalculating the composition from the formula found.
:::

::: esempio A compound of carbon, hydrogen and oxygen
A compound contains $40.00\%$ carbon, $6.71\%$ hydrogen and $53.29\%$ oxygen. In $100\un{g}$:
$$\begin{aligned}n(\mathrm{C})&=\frac{40.00}{12.011}\simeq3.330\un{mol},\\ n(\mathrm{H})&=\frac{6.71}{1.008}\simeq6.657\un{mol},\\ n(\mathrm{O})&=\frac{53.29}{15.999}\simeq3.331\un{mol}.\end{aligned}$$
Dividing by $3.330$ we obtain $1:1.999:1.000$, that is, the empirical formula $\mathrm{CH_2O}$.
:::

::: esempio A non-integer ratio
An iron oxide contains $69.94\%$ iron. The rest is oxygen, $30.06\%$. In $100\un{g}$ there are $69.94/55.845\simeq1.2524\un{mol}$ of iron and $30.06/15.999\simeq1.8789\un{mol}$ of oxygen. The oxygen/iron ratio is $1.500$: it is not an integer, and multiplying by two we obtain $\mathrm{Fe_2O_3}$.
:::

Rounding too early is the most insidious error in this calculation. A ratio of $1.48$ may be a $1.5$ distorted by experimental uncertainty, and should not be turned into $1$. This is why it is best to keep three or four significant figures until the last step, and to decide on the rounding by looking at all the ratios together.

## Empirical formula and molecular formula {#formula-molecolare}

The empirical formula fixes the ratios between the atoms; the **molecular formula** says how many atoms there really are in a molecule. The molecular formula is always a whole multiple of the empirical formula. Many different substances share the same empirical formula.

| substance | formula | $M$ (g/mol) | multiple |
|---|---|---|---|
| formaldehyde | $\mathrm{CH_2O}$ | $30.026$ | $1$ |
| acetic acid | $\mathrm{C_2H_4O_2}$ | $60.052$ | $2$ |
| lactic acid | $\mathrm{C_3H_6O_3}$ | $90.078$ | $3$ |
| glucose | $\mathrm{C_6H_{12}O_6}$ | $180.156$ | $6$ |

The four substances have the same percentage composition and entirely different properties: a pungent gas, the acid component of vinegar, a compound that muscles produce in the form of lactate ion during intense effort, a sugar. To tell them apart one more piece of information is needed: the molar mass, measured for example by mass spectrometry, from the density of the vapour or from the properties of solutions. The multiplying factor is the ratio between the measured molar mass and that of the empirical formula,

$$k=\frac{M}{M_\mathrm{minimum}}.$$

If the compound in the previous example has molar mass $180\un{g/mol}$, $k=180/30.026\simeq6$ and the molecular formula is $\mathrm{C_6H_{12}O_6}$.

::: nota Formulas and structure
Even the molecular formula does not always identify a substance. Glucose and fructose have the same formula $\mathrm{C_6H_{12}O_6}$ and different structures: they are isomers. To tell them apart structural formulas are needed, which the chapter [Organic chemistry and carbon skeletons](unit:chemistry-24) presents in detail.
:::

## Elemental analysis by combustion {#combustione}

How are the percentages of carbon and hydrogen in an organic compound obtained in practice? The classical method, developed in the nineteenth century and today automated in elemental analysers, is **combustion analysis**. A precisely weighed sample burns in a stream of excess oxygen. All the carbon is transformed into carbon dioxide, $\mathrm{CO_2}$, and all the hydrogen into water. The combustion gases pass through two absorbers in series: the first retains the water, the second the carbon dioxide. The increase in mass of each absorber measures the mass of the corresponding product.

::: figura combustione
{"w":640,"h":210,"items":[{"t":"arrow","p":[8,100,58,100],"c":"force2","w":2.4,"s":"O₂","v":false,"i":false,"at":"mid","off":[0,-12],"size":13},{"t":"rect","p":[60,70,170,60],"c":"muted","s":"sample in furnace","size":13,"r":6},{"t":"line","p":[230,100,285,100],"c":"ax","w":3},{"t":"rect","p":[285,70,130,60],"c":"body","s":"absorbs H₂O","size":13},{"t":"line","p":[415,100,460,100],"c":"ax","w":3},{"t":"rect","p":[460,70,130,60],"c":"body","s":"absorbs CO₂","size":13},{"t":"arrow","p":[590,100,632,100],"c":"muted","w":2},{"t":"text","p":[145,160],"s":"C → CO₂ ; H → H₂O","c":"ax","size":12},{"t":"text","p":[350,160],"s":"increase in mass:","c":"muted","size":12},{"t":"text","p":[350,178],"s":"hydrogen of the sample","c":"muted","size":12},{"t":"text","p":[525,160],"s":"increase in mass:","c":"muted","size":12},{"t":"text","p":[525,178],"s":"carbon of the sample","c":"muted","size":12}]}
---
Diagram of a combustion analysis. The water absorber comes before the carbon dioxide one, because the reagent that retains $\mathrm{CO_2}$ also retains water and would falsify the measurement.
:::

From the masses of the products we work back to the masses of the elements. All the carbon in $\mathrm{CO_2}$ comes from the sample, and in one mole of $\mathrm{CO_2}$ there is one mole of carbon; all the hydrogen in the water comes from the sample, and in one mole of water there are two moles of hydrogen:

$$m(\mathrm{C})=m(\mathrm{CO_2})\,\frac{A_r(\mathrm{C})}{M_r(\mathrm{CO_2})},\qquad m(\mathrm{H})=m(\mathrm{H_2O})\,\frac{2A_r(\mathrm{H})}{M_r(\mathrm{H_2O})}.$$

The oxygen of the sample cannot be derived in the same way, because that of the products comes largely from the stream of oxygen. If the compound contains only carbon, hydrogen and oxygen, the mass of oxygen is obtained by difference.

::: esempio A colourless liquid
A sample of $0.2000\un{g}$ of a liquid that contains only C, H and O burns and produces $0.3821\un{g}$ of $\mathrm{CO_2}$ and $0.2346\un{g}$ of $\mathrm{H_2O}$.

Mass of carbon: $0.3821\cdot12.011/44.009\simeq0.1043\un{g}$, that is, $8.683\times10^{-3}\un{mol}$.

Mass of hydrogen: $0.2346\cdot2.016/18.015\simeq0.02625\un{g}$, that is, $2.604\times10^{-2}\un{mol}$.

Mass of oxygen by difference: $0.2000-0.1043-0.0263\simeq0.0695\un{g}$, that is, $4.34\times10^{-3}\un{mol}$.

Dividing by the smallest amount we obtain $\mathrm{C:H:O}=2.00:6.00:1.00$, and the empirical formula is $\mathrm{C_2H_6O}$. With a molar mass of about $46\un{g/mol}$, the molecular formula coincides with the empirical one: the liquid could be ethanol or its isomer dimethyl ether, which at room temperature, however, is a gas. Elemental analysis narrows down the possibilities; the structure requires other measurements.
:::

::: storia Liebig and the “Kaliapparat”
In the 1830s Justus von Liebig made combustion analysis quick and reliable with a five-bulb glass absorber filled with potassium hydroxide solution, which retained the carbon dioxide and was weighed before and after the combustion. The instrument made it possible to analyse hundreds of organic compounds and contributed to the birth of organic chemistry as a quantitative discipline. The shape of that apparatus is still today the symbol of the American Chemical Society.
:::

## Hydrates and analysis by heating {#idrati}

Many salts crystallise from water retaining a fixed number of water molecules per formula unit. When a hydrate is heated cautiously, the water is driven off and the **anhydrous** salt remains. The loss of mass measures the water, and the comparison between the amounts of substance gives the formula.

::: esempio The copper sulfate that changes colour
A sample of $2.500\un{g}$ of hydrated copper sulfate, blue in colour, is heated to constant mass. An almost white powder of $1.598\un{g}$ remains.

The water lost is $0.902\un{g}$, that is, $0.902/18.015\simeq5.007\times10^{-2}\un{mol}$. The anhydrous salt corresponds to $1.598/159.60\simeq1.001\times10^{-2}\un{mol}$ of $\mathrm{CuSO_4}$. The ratio is $5.00$, and the formula of the hydrate is $\mathrm{CuSO_4\cdot5H_2O}$. Water represents $36.1\%$ of the mass of the crystal.
:::

The change of colour has an interesting origin: in the hydrated crystal some water molecules are bound directly to the copper ions, and modify the energy of the electrons of the ion. Without water the copper ion absorbs light in a different way and the solid appears almost white. For the same reason anhydrous copper sulfate is used as a moisture detector: on contact with water it turns blue again.

## A first reaction read in moles {#reazioni}

The problem from which the chapter started, the recipe of the station’s chemist, can now be written in quantitative form. The reaction in the fuel cells is

$$\mathrm{2\,H_2+O_2\longrightarrow2\,H_2O}.$$

The equation is read on three levels. On the microscopic level it says that two hydrogen molecules react with one oxygen molecule and form two water molecules. Multiplying each coefficient by $N_A$, the ratio remains the same: two moles of hydrogen react with one mole of oxygen and form two moles of water. Finally, multiplying each amount of substance by the corresponding molar mass gives the level of the balance:

$$2\cdot2.016\un{g}+31.998\un{g}\longrightarrow2\cdot18.015\un{g},\qquad36.030\un{g}\longrightarrow36.030\un{g}.$$

Mass is conserved, as Lavoisier’s law requires, while the number of molecules changes: three molecules of reactants become two molecules of product. The amounts of substance follow the coefficients of the equation; the masses follow the coefficients multiplied by the molar masses. Confusing the two levels is the origin of many errors in calculations on reactions.

::: esempio The water produced from one kilogram of hydrogen
A tank on the station contains $1.000\un{kg}$ of hydrogen. How much water do the fuel cells produce by consuming it all, and how much oxygen is needed?

The amount of hydrogen is $n(\mathrm{H_2})=1000\un{g}/2.016\un{g/mol}\simeq496.0\un{mol}$. By the equation, the water produced has the same amount of substance, $496.0\un{mol}$, that is, $496.0\cdot18.015\un{g}\simeq8.94\un{kg}$. The oxygen needed is half as much in moles, $248.0\un{mol}$, that is, about $7.94\un{kg}$. Check: $1.00+7.94=8.94\un{kg}$, as the conservation of mass requires. One kilogram of hydrogen requires almost eight kilograms of oxygen: for the designers of the station the heaviest item in the cargo is oxygen.
:::

The chapter [Stoichiometry and limiting reactant](unit:chemistry-14) develops this method for any reaction, even when the reactants are not in the proportions of the equation.

## An experiment: the molecules in a drop {#esperienza}

::: metodo Experimental activity: how many molecules in a drop of water
**Material.** A burette or a dropper, a small beaker, a balance with a resolution of $0.01\un{g}$, distilled water.

**Procedure.** Tare the balance with the empty beaker. Let fifty drops fall into the beaker, counting them carefully, and read the mass. Repeat three times and calculate the average.

**Processing.** Divide the mass by fifty to obtain the mass of one drop; divide by the molar mass of water to obtain the moles; multiply by $N_A$.

**A typical result.** Fifty drops have a mass of $2.48\un{g}$; one drop weighs $0.0496\un{g}$ and contains $2.75\times10^{-3}\un{mol}$, that is, about $1.7\times10^{21}$ molecules.

**Discussion.** With a resolution of $0.01\un{g}$, weighing a single drop would give an uncertainty of twenty per cent; by weighing fifty of them the uncertainty in the mass of the single drop falls below one per cent. The size of the drop depends, however, on the dropper and on the speed with which the liquid is allowed to fall: compare the results of different groups and discuss which uncertainty dominates.
:::

The experiment shows in miniature the strategy of the whole of quantitative chemistry. An object too small to be weighed by itself is weighed in a group; a number too large to be counted is obtained by dividing one mass by another.

## A look at gases: the molar volume {#gas}

For gases there is a precious short cut, a direct consequence of Avogadro’s hypothesis. At a fixed temperature and pressure, one mole of any gas that behaves ideally occupies the same volume, the **molar volume**. From the ideal gas equation of state, $V_m=RT/p$, we obtain

$$V_m=22.414\un{L/mol}\ \ \text{a }0\,{}^\circ\mathrm{C}\text{ and }101.325\un{kPa},\qquad V_m=22.711\un{L/mol}\ \ \text{a }0\,{}^\circ\mathrm{C}\text{ and }100\un{kPa}.$$

The second pair of values corresponds to the standard reference conditions recommended by IUPAC since 1982; many texts still use the first. Knowing the molar volume makes it possible to measure the amount of substance of a gas with a graduated vessel, and to derive the molar mass of a gas from its density: a litre of a gas that at $0\,{}^\circ\mathrm{C}$ and $1\un{atm}$ weighs $1.25\un{g}$ has a molar mass of about $1.25\cdot22.414\simeq28.0\un{g/mol}$. The gas laws and their limits are the subject of the chapter [Gases and the gaseous state](unit:chemistry-10).

## How the mole is realised today {#metrologia}

The 2019 definition fixes the number of entities in a mole, and leaves a practical question open: how do we prepare, in the laboratory, a sample that contains a known number of entities? The answer is that we count indirectly, by measuring a mass and knowing the mass of each entity.

The most accurate count ever achieved is that of the silicon spheres of the international Avogadro project. Spheres of about one kilogram of silicon enriched in silicon-28, polished to within deviations from the spherical shape of the order of a few tens of nanometres, were measured in three ways: the volume with laser interferometry, the distance between the atoms of the crystal lattice with X-ray diffraction, the isotopic composition with mass spectrometry. From the volume of the sphere and the volume occupied by one atom the number of atoms is derived, with a relative uncertainty of the order of $10^{-8}$. Those measurements contributed to fixing the value of $N_A$ adopted in 2019, and today the same spheres serve to realise the kilogram.

For everyday work, of course, no laboratory counts atoms. A sample of known purity is weighed, the mass is divided by the molar mass calculated from the standard atomic weights, and the amount of substance is obtained. The uncertainty of the result almost always depends on the balance and on the purity of the sample; that of the atomic weights is as a rule negligible, and that of the molar mass constant always is.

## Common mistakes {#errori}

::: errore Mass and amount of substance
Two samples with the same mass do not contain the same number of particles. Ten grams of hydrogen $\mathrm{H_2}$ are about five moles; ten grams of oxygen $\mathrm{O_2}$ are about $0.31$ moles. Conversely, one mole of $\mathrm{H_2}$ and one of $\mathrm{O_2}$ contain the same number of molecules and have masses in a ratio of about one to sixteen.
:::

::: errore Forgetting the subscripts or the brackets
In the molar mass every atom counts. For water hydrogen appears twice: $18.015\un{g/mol}$, and $17.007$ is wrong. In $\mathrm{Ca(OH)_2}$ the external subscript multiplies the whole content of the bracket: two oxygens and two hydrogens.
:::

::: errore Not stating the entity
“Half a mole of nitrogen” may mean $0.5\un{mol}$ of $\mathrm{N_2}$ molecules, equal to $14\un{g}$, or $0.5\un{mol}$ of atoms, equal to $7\un{g}$. Always write the formula: $n(\mathrm{N_2})$ or $n(\mathrm{N})$.
:::

::: errore Rounding too early
In the calculation of the empirical formula a ratio of $1.48$ turned into $1$ transforms $\mathrm{Fe_2O_3}$ into $\mathrm{FeO}$. Keep the figures until the end and recognise simple fractions.
:::

::: errore Confusing percentage by mass and percentage of atoms
In water the hydrogen atoms are two thirds of the total and carry only $11.2\%$ of the mass. The two percentages coincide only if all the atoms have the same mass.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- The amount of substance $n$ counts elementary entities; its unit is the mole, which contains exactly $6.022{,}140\,76\times10^{23}$ entities.
- $n=N/N_A$; the entity must always be stated with its formula.
- The atomic mass unit is one twelfth of the mass of carbon-12; standard atomic weights are isotopic averages of terrestrial samples.
- The molar mass $M=m/n$ in $\mathrm{g/mol}$ coincides numerically with the relative atomic or molecular mass, to within one part in a billion.
- $n=m/M$ and $N=nN_A$ connect the balance and the particles; checking the units protects against errors.
- The subscripts of a formula are ratios between amounts of substance; the percentage composition by mass is calculated from the atomic weights.
- From the composition we derive the empirical formula; with the molar mass we derive the molecular formula.
- Combustion analysis measures carbon and hydrogen through the masses of $\mathrm{CO_2}$ and $\mathrm{H_2O}$; oxygen is obtained by difference.
:::

## Glossary {#glossario}

- **Amount of substance** ($n$): SI base quantity proportional to the number of elementary entities in a sample.
- **Mole** ($\mathrm{mol}$): unit of amount of substance; it contains exactly $6.022{,}140\,76\times10^{23}$ entities.
- **Avogadro constant** ($N_A$): number of entities per mole, $6.022{,}140\,76\times10^{23}\un{mol^{-1}}$, exact value.
- **Elementary entity**: object counted by the mole; atom, molecule, ion, electron or formula unit, always to be stated.
- **Atomic mass unit** ($\mathrm{u}$, dalton): one twelfth of the mass of a carbon-12 atom.
- **Relative atomic mass** ($A_r$): mass of an atom divided by $1\un{u}$; a pure number.
- **Standard atomic weight**: average relative atomic mass of an element in terrestrial samples, published by CIAAW.
- **Relative molecular mass** ($M_r$): sum of the relative atomic masses of the atoms in a formula.
- **Molar mass** ($M$): mass of one mole of entities, in $\mathrm{g/mol}$.
- **Formula unit**: group of ions indicated by the formula of an ionic compound, used as the elementary entity.
- **Percentage composition**: fractions by mass of the elements in a compound, expressed as percentages.
- **Empirical formula** (simplest formula): simplest whole-number ratio between the atoms of the elements in a compound.
- **Molecular formula**: actual number of atoms of each element in a molecule; a whole multiple of the empirical formula.
- **Hydrate**: ionic compound that contains water molecules in a fixed ratio to the formula units.
- **Molar volume**: volume of one mole of gas at a specified temperature and pressure.

## Exercises {#esercizi}

For the atomic weights use the table in the section [Relative atomic mass and the dalton](#massa-atomica). The solutions are hidden: first try to set up the calculation, writing the units at every step.

::: esercizio Moles of limestone [base]
How many moles of calcium carbonate, $\mathrm{CaCO_3}$, are there in $50.0\un{g}$ of pure limestone?
>>> soluzione
$$\begin{aligned}M(\mathrm{CaCO_3})&=40.078+12.011+3\cdot15.999\\&=100.086\un{g/mol},\end{aligned}$$
hence $n=50.0/100.086\un{mol}\simeq0.500\un{mol}$.
:::

::: esercizio A quarter of a mole of salt [base]
What mass of sodium chloride corresponds to $0.250\un{mol}$?
>>> soluzione
$$m=nM=0.250\un{mol}\cdot58.44\un{g/mol}\simeq14.6\un{g}.$$
:::

::: esercizio Molecules in a gram of water [base]
How many water molecules are there in $1.00\un{g}$ of water?
>>> soluzione
$n=1.00/18.015\un{mol}\simeq5.551\times10^{-2}\un{mol}$, and $N=nN_A\simeq3.34\times10^{22}$ molecules.
:::

::: esercizio Two molar masses [base]
Calculate the molar mass of sulfuric acid, $\mathrm{H_2SO_4}$, and that of caffeine, $\mathrm{C_8H_{10}N_4O_2}$.
>>> soluzione
$$\begin{aligned}M(\mathrm{H_2SO_4})&=2\cdot1.008+32.06+4\cdot15.999\\&\simeq98.07\un{g/mol}.\end{aligned}$$
For caffeine:
$$\begin{aligned}M(\mathrm{C_8H_{10}N_4O_2})&=8\cdot12.011+10\cdot1.008+4\cdot14.007+2\cdot15.999\\&=96.088+10.080+56.028+31.998=194.194\un{g/mol}.\end{aligned}$$
:::

::: esercizio Oxygen in carbon dioxide [base]
How many moles and how many atoms of oxygen are there in $0.500\un{mol}$ of $\mathrm{CO_2}$?
>>> soluzione
Each molecule contains two oxygen atoms: $n(\mathrm{O})=2\cdot0.500=1.000\un{mol}$, that is, $6.022\times10^{23}$ atoms.
:::

::: esercizio Iron in the oxide [base]
Calculate the percentage by mass of iron in the oxide $\mathrm{Fe_2O_3}$.
>>> soluzione
$w(\mathrm{Fe})=2\cdot55.845/159.687\simeq0.6994$, that is, $69.94\%$.
:::

::: esercizio Carbon atoms in glucose [medio]
A drink contains $9.00\un{g}$ of glucose. How many glucose molecules and how many carbon atoms does it contain?
>>> soluzione
$$n=9.00/180.156\un{mol}\simeq4.996\times10^{-2}\un{mol};$$
molecules $N=nN_A\simeq3.01\times10^{22}$. The carbon atoms are six times as many: about $1.81\times10^{23}$.
:::

::: esercizio Sulfur in sulfuric acid [medio]
How many grams of sulfur are there in $25.0\un{g}$ of sulfuric acid?
>>> soluzione
One mole of $\mathrm{H_2SO_4}$ contains one mole of sulfur, so $m(\mathrm{S})=25.0\cdot32.06/98.07\un{g}\simeq8.17\un{g}$.
:::

::: esercizio A hydrocarbon [medio]
A hydrocarbon contains $85.63\%$ carbon and $14.37\%$ hydrogen. Its molar mass is $56.1\un{g/mol}$. Find the empirical formula and the molecular formula.
>>> soluzione
In $100\un{g}$: $n(\mathrm{C})=85.63/12.011\simeq7.129\un{mol}$; $n(\mathrm{H})=14.37/1.008\simeq14.26\un{mol}$. The ratio is $1:2.00$, empirical formula $\mathrm{CH_2}$ with $M=14.027\un{g/mol}$. The factor is $56.1/14.027\simeq4.00$ and the molecular formula is $\mathrm{C_4H_8}$.
:::

::: esercizio An oxide of nitrogen [medio]
An oxide of nitrogen contains $25.94\%$ nitrogen by mass. Find the empirical formula.
>>> soluzione
In $100\un{g}$: $n(\mathrm{N})=25.94/14.007\simeq1.852\un{mol}$; $n(\mathrm{O})=74.06/15.999\simeq4.629\un{mol}$. The oxygen/nitrogen ratio is $2.50$; multiplying by two we obtain $\mathrm{N_2O_5}$.
:::

::: esercizio Epsom salt [medio]
A sample of $1.000\un{g}$ of hydrated magnesium sulfate, $\mathrm{MgSO_4\cdot}x\mathrm{H_2O}$, heated to constant mass, leaves $0.488\un{g}$ of anhydrous salt. Find $x$.
>>> soluzione
Water lost: $0.512\un{g}$, that is, $0.512/18.015\simeq2.842\times10^{-2}\un{mol}$. Anhydrous salt: $0.488/120.36\simeq4.054\times10^{-3}\un{mol}$. The ratio is $7.01$, so $x=7$: $\mathrm{MgSO_4\cdot7H_2O}$.
:::

::: esercizio Combustion of a solvent [medio]
A sample of $0.1500\un{g}$ of a solvent made of C, H and O produces on combustion $0.3409\un{g}$ of $\mathrm{CO_2}$ and $0.1396\un{g}$ of $\mathrm{H_2O}$. Find the empirical formula.
>>> soluzione
$$m(\mathrm{C})=0.3409\cdot12.011/44.009\simeq0.09304\un{g},$$
that is, $7.746\times10^{-3}\un{mol}$.
$$m(\mathrm{H})=0.1396\cdot2.016/18.015\simeq0.01562\un{g},$$
that is, $1.550\times10^{-2}\un{mol}$.
$$m(\mathrm{O})=0.1500-0.0930-0.0156\simeq0.0413\un{g},$$
that is, $2.584\times10^{-3}\un{mol}$. Dividing by the amount of oxygen: $\mathrm{C:H:O}=3.00:6.00:1$. The empirical formula is $\mathrm{C_3H_6O}$, that of acetone.
:::

::: esercizio A glass of alcohol [medio]
How many molecules do $100\un{mL}$ of ethanol, $\mathrm{C_2H_5OH}$, whose density is $0.789\un{g/mL}$, contain?
>>> soluzione
The mass is $100\cdot0.789=78.9\un{g}$. With $M=46.069\un{g/mol}$ we have $n\simeq1.713\un{mol}$ and $N\simeq1.03\times10^{24}$ molecules.
:::

::: esercizio Average mass of copper [medio]
Natural copper contains $69.15\%$ copper-63, with $A_r=62.930$, and $30.85\%$ copper-65, with $A_r=64.928$. Calculate the average atomic weight and compare it with the value in the table.
>>> soluzione
$$\begin{aligned}\bar A_r&=0.6915\cdot62.930+0.3085\cdot64.928\simeq43.516+20.030\\&=63.546,\end{aligned}$$
equal to the tabulated value.
:::

::: esercizio An aromatic acid [avanzato]
A sample of $0.2443\un{g}$ of an organic acid that contains only C, H and O produces $0.6163\un{g}$ of $\mathrm{CO_2}$ and $0.1081\un{g}$ of $\mathrm{H_2O}$. The molar mass, measured separately, is about $122\un{g/mol}$. Find the empirical formula and the molecular formula.
>>> soluzione
$$m(\mathrm{C})=0.6163\cdot12.011/44.009\simeq0.1682\un{g},$$
that is, $1.400\times10^{-2}\un{mol}$.
$$m(\mathrm{H})=0.1081\cdot2.016/18.015\simeq0.01210\un{g},$$
that is, $1.200\times10^{-2}\un{mol}$.
$$m(\mathrm{O})=0.2443-0.1682-0.0121=0.0640\un{g},$$
that is, $4.00\times10^{-3}\un{mol}$. The ratios are $\mathrm{C:H:O}=3.50:3.00:1$; multiplying by two we obtain $\mathrm{C_7H_6O_2}$, with $M=122.12\un{g/mol}$. The molecular formula coincides with the empirical one: it is the formula of benzoic acid.
:::

::: esercizio A mixture of chlorides [avanzato]
A mixture of sodium chloride and potassium chloride has mass $1.000\un{g}$ and contains $0.528\un{g}$ of chlorine. Calculate the mass of each salt.
>>> soluzione
The mass fraction of chlorine is $35.45/58.44\simeq0.6066$ in $\mathrm{NaCl}$ and $35.45/74.548\simeq0.4755$ in $\mathrm{KCl}$. Calling $x$ the mass of $\mathrm{NaCl}$ in grams: $0.6066\,x+0.4755\,(1.000-x)=0.528$. It follows that $x=(0.528-0.4755)/0.1311\simeq0.400\un{g}$ of $\mathrm{NaCl}$ and $0.600\un{g}$ of $\mathrm{KCl}$.
:::

::: esercizio A carbon atom and a pencil line [avanzato]
Calculate the mass of a carbon-12 atom using the Avogadro constant, and compare it with $12\un{u}$. A line drawn with a pencil leaves $1.0\un{mg}$ of graphite on the paper: how many carbon atoms does it contain?
>>> soluzione
With $M(^{12}\mathrm{C})=12.000\un{g/mol}$:
$$m=\frac{12.000\un{g/mol}}{6.022{,}140\,76\times10^{23}\un{mol^{-1}}}\simeq1.9926\times10^{-23}\un{g}=1.9926\times10^{-26}\un{kg},$$
in agreement with $12\cdot1.660\,54\times10^{-27}\un{kg}$; the difference between the two calculations is one part in a billion. For the line:
$$\begin{aligned}n&=1.0\times10^{-3}/12.011\un{mol}\\&\simeq8.3\times10^{-5}\un{mol},\end{aligned}$$
that is, about $5.0\times10^{19}$ atoms.
:::

::: esercizio A magnetic oxide [avanzato]
A black, magnetic iron oxide contains $72.36\%$ iron. Find the empirical formula, explaining how the factor to be used is recognised.
>>> soluzione
In $100\un{g}$: $n(\mathrm{Fe})=72.36/55.845\simeq1.2957\un{mol}$; $n(\mathrm{O})=27.64/15.999\simeq1.7276\un{mol}$. The oxygen/iron ratio is $1.3333$, that is, $4/3$: multiplying by three we obtain $\mathrm{Fe_3O_4}$, magnetite. A ratio of $1.33$ rounded to $1$ would lead to the wrong formula $\mathrm{FeO}$.
:::

::: esercizio Which fertiliser [avanzato]
Compare the nitrogen content by mass of ammonium nitrate $\mathrm{NH_4NO_3}$, urea $\mathrm{CO(NH_2)_2}$ and ammonium sulfate $\mathrm{(NH_4)_2SO_4}$. What mass of each fertiliser is needed to supply $100\un{kg}$ of nitrogen?
>>> soluzione
Each formula contains two nitrogen atoms. The molar masses are $80.043$, $60.056$ and $132.13\un{g/mol}$, so the fractions of nitrogen are $28.014/80.043\simeq35.0\%$, $28.014/60.056\simeq46.6\%$ and $28.014/132.13\simeq21.2\%$. For $100\un{kg}$ of nitrogen about $286\un{kg}$ of ammonium nitrate, $214\un{kg}$ of urea and $472\un{kg}$ of ammonium sulfate are needed.
:::

::: esercizio A gas to identify [avanzato]
A litre of a pure gas, measured at $0\,{}^\circ\mathrm{C}$ and $101.325\un{kPa}$, has mass $1.25\un{g}$. Calculate the molar mass and propose at least two compatible gases. Which additional measurement would make it possible to decide?
>>> soluzione
$n=1.00/22.414\un{mol}\simeq4.46\times10^{-2}\un{mol}$ and $M=1.25/0.0446\simeq28.0\un{g/mol}$. Nitrogen $\mathrm{N_2}$ ($28.014$), carbon monoxide $\mathrm{CO}$ ($28.010$) and ethylene $\mathrm{C_2H_4}$ ($28.054$) are compatible: with three significant figures the molar mass alone is not enough. An elemental analysis by combustion would decide at once: nitrogen does not produce $\mathrm{CO_2}$, carbon monoxide produces $\mathrm{CO_2}$ without water, ethylene produces both.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 2-7, 2-8, 3-2 and 3-3. The numerical data come from the following sources.

1. Bureau International des Poids et Mesures, *Le Système international d’unités (SI)*, 9th edition, 2019: definition of the mole and exact value of the Avogadro constant.
2. P. J. Mohr, D. B. Newell, B. N. Taylor, E. Tiesinga, *CODATA Recommended Values of the Fundamental Physical Constants: 2022*, NIST: atomic mass unit, $1.660{,}539{,}068\,92(52)\times10^{-27}\un{kg}$, and molar mass of carbon-12, $12.000{,}000\,0126(37)\un{g/mol}$.
3. IUPAC, Commission on Isotopic Abundances and Atomic Weights, *Abridged Standard Atomic Weights*: abridged standard atomic weights in the table.
4. For the isotopic abundances of chlorine and copper: IUPAC, *Isotopic compositions of the elements*, representative values.
5. For the history: the writings of Avogadro (1811), Cannizzaro (1858), Loschmidt (1865) and Perrin (1909), in current historical reconstructions; the resolutions of the 14th (1971) and 26th (2018) General Conferences on Weights and Measures.
