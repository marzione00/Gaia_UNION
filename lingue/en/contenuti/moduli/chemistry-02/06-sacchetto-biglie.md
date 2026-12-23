---
id: m06
titolo: The bag of marbles
sottotitolo: The average atomic mass explained with a bag of marbles of two types, and the three points at which the analogy stops working
tipo: analogia
livello: base
minuti: 25
luogo: minore:cippo
concetti: average atomic mass; isotopic abundance; isotopes; mass defect and binding energy; atomic mass unit
fonti: T. Prohaska et al., Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; J. Meija et al., Isotopic compositions of the elements 2013 (IUPAC Technical Report), Pure and Applied Chemistry 88 (2016) 293-306; Book of the galaxy, chapter “Atoms, isotopes and average mass”, paragraph “The average atomic mass”
c-n1: 760
c-n2: 240
c-mt: n1*35+n2*37
c-mm: mt/(n1+n2)
c-dmc: 17*1.007825+18*1.008665-34.968853
---
## The game at the marker stone {#gioco}

Beside the marker stone that marks the boundary of the land of {{colonia}}, Lucía Ferraro is waiting for a group of students for an open-air lesson, with their pressurised suits on and a canvas bag full of marbles. The marbles are of two types, indistinguishable in appearance: some weigh 35 grams, the others 37. In the bag there are a thousand of them, but nobody knows how many of each type. Lucía asks how much a marble weighs on average.

One student proposes taking the average of 35 and 37 and answers 36. Another weighs the bag, finds {{mt|0}} grams once the canvas has been subtracted, and divides by a thousand: the average mass is {{mm|3}} grams. The second is right, and the difference between the two answers is the heart of the lesson: the average that counts is the one weighted by the number of marbles of each type. In the bag there are {{n1|0}} light marbles and {{n2|0}} heavy ones, and the average mass is

$$\bar m = \frac{{{n1|0}} \times 35 + {{n2|0}} \times 37}{1000} \approx {{mm|3}}\ \text{g} .$$

## Where the analogy works {#funziona}

The marbles behave like the isotopes of chlorine. Natural chlorine is a mixture of about 76% of chlorine-35 and 24% of chlorine-37: in a large enough sample, the average mass of an atom is that of a marble of the bag, an average weighted by the abundances. The number read in the periodic table, 35.45, is the average mass of a chlorine atom in atomic mass units.

The analogy makes three properties of the average mass evident. The first is that no marble weighs {{mm|2}} grams: the average is a property of the bag, which no single marble possesses. The second is that the average depends on the proportions: a bag with more heavy marbles would have a higher average. The third is that, if the proportions are always the same, the average makes it possible to count by weighing. A warehouseman who knows that every bag has the same composition can count the marbles in an enormous sack by weighing it and dividing by the average mass, without opening it. This is exactly what a chemist does when he weighs 35.45 grams of chlorine knowing that he has a precise number of atoms.

A fourth property concerns small variations. If a supplier of marbles mixed slightly more heavy marbles into his bags, the average would rise a little, and anyone counting by weight would be slightly wrong. Isotopic abundances too vary a little from one material to another, and IUPAC gives for some elements an interval of average masses instead of a single value.

## First limit: whole marbles {#limite1}

The marbles of the bag weigh exactly 35 and 37 grams. The atoms of chlorine-35 and chlorine-37 have instead masses of 34.96885 and 36.96590 units, close to whole numbers but different from them. If the marbles were made of nucleons, each of about one unit, the mass of an atom ought to be the sum of the masses of its constituents. Chlorine-35 has 17 protons, 18 neutrons and 17 electrons, which when separate would have a mass of about 35.289 units; the atom weighs about {{dmc|3}} less. The difference is the energy that holds the nucleus together, expressed as mass: an aspect that no bag of marbles can represent, because marbles put together do not lose weight.

## Second limit: atoms can be counted in another way {#limite2}

In the bag direct counting and weighing are two alternative ways of finding out the composition. For atoms direct counting is impossible with a balance, but the mass spectrometer does something similar: it separates the atoms by mass and measures their proportions. It is as if one could pour the marbles into a funnel that sends the light ones to the left and the heavy ones to the right, and count the two heaps. The analogy still works, but one has to add an instrument that marbles do not require.

## Third limit: isotopes are not quite the same {#limite3}

The light marbles and the heavy ones are equal in everything except their weight, and behave in the same way in every circumstance. The isotopes of an element have almost identical chemical properties, with small differences. Molecules with lighter isotopes vibrate faster, evaporate a little more easily, diffuse more rapidly and react at slightly different rates. This is why natural processes, such as the evaporation of water or the growth of an organism, partially separate isotopes: it is isotopic fractionation, a phenomenon that has no equivalent among marbles. For light elements such as hydrogen, where deuterium weighs twice as much as protium, the effect is large; for heavy elements it is almost imperceptible.

## The right use of the analogy {#uso}

The bag of marbles is a good way of understanding why the average atomic mass is not a whole number, why it corresponds to no real atom and why it makes it possible to count by weighing. It has to be set aside when one wants to understand why the masses of single isotopes are not whole numbers, which requires binding energy, or why the abundances change a little from one material to another, which requires isotopic fractionation and nuclear processes. At the end of the lesson Lucía points out one last difference: in a bag there are a thousand marbles, in a gram of chlorine about seventeen thousand billion billion atoms, and at those numbers the average is stable to the last figure that can be measured.

## Check questions {#controllo}

::: esercizio The second bag [base]
A second bag contains 500 marbles of 35 grams and 500 of 37. What is the average mass? Why in this case does the arithmetic mean of 35 and 37 give the right result?
>>> soluzione
The average mass is 36 grams. The arithmetic mean of the two values coincides with the weighted average only when the two types are present in equal numbers, because the weights are equal. For chlorine, with 76% and 24%, the weights are different and the arithmetic mean is wrong.
:::

::: esercizio Counting by weighing [medio]
A sack contains marbles with the same composition as the first bag and has a net mass of 71.2 kilograms. Roughly how many marbles does it contain? Which hypothesis is necessary?
>>> soluzione
Dividing by the average mass, {{mm|3}} grams, one obtains about 2000 marbles. The hypothesis is that the proportion between light and heavy marbles is the same as in the sample bag; if there were more heavy marbles in the sack, the number would be overestimated.
:::
