---
id: m07
titolo: The formula written on one line
sottotitolo: An apprentice at the atmospheric processors of {{colonia}} designs a water scrubber for the air of the southern lighthouse, convinced that carbon dioxide and sulfur dioxide have the same shape, and discovers why a lone pair changes everything
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: electron groups and AXE notation; multiple bonds and unpaired electrons; shape and polarity; vector sum of dipoles; orders of magnitude
fonti: R. Sander, Compilation of Henry’s law constants (version 5.0.0) for water as solvent, Atmospheric Chemistry and Physics 23 (2023) 10901-12440; R. J. Gillespie, Teaching molecular geometry with the VSEPR model, Journal of Chemical Education 81 (2004) 298-304; Book of the galaxy, chapter “Molecular geometry and VSEPR”, section “Common mistakes”
c-co2p: 100*co2
---
## The project {#progetto}

The southern lighthouse of {{pianeta}} has a small sealed room, where two technicians spend their watches. The air of the room comes from outside through a filter, and on days when the plume of the fumaroles reaches that far the filter lets through a little sulfur dioxide. An apprentice at the atmospheric processors is given the task of designing a scrubbing system: a column in which the air rises through a fine rain of water, which holds back the soluble gases. In the same report the apprentice proposes using the column also to lower the carbon dioxide of the outside air, {{co2p|1}} per cent, too high to be breathed for long.

## The reasoning {#ragionamento}

The apprentice writes the two formulas side by side, $\mathrm{O{=}C{=}O}$ and $\mathrm{O{=}S{=}O}$, and observes that they are identical in form: a central atom, two oxygens, two double bonds, all on one line. The conclusion drawn is that the two molecules have the same linear shape and the same polarity, and that the water column will hold back carbon dioxide with the same efficiency as sulfur dioxide. The dimensions of the column are calculated for sulfur dioxide and applied to both gases.

## Where the mistake lies {#errore}

Íñigo Arriaga, the technician in charge of the processors, reads the report and sends it back with a question: how many valence electrons does each molecule have? Carbon dioxide has sixteen. The carbon brings four and uses them all in the two double bonds: around it there are two groups, and the molecule is linear. Sulfur dioxide has eighteen, two more, because sulfur brings six. After forming the bonds with the two oxygens, the sulfur keeps a lone pair. Around the sulfur there are therefore three groups, with a trigonal arrangement, and the molecule, seen through the atoms alone, is bent, with an angle of about 119 degrees.

Written on one line, the formula of sulfur dioxide hides the lone pair and with it the shape. The complete Lewis structure, with all the electrons, shows it; the VSEPR model draws the consequence.

## The consequence for the column {#conseguenza}

In carbon dioxide the two bond dipoles, equal and opposite, cancel out: the molecule is non-polar. In sulfur dioxide the two dipoles form an angle and add up: the molecule has a moment of 1.63 debyes. The difference shows in the solubility in water: at 25 degrees one bar of sulfur dioxide dissolves about 1.2 moles of it per litre, one bar of carbon dioxide about 0.034, about thirty-five times less. A column sized to hold back sulfur dioxide would let almost all the carbon dioxide through.

Íñigo’s calculation is simple. The outside air contains {{co2p|1}} per cent of carbon dioxide, that is, a partial pressure of about nine hundredths of a bar. To dissolve the carbon dioxide of one cubic metre of air would take more than a thousand litres of water, while for the sulfur dioxide, present in traces and much more soluble, a few litres are enough. For carbon dioxide the water column is the wrong choice; what is needed is an absorbent that reacts chemically with it, such as a basic solution or a solid that binds it, and indeed the colony’s processors use this solution.

## The second hidden mistake {#secondo}

In the same report the apprentice had written that the water used in the column, being made of $\mathrm{H{-}O{-}H}$ molecules, is linear like carbon dioxide, but polar because the bonds between oxygen and hydrogen are polar. Íñigo marks this sentence too. Water is polar precisely because it is bent. The oxygen has two lone pairs, four groups in all, and the molecule is bent at 104.5 degrees. A linear molecule with two equal bonds would be non-polar, whatever the polarity of its bonds.

## A check the apprentice could have made {#controllo}

Íñigo also shows the apprentice a way of noticing the mistake without drawing anything: comparing the data. Sulfur dioxide boils at $-10$ degrees, carbon dioxide sublimes at $-78$. Two molecules of similar mass, 64 and 44 grams per mole, that differ by almost seventy degrees in the temperature at which they pass to the gaseous state, must attract one another in very different ways; sulfur dioxide, which is polar, attracts neighbouring molecules with its dipoles, carbon dioxide does not. A table of physical properties, consulted before designing, would have signalled that the two molecules could not have the same shape.

## The rule {#regola}

The corrected report comes back to Íñigo’s desk a week later, with a rule written in red on the first page: before talking about the shape of a molecule, write the complete Lewis structure and count all the electron groups around the central atom, lone pairs included. A formula drawn on one line is a list of atoms and bonds; the shape has to be worked out.

## Questions {#esercizi}

::: esercizio Two similar molecules [base]
Carbon disulfide, $\mathrm{CS_2}$, and ozone, $\mathrm{O_3}$, have three atoms each. Predict their shapes and say which of the two is polar.
>>> soluzione
$\mathrm{CS_2}$ has sixteen valence electrons, like carbon dioxide: two groups, linear, non-polar. $\mathrm{O_3}$ has eighteen, like sulfur dioxide: three groups on the central oxygen, bent, polar.
:::

::: esercizio How much water [medio]
With a Henry constant of 0.034 moles per litre per bar, how many moles of carbon dioxide dissolve in one litre of water in contact with air containing it at a partial pressure of 0.09 bars? How many are there in one cubic metre of that air at 25 degrees?
>>> soluzione
$0.034 \times 0.09 \approx 0.0031$ moles per litre. In one cubic metre of air there are $pV/RT = 9000 \times 1/(8.314 \times 298) \approx 3.6$ moles: it would take more than a thousand litres of water to dissolve them.
:::
