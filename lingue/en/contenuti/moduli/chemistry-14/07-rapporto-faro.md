---
id: m07
titolo: Two to one, but of what?
sottotitolo: A mistake noted in the register of the lighthouse of {{pianeta}}: the cylinders of the emergency fuel cell filled in a two-to-one ratio by mass instead of by moles, a lighthouse left in the dark after a few hours and a second sum done with an unbalanced equation
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: stoichiometric ratios between moles; mass-to-mass calculations; limiting reactant and excess reactant; chemical equations and balancing
fonti: J. Larminie, A. Dicks, Fuel Cell Systems Explained, 2nd edition, Wiley, 2003, chapter 2; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 4-1 and 4-4; Book of the galaxy, chapter “Stoichiometry and limiting reactant”, sections “Ratios between chemical amounts” and “Common mistakes”
---
## The note {#annotazione}

The lighthouse that marks the landing place of the vehicles at {{colonia}} has an emergency fuel cell, which lights the lantern when the solar panels are not enough, in the long nights of {{pianeta}}. The manual says to fill the cylinders “in a two-to-one ratio of hydrogen to oxygen”. A new keeper, on a first refuelling, loads four kilograms of hydrogen and two of oxygen, and notes in the register: “Cylinders loaded two to one, expected duration one week”. On the first night of dust haze, the lantern goes out after a few hours, with the hydrogen cylinder still almost full.

## Where the mistake lies {#errore}

The manual’s two-to-one ratio refers to moles, and therefore to molecules and to the volumes of the gases measured under the same conditions, as the equation says:

$$\mathrm{2\,H_2 + O_2 \longrightarrow 2\,H_2O} .$$

The keeper applied it to masses. But a molecule of oxygen weighs sixteen times as much as one of hydrogen, and two moles of hydrogen, four grams, react with one mole of oxygen, 32 grams. By mass the ratio is one to eight, a very long way from the manual’s two to one. With two kilograms of oxygen, that is, 62.5 moles, only 125 moles of hydrogen react, 0.25 kilograms; the other 3.75 kilograms of hydrogen stay in the cylinder, unused. Oxygen is the limiting reactant, and the energy produced is about a sixteenth of what the four kilograms of hydrogen could have given.

## The correct sum {#conto}

To make all four kilograms of hydrogen react, about 1984 moles, it takes 992 moles of oxygen, that is, about 31.7 kilograms: eight times the mass of the hydrogen. With these cylinders the cell would give, at an efficiency of sixty per cent, about 78 kilowatt-hours, enough for a week of nights with the lantern lit. With the cylinders loaded by the keeper it gave about five.

## The second note {#seconda}

Having noticed the mistake, the keeper tries to calculate how much water the cell should have produced, to check the collecting tank. The reaction is written as $\mathrm{H_2 + O_2 \rightarrow H_2O}$, without balancing it, and the conclusion is that every mole of oxygen gives one mole of water: 62.5 moles, about 1.1 kilograms. The tank contains 2.25 instead. The unbalanced equation halved the result, because on the right there was only one atom of oxygen against the two on the left. Balanced, the equation says that every mole of oxygen gives two moles of water, 125 moles, 2.25 kilograms, in agreement with the tank.

## A common-sense check {#buonsenso}

Henrique Lacerda uses the two notes in class, and asks how the keeper could have noticed sooner. For the first mistake, the check is the conservation of mass: two kilograms of oxygen and four of hydrogen cannot give six kilograms of water, because water contains eight times more oxygen than hydrogen, by mass. For the second, the check is to count the atoms before using an equation. In both cases a minute was enough.

## The correction in the register {#correzione}

Beneath the notes, the person in charge of maintenance has written two lines and corrected the manual. The ratio of hydrogen to oxygen is two to one by moles and by volume, one to eight by mass; on the cylinders, which are filled by weighing them, it should be given by mass. And no calculation is done with an unbalanced equation.

## Why eight {#otto}

The keeper wonders where that number, eight, comes from. The answer lies in the molar masses. In the equation $\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}$ the mole ratio is two to one; a mole of hydrogen weighs 2.016 grams, a mole of oxygen 32.00. Two moles of hydrogen therefore weigh 4.03 grams, and the ratio between the masses is $32.00/4.03 \approx 7.9$, about eight. In general the ratio between the masses of two reactants is the ratio between the moles multiplied by the ratio between the molar masses, and the two ratios coincide only when the molar masses are equal. The same eight reappears in water: a kilogram of water contains about 889 grams of oxygen and 111 of hydrogen.

## A mistake with a long history {#storia}

Mistakes in which a correct number is read as the wrong quantity are among the most expensive in engineering. In 1999 NASA’s Mars Climate Orbiter probe was lost as it entered the atmosphere of Mars: a program on the ground supplied the impulses of the thrusters in pound-force seconds, and the navigation software interpreted them as newton seconds. The error was a factor of 4.45, and none of the checks had caught it. The lighthouse keeper had made a mistake of the same family: the two to one was correct, but it had to be read in moles. Since then the lighthouse register has asked for the unit to be written beside every ratio. Henrique, reading the page, adds an observation for the class. If the keeper had filled the cylinders by measuring the volumes of the two gases at the same pressure and the same temperature, the two-to-one ratio would have been correct: by Avogadro’s principle, in gases the ratio between volumes coincides with that between moles. The same number, two to one, was right by volume and wrong by mass. This is why, in a ratio, the unit counts as much as the number.

## Questions {#esercizi}

::: esercizio The right mass [base]
How many kilograms of oxygen are needed to make 2.5 kilograms of hydrogen react in the cell?
>>> soluzione
$2.5 \times 8 = 20$ kilograms, with the mass ratio one to eight. In moles: 1240 of hydrogen, 620 of oxygen, that is, 19.8 kilograms.
:::

::: esercizio The right volume [base]
If the gases were measured by volume, at the same temperature and pressure, how many litres of oxygen would be needed for 100 litres of hydrogen?
>>> soluzione
Fifty litres: at equal temperature and pressure, volumes are in the same ratio as moles.
:::

::: esercizio Another lighthouse [base]
The cylinders of a second lighthouse contain three kilograms of hydrogen. How much oxygen is needed to consume it all in the cell?
>>> soluzione
Three kilograms of hydrogen are 1488 moles; it takes 744 moles of oxygen, about 23.8 kilograms.
:::
