---
id: m01
titolo: Counting by weighing
sottotitolo: Relative atomic masses, the Avogadro constant, the mole and molar mass, with the ice dug at {{colonia}} as a first example
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: counting by weighing; Avogadro constant; the mole as a unit of the International System; amount of substance; molar mass; conversions between mass, moles and particles; significant figures in molar calculations
fonti: BIPM, The International System of Units (SI Brochure), 9th edition, 2019, definition of the mole; T. Prohaska et al., Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; P. Atkins, L. Jones, L. Laverman, Chemical Principles. The Quest for Insight, 7th edition, W. H. Freeman, 2016, chapter “Fundamentals”; Book of the galaxy, chapter “The mole and the amount of substance”
c-mw: 2*1.008+15.999
c-n1: 1000/mw
c-nm: n1*6.02214076e23
c-nh: 2*n1
c-mo: n1/2*31.998
c-mh: n1*2.016
c-mg: 18.015/6.02214076e23
c-nd: 0.05/mw*6.02214076e23
---
## The plant’s register {#registro}

The register of the extraction plant at {{colonia}} has a single column for the ice: the kilograms loaded into the melters each day. Amara Okonkwo, who runs the electrolysis, needs another. To know how much oxygen will come out of the cells she needs the number of water molecules, because electrolysis breaks the molecules up one by one: two water molecules give two molecules of hydrogen and one of oxygen, whatever their mass may be. The balance measures kilograms; the reaction counts molecules. This chapter explains how to go from one to the other, and why the quantity that makes it possible, the amount of substance, has a unit of its own in the International System: the mole.

## The idea of counting by weighing {#idea}

A shopkeeper who sells nails by weight does not count them one by one. He weighs a sample nail, weighs the bag, and divides. The method works because all the nails in the bag have the same mass, and because the mass of the bag is large enough to be measured precisely. Atoms satisfy both conditions even more sharply: all the atoms of a given isotope have the same mass, and any quantity of matter that can be weighed holds enormous numbers of them. Even when an element is a mixture of isotopes, the proportions are almost the same in every sample, and the average mass of an atom is constant.

Counting by weighing therefore needs two ingredients: the mass of an atom or a molecule, and a unit that makes enormous numbers of particles manageable. The first ingredient comes from relative atomic masses, the second from the mole.

## Relative atomic masses {#masse}

The masses of atoms are conveniently expressed by comparing them with one twelfth of the mass of a carbon-12 atom, the atomic mass unit, also called the dalton. The relative atomic mass of an element is the average mass of its atoms in this unit, and it is the number that appears in the periodic table: 1.008 for hydrogen, 12.011 for carbon, 15.999 for oxygen. It is a pure number, because it is a ratio between two masses.

The relative mass of a molecule is obtained by adding up the relative masses of its atoms. A water molecule, with two hydrogen atoms and one oxygen atom, has relative mass $2 \times 1.008 + 15.999 = {{mw|3}}$. An oxygen molecule, $\mathrm{O_2}$, has mass 31.998; a hydrogen molecule, $\mathrm{H_2}$, has mass 2.016. A water molecule therefore weighs about nine times as much as a hydrogen molecule and a little more than half as much as an oxygen molecule.

## The mole and the Avogadro constant {#mole}

The mole is the unit of amount of substance, one of the seven base quantities of the International System. Since 20 May 2019 its definition has been fixed through an exact number: one mole contains exactly $6.02214076\cdot10^{23}$ elementary entities. The entities have to be specified each time: they may be atoms, molecules, ions, electrons or other particles. The number of entities per mole is called the Avogadro constant,

$$N_A = 6.02214076\cdot10^{23}\un{mol^{-1}} ,$$

and the amount of substance $n$ of a sample that contains $N$ entities is $n = N/N_A$.

The value of the constant is not arbitrary. Until 2019 the mole was defined as the amount of substance that contains as many entities as there are atoms in 12 grams of carbon-12. The number fixed in 2019 is the value measured with that definition, with all the figures known at the time, so that old and new measurements remain compatible. The most useful consequence is that a mole of a substance has a mass in grams practically equal to the relative mass of its entities: a mole of carbon-12 weighs 12 grams to within a few parts in a billion.

::: figura libro-ponte
{"w":620,"h":200,"items":[{"t":"text","p":[95,45],"s":"scale","c":"muted","size":12},{"t":"text","p":[310,45],"s":"reactions","c":"muted","size":12},{"t":"text","p":[525,45],"s":"particles","c":"muted","size":12},{"t":"rect","p":[20,70,150,60],"c":"body","s":"mass m","size":15},{"t":"rect","p":[235,70,150,60],"c":"body","s":"amount n","size":15},{"t":"rect","p":[450,70,150,60],"c":"body","s":"number N","size":15},{"t":"arrow","p":[172,84,233,84],"c":"force","w":2.4,"s":": M","v":false,"i":false,"at":"mid","off":[0,-10],"size":13},{"t":"arrow","p":[233,116,172,116],"c":"force2","w":2.4,"s":"× M","v":false,"i":false,"at":"mid","off":[0,24],"size":13},{"t":"arrow","p":[387,84,448,84],"c":"force","w":2.4,"s":"× N","sub":"A","v":false,"i":false,"at":"mid","off":[-3,-10],"size":13},{"t":"arrow","p":[448,116,387,116],"c":"force2","w":2.4,"s":": N","sub":"A","v":false,"i":false,"at":"mid","off":[-3,24],"size":13},{"t":"text","p":[95,160],"s":"g","c":"ax","size":13},{"t":"text","p":[310,160],"s":"mol","c":"ax","size":13},{"t":"text","p":[525,160],"s":"pure number","c":"ax","size":13}]}
---
The bridge between the balance and the particles. To pass from mass to amount of substance we divide by the molar mass; to pass from amount of substance to number of entities we multiply by the Avogadro constant. The reverse routes use the inverse operations.
:::

## Molar mass {#massa-molare}

The molar mass $M$ of a substance is the mass of a mole of its entities. It is measured in grams per mole, and its numerical value coincides with the relative mass: water has a molar mass of {{mw|3}} grams per mole, molecular oxygen 31.998, molecular hydrogen 2.016. Molar mass links the mass of a sample to its amount of substance:

$$n = \frac{m}{M} .$$

This is the formula Amara adds to the register. A kilogram of ice contains

$$n = \frac{1000\un{g}}{{{mw|3}}\un{g/mol}} \approx {{n1|2}}\un{mol}$$

of water molecules, that is, about {{nm}} molecules. Since each molecule contains two hydrogen atoms, the same kilogram holds {{nh|1}} moles of hydrogen atoms. It must always be said which entities are meant: “{{n1|1}} moles” of what? Water molecules, hydrogen atoms or oxygen atoms are three different amounts in the same sample.

::: figura libro-entita
{"w":580,"h":220,"items":[{"t":"circle","p":[85,95,20],"c":"muted","s":"O","size":13},{"t":"circle","p":[60,121,12],"c":"body","s":"H","size":11},{"t":"circle","p":[110,121,12],"c":"body","s":"H","size":11},{"t":"text","p":[85,170],"s":"1 mol of H₂O molecules","c":"ax","size":13},{"t":"arrow","p":[150,105,240,105],"c":"muted","w":2,"s":"contains","v":false,"at":"mid","off":[0,-12],"size":12},{"t":"circle","p":[272,68,12],"c":"body","s":"H","size":11},{"t":"circle","p":[302,68,12],"c":"body","s":"H","size":11},{"t":"text","p":[328,73],"s":"2 mol of H atoms","c":"ax","size":13,"a":"start"},{"t":"circle","p":[287,138,19],"c":"muted","s":"O","size":13},{"t":"text","p":[328,143],"s":"1 mol of O atoms","c":"ax","size":13,"a":"start"},{"t":"text","p":[290,205],"s":"mass: 2 · 1.008 g + 15.999 g = 18.015 g","c":"force","size":13}]}
---
One mole of water molecules contains two moles of hydrogen atoms and one mole of oxygen atoms: three moles of atoms in all. The masses add up in the same way and give the molar mass of water.
:::

## From mass to particles and back {#conversioni}

Conversions between mass, moles and number of particles always go through the moles: molar mass links mass to moles, the Avogadro constant links moles to particles. The scheme is

$$m \;\xrightarrow{\;\div M\;}\; n \;\xrightarrow{\;\times N_A\;}\; N ,$$

and it is travelled backwards by multiplying by $M$ and dividing by $N_A$.

Two examples from the register show the road in both directions. The mass of a single water molecule is the molar mass divided by the Avogadro constant: about {{mg}} grams. A drop of water of five hundredths of a gram contains, for its part, about {{nd}} molecules. Between these two numbers lies the distance between the world of molecules and that of balances, and the mole serves precisely to cover it without getting lost among the exponents.

## How large a mole is {#grandezza}

The Avogadro number escapes intuition, and Elio Sartori, the teacher at the school, has a collection of comparisons to make it concrete. A mole of seconds lasts about nineteen million billion years, over a million times the age of the universe. A mole of grains of fine sand, each a tenth of a millimetre across, would have a volume of about three hundred billion cubic metres, enough to cover a region a hundred and fifty kilometres on a side with a layer more than ten metres thick. A mole of water molecules, by contrast, fits in a spoon: eighteen grams, about eighteen millilitres.

The contrast between these examples is the point. The Avogadro number is enormous because molecules are tiny, and the mole is chosen precisely so that a mole of common molecules has a mass of a few grams or a few tens of grams, the scale of laboratory balances. A mole is a manageable quantity of matter; it is the number of its particles that is beyond measure.

## Dirty ice {#purezza}

The ice of the craters is not pure water. The plant’s register reports that a kilogram of raw ice contains on average 6% by mass of regolith dust and a few thousandths of other trapped volatile substances. To count the water molecules, these impurities must first be taken out of the sum: a kilogram of raw ice contains about 940 grams of water, that is, about 52.2 moles instead of 55.5. The difference, over 5%, carries through to all the production forecasts, and neglecting it would mean promising oxygen that the cells will not produce. Bastien Leclerc’s laboratory checks the composition of the ice from each working face every week, weighing a sample before and after melting and filtering it.

## The mole in formulas and reactions {#formule}

A chemical formula can be read in two ways: as a ratio between atoms in a molecule and as a ratio between moles of atoms in a mole of substance. The formula $\mathrm{H_2O}$ says that a water molecule contains two hydrogen atoms and one oxygen atom, and also that a mole of water contains two moles of hydrogen atoms and one mole of oxygen atoms. In the same way a balanced chemical equation is read in molecules or in moles:

$$2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{H_2} + \mathrm{O_2} .$$

Two moles of water give two moles of hydrogen and one mole of oxygen. The {{n1|2}} moles of water in a kilogram of ice therefore give as many moles of hydrogen and half as many moles of oxygen: about {{mh|0}} grams of hydrogen and {{mo|0}} grams of oxygen. The sum, a thousand grams, is the starting mass, as conservation of mass requires: a good check on every calculation of this kind.

## How many figures {#cifre}

Calculations with moles use numbers with many figures, and it is worth deciding how many to keep. The Avogadro constant is exact; atomic masses are known to four or five significant figures; masses measured in the laboratory usually to three or four. The precision of the result is limited by the least precise datum: if the mass of the ice is known as “about a kilogram”, writing that it contains 55.508 moles of water is an excess of zeal. Amara’s register uses four figures, because the plant’s balances weigh the ice to within a tenth of a kilogram on loads of a few hundred.

## Check questions {#controllo}

::: esercizio Moles of what [base]
A sample contains 2.00 moles of oxygen molecules $\mathrm{O_2}$. How many moles of oxygen atoms does it contain? What is its mass?
>>> soluzione
Each molecule contains two atoms, so the moles of atoms are 4.00. The mass is $2.00 \times 31.998 \approx 64.0$ grams, the same whichever entity one chooses to count.
:::

::: esercizio A day’s ice [medio]
In one day the plant melts 350 kilograms of ice. How many moles of molecular oxygen can complete electrolysis produce? What mass?
>>> soluzione
The moles of water are $350{,}000/{{mw|3}} \approx 19{,}430$; the moles of $\mathrm{O_2}$ are half of that, about 9710, with a mass of about 311 kilograms. Check: oxygen is about 8/9 of the mass of water.
:::
