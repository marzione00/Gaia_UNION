---
id: m12
titolo: Hydrogen or methane
sottotitolo: An estimate with bond enthalpies of the energy released by the two propellants of the shuttles of {{pianeta}}, per kilogram and per cubic metre, and of how much the oxygen produced on site counts
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: bond enthalpies and enthalpies of reaction; multiple bonds and bond order; orders of magnitude; dissociation energy and zero-point energy
fonti: G. P. Sutton, O. Biblarz, Rocket Propulsion Elements, 9th edition, Wiley, 2017, chapters 3 and 5; K. Schmidt-Rohr, Why combustions are always exothermic, yielding about 418 kJ per mole of O2, Journal of Chemical Education 92 (2015) 2094-2099; M. W. Chase Jr., NIST-JANAF Thermochemical Tables, 4th edition, Journal of Physical and Chemical Reference Data, Monograph 9, 1998; L3Harris, RL10 engine data sheet, 2024; Book of the galaxy, chapter “Covalent bonding and bond energy”, section “Bond energies and reactions”
---
## The choice {#scelta}

Near the propellant depot of {{colonia}} opens a young crater, a few tens of metres across, dug by a recent impact in a regolith that is still pale. Lautaro Salgado, the engineer who manages the depot, walks past it every morning, and the crater reminds him how much energy can be released in an instant when something goes wrong. Now he has to propose to the council the propellant for the new shuttles: liquid hydrogen or liquid methane, both to be burnt with the plant’s oxygen. Before consulting the engine tables, Lautaro makes an estimate with bond enthalpies, to understand where the differences come from.

## Hydrogen {#idrogeno}

The reaction is $\mathrm{H_2} + \tfrac12\,\mathrm{O_2} \rightarrow \mathrm{H_2O}$. One bond between hydrogens is broken, 436 kilojoules per mole, and half a double bond between oxygens, 249; two bonds between oxygen and hydrogen are formed, 463 each. The balance is

$$\Delta H \approx (436 + 249) - 2 \times 463 = -241 \ \text{kJ/mol},$$

very close to the measured value for gaseous water, $-241.8$. A mole of reactants weighs about 18 grams, so the stoichiometric mixture releases about 13.4 megajoules per kilogram.

## Methane {#metano}

The reaction is $\mathrm{CH_4} + 2\,\mathrm{O_2} \rightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O}$. Four bonds between carbon and hydrogen are broken, 413 each, and two double bonds between oxygens, 498 each: 2648 kilojoules in all. The two double bonds of carbon dioxide are formed, 799 each, and four bonds between oxygen and hydrogen: 3450 in all. The balance is about $-802$ kilojoules per mole, almost exactly the measured value. A mole of reactants weighs about 80 grams, and the mixture releases about 10.0 megajoules per kilogram.

The difference between the two propellants comes largely from mass: hydrogen brings bonds to be broken with extremely light atoms, while the carbon of methane adds twelve units of mass for every molecule. Per kilogram of mixture hydrogen wins, by about a third.

## Where the energy comes from {#origine}

Lautaro points out a detail that makes the estimate instructive. In both combustions the bond that breaks most easily, in proportion, is that of the oxygen molecule: a double bond worth 498 kilojoules, that is, 249 for every shared pair of electrons, while the double bond between carbon and oxygen in carbon dioxide is worth 799 and a single bond between oxygen and hydrogen 463. The oxygen molecule is unusually weak for a double bond, and the products that contain oxygen bound to hydrogen or carbon are much more stable. It is this difference that makes almost all combustions with oxygen exothermic, and that makes organic fuels release almost the same energy for every mole of oxygen consumed. Klaus Schmidt-Rohr, analysing more than five hundred compounds in 2015, found an average value of about 418 kilojoules per mole of oxygen, with liquid water among the products; for methane, with gaseous water, the estimate gives about 401. The molecular orbitals, discussed in the third chapter, explain why the oxygen bond is so weak: two of its electrons occupy antibonding orbitals.

## From energy to speed {#velocita}

If all the chemical energy were turned into kinetic energy of the exhaust gases, their speed would be $v = \sqrt{2E}$, with $E$ the energy per kilogram: about 5.2 kilometres a second for hydrogen, 4.5 for methane. Real engines stay below these limits, because part of the products stays dissociated at the temperatures of the chamber, part of the energy stays as heat in the expelled gases and the nozzle does not expand the gases to infinity. The most widespread hydrogen engine in upper stages reaches a specific impulse of about 465 seconds in a vacuum, that is, an effective speed of about 4.6 kilometres a second; the best methane engines reach about 380 seconds, or 3.7. The ratio between the real speeds, about 1.22, is slightly larger than the estimated one, about 1.16, because the exhaust gases of hydrogen are lighter as well and expand better.

## Per cubic metre {#volume}

The picture changes when one looks at the volume of the tanks. Liquid hydrogen has a density of barely 71 kilograms per cubic metre, liquid methane about 423, liquid oxygen 1141. A stoichiometric mixture of liquid hydrogen and oxygen has an average density of about 430 kilograms per cubic metre and contains about 5.7 gigajoules per cubic metre; that of methane and oxygen, with an average density of about 850, contains about 8.5. Hydrogen tanks are therefore much larger and heavier for the same energy, and hydrogen, which boils at 20 kelvins, requires much better insulation than methane, which boils at 112.

## The colony’s sum {#colonia}

On {{pianeta}} oxygen is produced on site, while hydrogen and methane have to be partly imported: the plant produces some hydrogen from the traces of water in the regolith, but there is no local source of carbon. What counts, then, is the fraction of the propellant mass that has to be imported. Engines work far from the stoichiometric ratio, and to protect the walls of the chamber they burn an excess of fuel, with about 5.9 kilograms of oxygen per kilogram of hydrogen and about 3.6 per kilogram of methane. The imported fraction is therefore about one seventh for hydrogen and a little over a fifth for methane. On this point hydrogen wins a second time.

## The recommendation {#raccomandazione}

Lautaro recommends hydrogen for the shuttles that ply to and from orbit, where mass and energy per kilogram count, and methane for the surface vehicles, where compact tanks and simpler storage count more. The estimate with bond enthalpies, accurate to within a few percentage points in these two cases, is enough to explain the origin of the differences; the details of the engines decide their exact value.

## Questions {#esercizi}

::: esercizio The combustion of the monoxide [base]
Estimate with bond enthalpies the energy released by the reaction $\mathrm{CO} + \tfrac12\,\mathrm{O_2} \rightarrow \mathrm{CO_2}$, knowing that the triple bond of carbon monoxide is worth 1072 kilojoules per mole.
>>> soluzione
1072 and 249 kilojoules are spent in breaking bonds, 1321 in all; two double bonds of 799 are formed, that is, 1598. The balance is about $-277$ kilojoules per mole; the measured value is $-283$.
:::

::: esercizio The tank [medio]
A shuttle has to take on 4000 megajoules of chemical energy. What volume of stoichiometric mixture is needed with hydrogen and what with methane, according to the module’s values per cubic metre?
>>> soluzione
With hydrogen $4000/5700 \approx 0.70$ cubic metres; with methane $4000/8500 \approx 0.47$ cubic metres, about a third less.
:::
