---
id: m07
titolo: Two to one, but in what
sottotitolo: A hydrogen torch set by reading the coefficients of the equation as if they were masses, and the calculation that shows how far off it is
tipo: errore
livello: base
minuti: 25
luogo: sito:serre
concetti: mole ratios in reactions; molar mass; conversions between mass, moles and particles; amount of substance
fonti: P. Atkins, L. Jones, L. Laverman, Chemical Principles. The Quest for Insight, 7th edition, W. H. Freeman, 2016, chapter “Fundamentals”, sections on stoichiometry; NFPA 2, Hydrogen Technologies Code, National Fire Protection Association, 2023 edition, for the flammability limits of hydrogen; Book of the galaxy, chapter “The mole and the amount of substance”, paragraph “Common mistakes”
c-nh: 2/2.016
c-no: 1/31.998
c-rm: nh/no
c-ex: rm/2
c-rs: 31.998/(2*2.016)
c-hb: nh-2*no
c-ph: hb/nh*100
---
## The reasoning {#ragionamento}

In the greenhouses of {{colonia}} a technician has to weld a steel pipe with a torch fed by hydrogen and oxygen, the two gases the electrolysis plant produces every day. The torch has two flow regulators, calibrated in grams per minute. The technician remembers the equation for the combustion of hydrogen, written so many times at school,

$$2\,\mathrm{H_2} + \mathrm{O_2} \rightarrow 2\,\mathrm{H_2O} ,$$

and draws a simple rule from it: two parts of hydrogen to one of oxygen. He sets the flows to two grams a minute of hydrogen and one gram a minute of oxygen, lights the torch and notices that the flame is weak and pale and hardly heats the metal. He suspects a defect in the nozzle and calls Bastien Leclerc.

## Why it seems convincing {#plausibile}

The reasoning starts from a correct equation and a true observation: in the reaction, for every oxygen molecule, two hydrogen molecules react. The next step, turning “two molecules to one” into “two grams to one”, looks harmless because in everyday life recipes are given in mass or in volume, and a recipe that says “two parts flour to one part sugar” is carried out with the scales. The chemical equation has the look of a recipe, and it is read as one.

There is also an aspect of language. People commonly say that water is made of “two parts hydrogen and one part oxygen”, and the phrase does not specify what kind of parts these are. Applied to atoms it is right; applied to mass it is wrong by a factor of sixteen.

## Where it goes wrong {#errore}

The coefficients of a chemical equation are ratios between numbers of molecules, that is, between amounts of substance. To go over to masses, each coefficient must be multiplied by the molar mass of the corresponding substance. Two moles of hydrogen have a mass of $2 \times 2.016 = 4.032$ grams; one mole of oxygen has a mass of 31.998 grams. The stoichiometric mass ratio of oxygen to hydrogen is therefore

$$\frac{m_{\mathrm{O_2}}}{m_{\mathrm{H_2}}} = \frac{31.998}{4.032} \approx {{rs|2}} :$$

about eight grams of oxygen for every gram of hydrogen, the opposite of what the technician thought.

With the flows set by the technician, {{nh|3}} moles of hydrogen and {{no|4}} moles of oxygen enter the torch every minute. The ratio between the moles is about {{rm|1}} to 1, instead of 2 to 1: the hydrogen is about {{ex|0}} times more than the oxygen can burn. Almost all the hydrogen, about {{ph|0}}%, leaves the torch unburnt. The little combustion that does take place heats a large mass of inert gas, and the flame stays cold: hence the pale flame.

## Why it is dangerous {#pericolo}

The weak flame is the lesser harm. The unburnt hydrogen spreads through the greenhouse, where the indoor air contains oxygen for the plants and for people. Hydrogen forms flammable mixtures with air over a very wide range of concentrations, roughly from 4 to 75% by volume, and a mixture of this kind can be ignited by the faintest spark. A torch that discharges almost two grams of hydrogen a minute into the room, almost a mole, fills a closed space with flammable gas in times that depend on the volume and the ventilation. For this reason the standards on the use of hydrogen require concentration sensors and ventilation in the rooms where it is used.

Bastien closes the valves, airs the room and redoes the calculation with the technician.

## The correction {#correzione}

The safe way to set a torch is to start from the moles. One chooses the quantity of hydrogen to burn, calculates the quantity of oxygen needed with the mole ratio of the equation, and converts both into mass with the molar masses. To burn one gram of hydrogen a minute, that is, about 0.496 moles, it takes 0.248 moles of oxygen, or about 7.94 grams. In practice torches work with a slight excess of one of the two gases, depending on the job to be done, but the excess is a few per cent, very far from the factor of sixteen of the first setting.

Bastien also suggests a check to be done in one’s head before setting any mixture: the sum of the masses of the reactants must equal the mass of the product, and the product of one gram of hydrogen with eight grams of oxygen is nine grams of water. If the masses do not come right with a reasonable ratio, the coefficients have been read in the wrong way.

## If the regulators had been volumetric {#volumi}

The calculation holds a surprise. Many torches have regulators calibrated in litres per minute instead of grams. For gases, at equal temperature and pressure, volume is proportional to the number of molecules, as Avogadro’s law states: two litres of hydrogen contain twice as many molecules as one litre of oxygen, under the same conditions. With volumetric regulators, then, the technician’s rule, two parts of hydrogen to one of oxygen, would have been right. It is right historically too: at the beginning of the nineteenth century Joseph Louis Gay-Lussac observed that gases react in simple ratios of volume, and it was this very observation that suggested to Amedeo Avogadro that equal volumes of different gases contain the same number of particles.

The technician’s mistake, then, lay in applying to flows measured in mass a rule that holds for moles and, in the case of gases, for volumes; the number two was right. It is a good example of how a rule that is correct in one context becomes dangerous when its foundation is forgotten.

## A mistake that returns {#ritorno}

The same mistake appears in different forms throughout the colony. Someone prepares a nutrient solution reading a formula as if the subscripts were masses, someone calculates the shuttle’s propellant using the coefficients as kilograms, someone estimates the quantity of oxygen in water thinking it is a third of the mass because oxygen atoms are a third of the atoms. In every case the cure is the same: formulas and equations count particles; weighing needs molar masses.

## Check questions {#controllo}

::: esercizio The oxygen in water [base]
Oxygen atoms are a third of the atoms in a water molecule. What fraction of the mass of water is oxygen?
>>> soluzione
The mass fraction is $15.999/18.015 \approx 0.888$, about 89%. The third concerns the number of atoms; the mass depends also on the mass of each atom, and an oxygen atom weighs about sixteen times as much as a hydrogen atom.
:::

::: esercizio Methane [medio]
In the combustion of methane, $\mathrm{CH_4} + 2\,\mathrm{O_2} \rightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O}$, how many grams of oxygen are needed for one gram of methane?
>>> soluzione
One gram of methane is $1/16.04 \approx 0.0623$ moles; twice as many moles of oxygen are needed, 0.1247, that is, about 3.99 grams. The coefficient 2 becomes a mass ratio of about 4, because the oxygen molecule weighs twice as much as the methane molecule.
:::
