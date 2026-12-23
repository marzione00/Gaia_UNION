---
id: m03
titolo: Nernst, Gibbs and Faraday
sottotitolo: The potential outside standard conditions, the link with equilibrium and the sum for the current
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: electromotive force; Gibbs energy and electrochemistry; Nernst equation; Faraday constant; Faraday's laws; electrolysis
fonti: W. Nernst, Die elektromotorische Wirksamkeit der Ionen, Zeitschrift für physikalische Chemie 4 (1889) 129-181; M. Faraday, Experimental Researches in Electricity, Seventh Series, Philosophical Transactions 124 (1834) 77-122; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 20-4, 20-5 and 20-8; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6C; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, sections “Voltage, Gibbs energy and equilibrium constant”, “The Nernst equation” and “Faraday’s laws”
---

## From the potential to the energy {#energia}

The link between electrochemistry and thermodynamics lies in a single relation, and all the rest of the chapter follows from it.

The maximum electrical work that a cell can do is the charge transferred times the potential difference. The charge of one mole of electrons is the **Faraday constant**, $F = 96{,}485$ coulombs per mole, so for a reaction that transfers $n$ moles of electrons the work is $nFE$.

Since the maximum work other than volume work equals the change in Gibbs energy with its sign changed:

$$\Delta G = -nFE .$$

In standard conditions, $\Delta G^\circ = -nFE^\circ$.

The relation explains why a positive electromotive force means a spontaneous reaction: if $E$ is positive, $\Delta G$ is negative.

It also gives the connection with the equilibrium constant, which the planet of equilibrium introduced. Since $\Delta G^\circ = -RT\ln K$:

$$E^\circ = \frac{RT}{nF}\ln K .$$

At 298 kelvins the coefficient is $0.0257/n$ volts, that is, $0.0592/n$ if one uses the decimal logarithm. It follows that an electromotive force of 0.0592 volts with one electron exchanged corresponds to an equilibrium constant of ten, and that a 1.10 volt cell with two electrons corresponds to a constant of $10^{37}$.

## The Nernst equation {#nernst}

The tabulated potentials hold in standard conditions, that is, with all the species at unit activity. Outside those conditions the potential changes, and the relation that gives it is the **Nernst equation**.

One starts from $\Delta G = \Delta G^\circ + RT\ln Q$, where $Q$ is the reaction quotient of the planet of equilibrium, and substitutes the relation with the potential:

$$-nFE = -nFE^\circ + RT\ln Q ,$$

from which, dividing by $-nF$:

$$E = E^\circ - \frac{RT}{nF}\ln Q .$$

At 298 kelvins, with decimal logarithms:

$$E = E^\circ - \frac{0.0592}{n}\log Q .$$

The equation has the same structure as the Henderson–Hasselbalch one: a constant minus the logarithm of a ratio, with a coefficient that depends on the number of electrons.

## What the equation says {#dice}

Three consequences deserve to be fixed.

**The potential depends on the concentrations.** A Daniell cell with copper at 0.01 molar instead of 1, and zinc at 1, has $Q = 1/0.01 = 100$, so $E = 1.10 - (0.0592/2)\log 100 = 1.10 - 0.059 = 1.04$ volts.

**The potential falls while the cell works.** As it discharges, the reactants are consumed and the products accumulate, so $Q$ grows and $E$ falls. When $Q$ reaches $K$, the potential vanishes: the cell is flat, that is, the reaction has reached equilibrium.

**A concentration cell produces a voltage.** Two identical electrodes in solutions of the same ion at different concentrations form a cell with $E^\circ = 0$ and $Q \neq 1$, and so with a voltage different from zero. For copper at 1 molar against 0.001 molar, $E = -(0.0592/2)\log(0.001/1) = 0.089$ volts.

The last case is the one on which measuring electrodes are founded, from the pH meter onwards: the glass of a pH electrode is a concentration cell for hydrogen ions.

::: figura libro-nernst
{"w":660,"h":290,"items":[{"t":"line","p":[80,250,620,250],"c":"ax","w":1.4},{"t":"arrow","p":[330,282,330,22],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,30],"s":"E (V)","c":"ax","size":12,"a":"start"},{"t":"text","p":[618,236],"s":"log Q","c":"ax","size":12,"a":"end"},{"t":"line","p":[90,246,90,254],"c":"ax","w":1.2},{"t":"text","p":[90,270],"s":"−6","c":"muted","size":11},{"t":"line","p":[170,246,170,254],"c":"ax","w":1.2},{"t":"text","p":[170,270],"s":"−4","c":"muted","size":11},{"t":"line","p":[250,246,250,254],"c":"ax","w":1.2},{"t":"text","p":[250,270],"s":"−2","c":"muted","size":11},{"t":"line","p":[410,246,410,254],"c":"ax","w":1.2},{"t":"text","p":[410,270],"s":"2","c":"muted","size":11},{"t":"line","p":[490,246,490,254],"c":"ax","w":1.2},{"t":"text","p":[490,270],"s":"4","c":"muted","size":11},{"t":"line","p":[570,246,570,254],"c":"ax","w":1.2},{"t":"text","p":[570,270],"s":"6","c":"muted","size":11},{"t":"line","p":[326,194,334,194],"c":"ax","w":1.2},{"t":"text","p":[320,198],"s":"1.0","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,138,334,138],"c":"ax","w":1.2},{"t":"text","p":[320,142],"s":"1.1","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,82,334,82],"c":"ax","w":1.2},{"t":"text","p":[320,86],"s":"1.2","c":"muted","size":11,"a":"end"},{"t":"plot","o":[330,250],"sx":40,"sy":560,"pts":[[-6,0.380478],[6,0.025522]],"c":"force2","w":2.6},{"t":"circle","p":[330,136.3,5],"c":"force4"},{"t":"text","p":[342,130.3],"s":"Q = 1: E = E° = 1.103 V","c":"force4","size":12,"a":"start"},{"t":"circle","p":[410,169.4,5],"c":"force3"},{"t":"text","p":[420,157.4],"s":"[Cu²⁺] = 0.010 M: 1.044 V","c":"force3","size":12,"a":"start"},{"t":"text","p":[98,177.2],"s":"slope: −0.0296 V per unit of log Q","c":"muted","size":11,"a":"start"}]}
---
Voltage of the Daniell cell at $25\,^\circ\mathrm C$ as a function of the logarithm of the reaction quotient. Each factor of ten in $Q$ lowers the voltage by $0.0296\un{V}$. While the cell is working the copper ions are consumed and the zinc ions accumulate, $Q$ grows and the voltage decreases; it would vanish at equilibrium, with $\log Q=37.3$.
:::

## Faraday’s laws {#faraday}

Electrolysis is the reverse process of the galvanic cell: a current imposed from outside forces a non-spontaneous reaction to happen. Beatrix Keller’s plant does it every day, and the sum for the current needed follows two laws that Michael Faraday established in 1834.

**First law.** The quantity of substance transformed at an electrode is proportional to the charge that has passed through it.

**Second law.** For the same charge, the quantities of different substances transformed are in the ratio of their equivalents, that is, of the molar masses divided by the number of electrons exchanged.

The two laws are summed up in one formula:

$$m = \frac{Q\,M}{nF} = \frac{I\,t\,M}{nF} ,$$

where $m$ is the mass deposited, $Q$ the charge in coulombs, $I$ the current in amperes, $t$ the time in seconds, $M$ the molar mass and $n$ the number of electrons per ion.

## A sum from the plant {#conto}

The electrolytic plant of {{colonia}} refines copper, and the sum that follows is the one that the procedure prescribes for every cell.

A cell works at 220 amperes for twenty-two hours in every terrestrial day. The daily charge is $220 \times 22 \times 3600 = 1.742\times10^{7}$ coulombs.

Copper is deposited as $\mathrm{Cu^{2+}} + 2\,\mathrm{e^-} \rightarrow \mathrm{Cu}$, so $n = 2$, and the molar mass is 63.55 grams per mole.

$$m = \frac{1.742\times10^{7} \times 63.55}{2 \times 96{,}485} = 5737 \ \text{g} ,$$

that is, 5.74 kilograms per day per cell. With forty cells, the output is 230 kilograms per day.

The actual current efficiency, measured by weighing the cathodes, is 94 per cent: the rest of the charge goes into parasitic reactions, above all the reduction of the iron(III) ions that the bath contains. The real output is therefore 216 kilograms per day.

## The energy required {#energiaserve}

The sum for the current gives the mass, and the sum for the energy requires the voltage too.

The cell voltage of the plant is 0.28 volts, against the 0.00 that thermodynamics would require for refining, where anode and cathode are both of copper and the overall reaction is a transport of metal from one electrode to the other.

The difference goes entirely into losses: resistance of the electrolyte, resistance of the contacts, overpotentials at the electrodes. The module on the limits deals with the last term.

The energy per cell is $0.28 \times 220 \times 22 = 1355$ watt hours per day, that is, 251 watt hours per kilogram of copper actually refined. The value compares with the 1,500 watt hours per kilogram of electrolytic extraction from the ore, where the cell voltage is 1.7 volts because the overall reaction is a true reduction.

Beatrix Keller points out that the factor of six between refining and extraction is the reason why the colony recycles all the copper it can: recycling costs a sixth of extracting.

## A sum for corrosion {#corrosione}

Faraday’s laws apply to corrosion too, because corrosion is a short-circuited galvanic cell, and the sum is the one that Ivan Horvat makes on every measurement.

A corrosion current of $i$ amperes per square metre corrodes, in one terrestrial year, a mass per unit area equal to

$$\frac{m}{S} = \frac{i \times 3.156\times10^{7} \times M}{nF} ,$$

and dividing by the density one obtains the thickness lost.

For steel, with $M = 55.85$, $n = 2$ and a density of 7,870 kilograms per cubic metre, the sum gives a convenient relation: a current density of one milliampere per square metre corresponds to 1.16 micrometres per year.

The conversion factor is what makes it possible to pass from electrochemical measurements, which give currents, to dimensional measurements, which give thicknesses. Section A of the pipelines, at 118 micrometres per year, corresponds to a corrosion current density of 102 milliamperes per square metre.

The table gives the factors for the colony’s metals.

| Metal | $M$ (g/mol) | $n$ | Density (kg/m³) | µm/year per mA/m² |
|---|---|---|---|---|
| iron | 55.85 | 2 | 7,870 | 1.16 |
| zinc | 65.38 | 2 | 7,140 | 1.50 |
| copper | 63.55 | 2 | 8,960 | 1.16 |
| lead | 207.2 | 2 | 11,340 | 2.99 |
| aluminium | 26.98 | 3 | 2,700 | 1.09 |
| nickel | 58.69 | 2 | 8,900 | 1.08 |

The values are all around one, with the exception of lead, and the coincidence is accidental: it arises from the fact that the molar mass divided by the density, that is, the molar volume, is similar for many metals.

## Current efficiency {#resa}

Faraday’s sum gives the mass that would be deposited if all the charge went into the reaction wanted, and in practice a part goes elsewhere.

The quantity that measures the useful fraction is called **current efficiency**, and it is the ratio of the mass actually deposited to the calculated one.

The parasitic reactions are of three types, and the notebook lists them with their remedies.

**The evolution of hydrogen at the cathode**, which competes with the deposition of the metal when the potential is negative. It is the main problem for zinc, and it is fought with the purity of the bath, because metallic impurities lower the overpotential of hydrogen.

**The reduction of oxidised species present in the bath**, above all iron(III), which is reduced at the cathode and oxidised again at the anode, creating a cycle that consumes current without producing anything. It is fought by limiting the iron in the bath.

**Current leakage to earth**, which in a plant with cells in series and metal structures may be considerable. It is fought with insulation and measured with the balance of current between inlet and outlet.

For the copper plant, the current efficiency is 94 per cent, and the measured breakdown attributes 4 per cent to the iron cycle, 1.5 to copper redissolved by the dissolved oxygen and 0.5 to leakage.

## The balance of the plant {#bilancio}

The notebook closes the chapter with the overall balance of the electrolytic plant, because it is the sum that brings together everything the chapter contains.

The plant comprises forty cells for refining copper, twelve for extracting zinc and six for extracting nickel.

| Section | Cells | Current (A) | Voltage (V) | Power (kW) | Output (kg/day) |
|---|---|---|---|---|---|
| copper, refining | 40 | 220 | 0.28 | 2.5 | 216 |
| zinc, extraction | 12 | 340 | 3.58 | 14.6 | 97 |
| nickel, extraction | 6 | 180 | 3.10 | 3.3 | 23 |

The overall power is 20.4 kilowatts, which over twenty-two hours of operation give 449 kilowatt hours per day.

The zinc section consumes seventy-two per cent of the power and produces twenty-nine per cent of the mass, and the reason lies entirely in the cell voltage: 3.58 volts against the 0.28 of copper refining.

Beatrix Keller points out that the sum per kilogram makes the comparison plain: 0.25 kilowatt hours for refined copper, 3.30 for zinc, 3.15 for nickel. Copper costs little because its overall reaction is a transport, and the other two cost a lot because they are true reductions with evolution of oxygen at the anode.

## What decides the cell voltage {#decide}

The cell voltage breaks down into four terms, and knowing their order of magnitude is what makes it possible to read the table.

**The thermodynamic term**, equal to the difference between the potentials of the two half-reactions. It is zero for refining and between 0.9 and 2.0 volts for extractions.

**The overpotentials at the two electrodes**, between 0.2 and 0.8 volts each depending on the reaction and on the material. The evolution of oxygen at the anode is the largest term.

**The ohmic drop in the electrolyte**, proportional to the distance between the electrodes and to the current density, and inversely proportional to the conductivity of the bath. It is between 0.3 and 0.6 volts in the colony’s cells.

**The drops at the contacts and along the busbars**, between 0.05 and 0.15 volts.

The thermodynamic term is the only one that cannot be reduced, because it is fixed by the chemistry. The other three are reduced by design: anode catalysts for the overpotentials, closer electrodes and more conductive baths for the ohmic drop, clean contacts for the last.

The notebook gives the rule that the colony applies: before proposing a change to a cell, one measures the breakdown of the voltage with the current-interruption method, because it is best to act on the largest term.

## Questions {#esercizi}

::: esercizio From the voltage to the constant [medio]
A cell with two electrons exchanged has $E^\circ = 0.46$ volts. What is the equilibrium constant at 298 kelvins?
>>> soluzione
$\log K = nE^\circ/0.0592 = 2 \times 0.46/0.0592 = 15.54$, so $K = 3.5\times10^{15}$.
:::

::: esercizio The potential outside standard conditions [medio]
A Daniell cell has the copper ion at 0.050 molar and the zinc one at 0.80. What is the electromotive force?
>>> soluzione
$Q = [\mathrm{Zn^{2+}}]/[\mathrm{Cu^{2+}}] = 0.80/0.050 = 16$, so $E = 1.10 - (0.0592/2)\log 16 = 1.10 - 0.036 = 1.06$ volts.
:::

::: esercizio The mass deposited [medio]
How much silver is deposited in two hours at 3.0 amperes, with a molar mass of 107.87?
>>> soluzione
$Q = 3.0 \times 7200 = 21{,}600$ coulombs. With $n = 1$: $m = 21{,}600 \times 107.87/96{,}485 = 24.1$ grams.
:::

::: esercizio The flat cell [avanzato]
What does it mean, in terms of the reaction quotient, that a cell is flat?
>>> soluzione
That the quotient has reached the equilibrium constant, so the logarithm in the Nernst equation cancels the difference and the potential is zero. The reaction inside the cell has arrived at equilibrium.
:::
