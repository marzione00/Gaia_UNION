---
id: m18
titolo: Where thermodynamics is not enough
sottotitolo: Overpotentials, mixed potentials and other limits of the calculation
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: overpotential; Nernst equation; standard reduction potential; electrolysis; corrosion; electromotive force
fonti: J. Tafel, Über die Polarisation bei kathodischer Wasserstoffentwicklung, Zeitschrift für physikalische Chemie 50 (1905) 641-712; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2nd edition, Wiley, 2001, chapters 1 and 3; D. A. Jones, Principles and Prevention of Corrosion, 2nd edition, Prentice Hall, 1996, chapter 3; M. Pourbaix, Atlas of Electrochemical Equilibria in Aqueous Solutions, NACE, 1974; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “Common mistakes”
---

## What the calculation promises {#promette}

Standard potentials and the Nernst equation give the direction of reactions and the potential at equilibrium, and anyone who uses them without caution draws three wrong conclusions from them.

The first is that a reaction with a positive electromotive force happens. The second is that electrolysis requires the calculated voltage. The third is that a measured potential corresponds to an identifiable couple.

The electrode notebook gathers the five cases in which the thermodynamic calculation departs from reality, and Beatrix Keller has everyone who enters the plant copy them out.

## First case: overpotential {#sovratensione}

It is the most important case and the one that decides the design of the plants.

For an electrode reaction to proceed at a useful speed a voltage greater than the equilibrium one is needed, and the supplement is called **overpotential**. Its size depends on the material of the electrode, on the current density and on the reaction.

The relation between overpotential and current density was established by Julius Tafel in 1905:

$$\eta = a + b\log j ,$$

where $j$ is the current density and $b$, called the Tafel slope, is typically between 0.03 and 0.12 volts per decade.

The logarithmic dependence has a consequence that is worth fixing: multiplying the current by ten costs only one more Tafel slope in voltage. A plant can therefore work at high current densities without paying for them in proportion, and it is the reason why industrial cells work at currents that in the laboratory would seem enormous.

The table gathers the overpotentials for the evolution of hydrogen on different materials, at a current density of 1,000 amperes per square metre.

| Material | Overpotential (V) |
|---|---|
| platinised platinum | 0.07 |
| smooth platinum | 0.29 |
| nickel | 0.42 |
| iron | 0.56 |
| copper | 0.80 |
| zinc | 1.06 |
| mercury | 1.30 |

The gap of 1.2 volts between platinum and mercury is enormous, and it decides which processes are possible. The electrolytic production of zinc exists only because the overpotential of hydrogen on zinc is extremely high: without it, at the deposition potential of zinc hydrogen would evolve instead of metal being deposited.

## Second case: the reaction that does not happen {#nonavviene}

Many reactions with a positive electromotive force are not observed, because their speed is negligible.

The example that the notebook gives is the oxidation of iron(II) ions by dissolved oxygen: thermodynamics predicts it, and in cold, acidic water it takes months.

A more relevant example for the plant concerns lead. Its potential, minus 0.13 volts, makes it oxidisable by hydrogen ions in acidic solution, and a strip of lead in dilute sulfuric acid becomes covered instead with lead sulfate, which is insoluble and protects the metal. It is the reverse of the previous case: the reaction begins and stops by itself.

The moral that the notebook draws is that thermodynamics says what is permitted and kinetics what happens, as on the planet of equilibrium.

## Third case: the mixed potential {#misto}

The third case concerns measurements.

An inert electrode immersed in a solution that contains several redox couples takes on a potential that coincides with none of the equilibrium potentials of the single couples: it settles at the value at which the overall anodic current equals the cathodic one, and that value is called the **mixed potential**.

The corrosion potential of a metal is precisely a mixed potential: it is established where the rate of oxidation of the metal equals that of reduction of the oxygen or of the hydrogen ions.

The consequence for measurements is that a potential read in a complex solution cannot be attributed to one couple without further evidence. The notebook reports the case of a measurement on the leaching bath, interpreted as the potential of the iron couple and later found to be a mixed potential between iron, manganese and dissolved oxygen.

## Fourth case: species that do not reach equilibrium {#equilibrano}

Some redox couples are so slow that the electrode does not reach equilibrium with them, and their potential cannot be measured directly.

The couples of oxygen are the main example. The oxygen-water half-reaction has a standard potential of plus 1.23 volts, and a platinum electrode in aerated water reads about 0.8 volts, with a scatter of tens of millivolts between successive measurements. The reason is that the exchange of four electrons requires slow intermediate steps, and the electrode never reaches equilibrium.

The same holds for many couples of nitrogen and sulfur, and for couples that involve the breaking of covalent bonds.

The consequence is that the potentials tabulated for these couples are calculated from Gibbs energies instead of being measured: they serve to predict the direction of reactions, while the potential of an electrode has to be measured.

## Fifth case: activities {#attivita}

The last case is the same as on the previous planets.

The Nernst equation contains activities, and using it with concentrations introduces an error that grows with the ionic strength. For a couple that exchanges a monovalent ion, at an ionic strength of 0.1 molar, the error is about 0.006 volts; for a couple with divalent ions, about 0.013 volts.

Industrial baths work at ionic strengths of one or two molar, where the correction is tens of millivolts and the theories of Debye and Hückel do not apply. In practice one uses formal potentials, that is, potentials measured in the working conditions, instead of standard potentials.

The notebook prescribes that every potential reported for a bath of the plant be a formal potential, with the composition of the bath stated.

## How to recognise when the calculation is enough {#basta}

Five checks, which the notebook gives at the bottom of the page.

Does the reaction have a known or measured speed, instead of being only permitted?

Are the overpotentials at the two electrodes known for the materials in use and at the current density planned?

Can the measured potential be attributed to a single couple, that is, does the solution contain only one in an appreciable quantity?

Does the couple in question reach equilibrium with the electrode in a reasonable time?

Is the ionic strength low, or are formal potentials measured in the working conditions being used?

Beatrix points out that the first two checks concern design and the last three measurement, and that the plant’s most expensive mistake was forgetting the second.

## Questions {#esercizi}

::: esercizio The Tafel slope [medio]
With a Tafel slope of 0.12 volts per decade, how much more voltage is needed to multiply the current by ten?
>>> soluzione
Exactly 0.12 volts, because the overpotential depends on the logarithm of the current density. Multiplying the current by ten adds one Tafel slope.
:::

::: esercizio The zinc that is deposited [avanzato]
Why is the electrolytic production of zinc possible, although zinc has a more negative potential than hydrogen?
>>> soluzione
Because the overpotential for the evolution of hydrogen on zinc is extremely high, over one volt. At the voltage at which zinc is deposited, the rate of evolution of hydrogen is still low, and most of the current goes into the deposition of metal.
:::

::: esercizio The mixed potential [medio]
What is a mixed potential, and why is the corrosion potential an example of it?
>>> soluzione
It is the potential at which an electrode settles when several couples are present, where the overall anodic current equals the cathodic one. The corrosion potential is the one at which the rate of oxidation of the metal equals the rate of reduction of the oxidising agent in the surroundings.
:::

::: esercizio The formal potential [medio]
Why are formal potentials used in industrial baths instead of standard ones?
>>> soluzione
Because at ionic strengths of one or two molar the activities depart a great deal from the concentrations and the correction theories do not apply. A formal potential is measured in the working conditions and incorporates those departures.
:::
