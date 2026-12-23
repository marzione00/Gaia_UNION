---
id: m07
titolo: Half a neutron
sottotitolo: A number read in the periodic table, a chlorine atom with 18.45 neutrons and the confusion between mass number and average atomic mass
tipo: errore
livello: base
minuti: 25
luogo: minore:affioramento
concetti: atomic number and mass number; average atomic mass; isotopes; isotopic abundance; protons, neutrons and electrons
fonti: IUPAC, Compendium of Chemical Terminology (Gold Book), entries “mass number”, “relative atomic mass” and “isotope”; T. Prohaska et al., Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; Book of the galaxy, chapter “Atoms, isotopes and average mass”, paragraph “Common mistakes”
c-x35: (37-35.45)/(37-35)*100
c-x37: 100-x35
---
## The reasoning {#ragionamento}

During a stop beside an outcrop of white salts, a few kilometres from {{colonia}}, Matteo Brizzi reads the word “chlorides” on the label of a sample and decides to do an exercise in his head. The periodic table gives chlorine atomic number 17 and atomic mass 35.45. The mass number is the sum of protons and neutrons; the protons are 17; so the neutrons are $35.45 - 17 = 18.45$. Matteo stops: an atom cannot contain forty-five hundredths of a neutron. He concludes that the table must contain some strange rounding, or that the neutrons of chlorine are particles different from those of the other elements. He notes it in the diary as a question for Ingrid.

## Why it seems convincing {#plausibile}

The reasoning starts from a correct rule, $N = A - Z$, and from a figure taken from an authoritative source. Every step, taken by itself, seems in order. For many elements, moreover, the procedure gives almost the right number: for carbon the atomic mass is 12.011 and the calculation gives about six neutrons, for oxygen 15.999 and about eight, for sodium 22.990 and about twelve. The habit of treating the atomic mass as a rounded mass number works for elements dominated by a single isotope, and leads one to think that it always works.

There is also an ambiguity of language. “Mass number” and “atomic mass” both contain the word mass, and the first chapters of many books say that the mass of an atom, in atomic mass units, is roughly equal to its mass number. The statement is right for a single isotope, and becomes wrong when it is applied to the average mass of an element with several isotopes.

## Where it goes wrong {#errore}

The error lies in confusing two different quantities. The mass number $A$ is a whole number that refers to a precise nuclide: it counts the nucleons of a nucleus. The atomic mass that appears in the periodic table is the average mass of the atoms of the element, weighted by the abundances of its isotopes: it refers to a population of atoms. Subtracting the atomic number from an average gives the average number of neutrons per atom, which can perfectly well be fractional, like the average number of children per family. No atom has 18.45 neutrons.

Chlorine has two stable isotopes. Chlorine-35, with 18 neutrons, makes up about 76% of the atoms; chlorine-37, with 20 neutrons, 24%. The average number of neutrons is $0.76 \times 18 + 0.24 \times 20 \approx 18.5$, and the average mass is about 35.45. Matteo correctly calculated an average number, and interpreted it as if it were the number of neutrons of each atom.

## The correction {#correzione}

Ingrid answers in the diary with an exercise. If chlorine had only the isotopes 35 and 37, and if their masses were exactly 35 and 37, what fraction of chlorine-37 would give an average of 35.45? Denoting by $x$ the fraction of chlorine-37,

$$35\,(1 - x) + 37\, x = 35.45 \quad\Rightarrow\quad x = \frac{35.45 - 35}{37 - 35} \approx 0.23 .$$

The result, about {{x37|0}}% of chlorine-37 and {{x35|0}}% of chlorine-35, is close to the true abundances. The small difference comes from having used whole-number masses: the true masses, 34.969 and 36.966, give with the true abundances exactly 35.45. The exercise shows that the average mass contains the information on the proportions of the isotopes, and that the fractional number is not a defect of the table.

## A related error {#parente}

In the same diary Matteo had written, a few days earlier, that magnesium, with an average mass of 24.305, “is made almost entirely of magnesium-24 and for the rest of magnesium-24.5”. It is the same error in a different form: imagining that the decimal part of the average corresponds to an intermediate isotope. Magnesium has three isotopes, with mass numbers 24, 25 and 26, and the weighted average falls at 24.305 because 79% of the atoms have mass 24 and the rest is divided between 25 and 26. Isotopes always have whole mass numbers; it is averages that are fractional.

## What the table really reports {#tavola}

An accurate periodic table gives some clues about the nature of its numbers. Atomic masses are written with a number of figures that reflects the natural variability and the uncertainty of the measurement: chlorine with four figures, fluorine with eleven, because fluorine, having a single isotope, has an average mass known with great precision. For some elements the most recent tables give an interval, such as from 35.446 to 35.457 for chlorine, as a reminder that samples of different origin have slightly different abundances. For elements without stable isotopes, such as technetium or promethium, the table gives instead in square brackets the mass number of the longest-lived isotope, because an average mass would make no sense for an element whose composition changes over time. Reading these details avoids treating all the numbers of the table in the same way.

## How to avoid it {#evitare}

Ingrid suggests two rules. The first: before using a number taken from the periodic table, ask whether it refers to an atom or to an element. The atomic number refers to every atom of the element; the atomic mass to an average. The second: when a result contains a fraction of a particle, the calculation has mixed an average quantity with an individual one. In that case it is worth going back and explicitly writing down the isotopes with their abundances.

## Check questions {#controllo}

::: esercizio Boron [base]
Boron has atomic number 5 and atomic mass 10.81. How many neutrons does a boron atom have? Answer by distinguishing the cases.
>>> soluzione
It depends on the isotope: boron-10 has 5 neutrons, boron-11 has 6. About 80% of the atoms are boron-11, and the average number of neutrons, about 5.8, belongs to no single atom. Answering “5.81” repeats Matteo’s error.
:::

::: esercizio Fluorine [medio]
Fluorine has atomic mass 18.998. Can one conclude, with Matteo’s reasoning, that every fluorine atom has about 10 neutrons? Why does the reasoning give the right answer in this case?
>>> soluzione
Yes, every fluorine atom has 10 neutrons, because fluorine has a single stable isotope, fluorine-19. When an element has a single isotope, the average mass coincides with the mass of that isotope, and subtracting the atomic number from the nearest whole number gives the right number of neutrons. The reasoning reaches the right answer by coincidence, because the principle on which it rests is still wrong.
:::
