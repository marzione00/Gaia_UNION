---
id: m02
titolo: Cells and standard potentials
sottotitolo: The galvanic cell, the reference electrode and the series that predicts reactions
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: galvanic cell; anode; cathode; salt bridge; standard reduction potential; standard hydrogen electrode; series of potentials; electromotive force
fonti: A. J. Bard, R. Parsons, J. Jordan, Standard Potentials in Aqueous Solution, Marcel Dekker, 1985; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 20-2 and 20-3; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6C; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2nd edition, Wiley, 2001, chapter 1; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, sections “Galvanic cells”, “Standard reduction potentials” and “Predicting reactions”
---

## Separating the two halves {#separare}

In the reaction between zinc and copper sulfate the electrons pass directly from the zinc to the copper ions, at the point of contact, and the energy is released as heat.

If the two half-reactions happen in separate vessels, the electrons have to travel along a wire to pass from one to the other, and along that wire electrical work can be collected. The device is called a **galvanic cell**.

The Daniell cell, built in 1836, is the textbook case. One vessel contains a strip of zinc in zinc sulfate, the other a strip of copper in copper sulfate. The two strips are connected by a wire, and the two solutions by a **salt bridge**, that is, a tube containing a solution of an inert salt, usually potassium chloride in a gel.

The wire carries the electrons. The salt bridge closes the circuit by transporting ions, and serves to prevent the two solutions from becoming charged: without it, the zinc compartment would accumulate positive charge and the copper one negative charge, and the current would cease after a few instants.

## Anode and cathode {#anodo}

The two electrodes have fixed names, assigned according to the reaction that happens there.

The **anode** is the electrode at which oxidation happens. In the Daniell cell it is the zinc, which dissolves, giving up electrons to the wire.

The **cathode** is the electrode at which reduction happens. In the Daniell cell it is the copper, where the copper ions acquire electrons and are deposited.

The rule holds always and for any device: the anode is where something is oxidised, the cathode is where something is reduced. The electrode notebook gives it on the first page, because the sign of the electrodes changes between a galvanic cell and electrolysis while the name stays the same.

In a galvanic cell the anode is the negative pole, because the electrons that then leave accumulate there. In an electrolytic cell, where the current is imposed from outside, the anode is the positive pole. The confusion between name and sign is the mistake that the module on the mistake tells of.

::: figura libro-daniell
{"w":660,"h":330,"items":[{"t":"poly","pts":[[40,110],[40,270],[220,270],[220,110]],"c":"ax","w":1.8},{"t":"poly","pts":[[42,150],[218,150]],"c":"force4","w":1.2,"dash":true},{"t":"text","p":[130,250],"s":"Zn²⁺, SO₄²⁻","c":"muted","size":12},{"t":"rect","p":[110,60,40,150],"c":"body","r":3},{"t":"poly","pts":[[110,60],[150,60],[150,210],[110,210]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[130,140],"s":"Zn","c":"force4","size":15},{"t":"poly","pts":[[420,110],[420,270],[600,270],[600,110]],"c":"ax","w":1.8},{"t":"poly","pts":[[422,150],[598,150]],"c":"force2","w":1.2,"dash":true},{"t":"text","p":[510,250],"s":"Cu²⁺, SO₄²⁻","c":"muted","size":12},{"t":"rect","p":[490,60,40,150],"c":"body","r":3},{"t":"poly","pts":[[490,60],[530,60],[530,210],[490,210]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[510,140],"s":"Cu","c":"force2","size":15},{"t":"poly","pts":[[130,60],[130,30],[290,30]],"c":"ax","w":1.6},{"t":"poly","pts":[[370,30],[510,30],[510,60]],"c":"ax","w":1.6},{"t":"circle","p":[330,30,22],"c":"body"},{"t":"text","p":[330,36],"s":"V","c":"ax","size":15},{"t":"arrow","p":[170,18,260,18],"c":"accent","w":1.8,"head":8},{"t":"text","p":[215,12],"s":"e⁻","c":"accent","size":12},{"t":"poly","pts":[[190,200],[190,170],[470,170],[470,200]],"c":"force3","w":10},{"t":"poly","pts":[[190,200],[190,170],[470,170],[470,200]],"c":"body","w":6},{"t":"text","p":[330,162],"s":"salt bridge (KNO₃)","c":"force3","size":12},{"t":"arrow","p":[300,186,230,186],"c":"muted","w":1.4,"head":7},{"t":"text","p":[250,202],"s":"NO₃⁻","c":"muted","size":11},{"t":"arrow","p":[360,186,430,186],"c":"muted","w":1.4,"head":7},{"t":"text","p":[410,202],"s":"K⁺","c":"muted","size":11},{"t":"text","p":[130,296],"s":"anode (−): oxidation","c":"force4","size":12},{"t":"text","p":[130,314],"s":"Zn → Zn²⁺ + 2 e⁻","c":"ax","size":12},{"t":"text","p":[510,296],"s":"cathode (+): reduction","c":"force2","size":12},{"t":"text","p":[510,314],"s":"Cu²⁺ + 2 e⁻ → Cu","c":"ax","size":12}]}
---
The Daniell cell. Oxidation takes place at the zinc anode; the electrons travel along the external circuit to the copper cathode, where the copper ions are reduced. The salt bridge closes the circuit: the anions migrate towards the anode, the cations towards the cathode, keeping the two solutions neutral.
:::

## The notation {#notazione}

Cells are written with a conventional notation, which the Daniell cell exemplifies:

$$\mathrm{Zn(s)}\,|\,\mathrm{Zn^{2+}}(1\ \mathrm{M})\,||\,\mathrm{Cu^{2+}}(1\ \mathrm{M})\,|\,\mathrm{Cu(s)} .$$

The anode stands on the left, the cathode on the right. A single bar indicates an interface between different phases, a double bar the salt bridge. The concentrations are given in brackets.

The convention is useful because it allows the overall reaction and the direction of the current to be read immediately, and because tables of potentials presuppose it.

## The potential and its reference {#riferimento}

The potential difference between the two electrodes, measured at zero current, is called the **electromotive force** of the cell and is indicated by $E$. For the Daniell cell in standard conditions it is 1.10 volts.

The problem is to attribute its share to the single half-reaction. A measurement always requires two electrodes, so the absolute potential of a half-reaction cannot be measured; only differences are measured.

The solution is conventional. One chooses a half-reaction as a reference and assigns it potential zero, and all other potentials are measured with respect to it.

The reference chosen is the **standard hydrogen electrode**:

$$2\,\mathrm{H^+}(1\ \mathrm{M}) + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{H_2}(1\ \mathrm{bar}), \qquad E^\circ = 0.000 \ \text{V for definizione} .$$

It consists of a sheet of platinised platinum immersed in a solution of hydrogen ions at unit activity, over which hydrogen bubbles at one bar.

The hydrogen electrode is inconvenient to use, because it requires pure hydrogen, clean platinum and a solution at known activity. In practice laboratories use secondary reference electrodes, calibrated against it: the most common is silver and silver chloride, which stands at plus 0.197 volts in saturated potassium chloride.

## The series of potentials {#serie}

By measuring every half-reaction against the hydrogen electrode one obtains the table of **standard reduction potentials**, which is the central tool of the chapter.

| Half-reaction | $E^\circ$ (V) |
|---|---|
| $\mathrm{F_2} + 2\,\mathrm{e^-} \rightleftharpoons 2\,\mathrm{F^-}$ | +2.87 |
| $\mathrm{MnO_4^-} + 8\,\mathrm{H^+} + 5\,\mathrm{e^-} \rightleftharpoons \mathrm{Mn^{2+}} + 4\,\mathrm{H_2O}$ | +1.51 |
| $\mathrm{Cl_2} + 2\,\mathrm{e^-} \rightleftharpoons 2\,\mathrm{Cl^-}$ | +1.36 |
| $\mathrm{O_2} + 4\,\mathrm{H^+} + 4\,\mathrm{e^-} \rightleftharpoons 2\,\mathrm{H_2O}$ | +1.23 |
| $\mathrm{Ag^+} + \mathrm{e^-} \rightleftharpoons \mathrm{Ag}$ | +0.80 |
| $\mathrm{Fe^{3+}} + \mathrm{e^-} \rightleftharpoons \mathrm{Fe^{2+}}$ | +0.77 |
| $\mathrm{Cu^{2+}} + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{Cu}$ | +0.34 |
| $2\,\mathrm{H^+} + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{H_2}$ | 0.00 |
| $\mathrm{Pb^{2+}} + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{Pb}$ | −0.13 |
| $\mathrm{Ni^{2+}} + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{Ni}$ | −0.26 |
| $\mathrm{Fe^{2+}} + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{Fe}$ | −0.44 |
| $\mathrm{Zn^{2+}} + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{Zn}$ | −0.76 |
| $\mathrm{Al^{3+}} + 3\,\mathrm{e^-} \rightleftharpoons \mathrm{Al}$ | −1.66 |
| $\mathrm{Mg^{2+}} + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{Mg}$ | −2.37 |
| $\mathrm{Li^+} + \mathrm{e^-} \rightleftharpoons \mathrm{Li}$ | −3.04 |

The half-reactions are all written as reductions, by convention. A positive potential means that the species on the left is a better oxidising agent than the hydrogen ion; a negative one, that the species on the right is a better reducing agent than molecular hydrogen.

::: figura libro-potenziali
{"w":700,"h":370,"items":[{"t":"arrow","p":[330,354,330,23.8],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,27.8],"s":"E° (V)","c":"ax","size":12,"a":"start"},{"t":"line","p":[326,341,334,341],"c":"ax","w":1.2},{"t":"text","p":[320,345],"s":"−3","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,289,334,289],"c":"ax","w":1.2},{"t":"text","p":[320,293],"s":"−2","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,237,334,237],"c":"ax","w":1.2},{"t":"text","p":[320,241],"s":"−1","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,185,334,185],"c":"ax","w":1.2},{"t":"text","p":[320,189],"s":"0","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,133,334,133],"c":"ax","w":1.2},{"t":"text","p":[320,137],"s":"1","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,81,334,81],"c":"ax","w":1.2},{"t":"text","p":[320,85],"s":"2","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,29,334,29],"c":"ax","w":1.2},{"t":"text","p":[320,33],"s":"3","c":"muted","size":11,"a":"end"},{"t":"circle","p":[330,36,4],"c":"force3"},{"t":"line","p":[334,36,372,36],"c":"muted","w":1},{"t":"text","p":[378,40],"s":"F₂/F⁻  2.87","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,106.5,4],"c":"force3"},{"t":"line","p":[288,106.5,326,106.5],"c":"muted","w":1},{"t":"text","p":[282,110.5],"s":"1.51  MnO₄⁻/Mn²⁺","c":"ax","size":11,"a":"end"},{"t":"circle","p":[330,114.3,4],"c":"force3"},{"t":"line","p":[334,114.3,372,114.3],"c":"muted","w":1},{"t":"text","p":[378,118.3],"s":"Cl₂/Cl⁻  1.36","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,143.4,4],"c":"force3"},{"t":"line","p":[334,143.4,372,143.4],"c":"muted","w":1},{"t":"text","p":[378,147.4],"s":"Ag⁺/Ag  0.80","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,167.3,4],"c":"force3"},{"t":"line","p":[288,167.3,326,167.3],"c":"muted","w":1},{"t":"text","p":[282,171.3],"s":"0.34  Cu²⁺/Cu","c":"ax","size":11,"a":"end"},{"t":"circle","p":[330,185,4],"c":"force3"},{"t":"line","p":[334,185,372,185],"c":"muted","w":1},{"t":"text","p":[378,189],"s":"H⁺/H₂  0.00","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,207.9,4],"c":"force3"},{"t":"line","p":[288,207.9,326,207.9],"c":"muted","w":1},{"t":"text","p":[282,211.9],"s":"−0.44  Fe²⁺/Fe","c":"ax","size":11,"a":"end"},{"t":"circle","p":[330,224.7,4],"c":"force3"},{"t":"line","p":[334,224.7,372,224.7],"c":"muted","w":1},{"t":"text","p":[378,228.7],"s":"Zn²⁺/Zn  −0.76","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,271.4,4],"c":"force3"},{"t":"line","p":[288,271.4,326,271.4],"c":"muted","w":1},{"t":"text","p":[282,275.4],"s":"−1.66  Al³⁺/Al","c":"ax","size":11,"a":"end"},{"t":"circle","p":[330,308.3,4],"c":"force3"},{"t":"line","p":[334,308.3,372,308.3],"c":"muted","w":1},{"t":"text","p":[378,312.3],"s":"Mg²⁺/Mg  −2.37","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,343.6,4],"c":"force3"},{"t":"line","p":[288,343.6,326,343.6],"c":"muted","w":1},{"t":"text","p":[282,347.6],"s":"−3.05  Li⁺/Li","c":"ax","size":11,"a":"end"},{"t":"arrow","p":[600,315,600,55],"c":"force2","w":2,"head":9},{"t":"text","p":[612,179],"s":"stronger","c":"force2","size":12,"a":"start"},{"t":"text","p":[612,197],"s":"oxidising agents ↑","c":"force2","size":12,"a":"start"},{"t":"arrow","p":[60,55,60,315],"c":"force4","w":2,"head":9},{"t":"text","p":[72,179],"s":"stronger","c":"force4","size":12,"a":"start"},{"t":"text","p":[72,197],"s":"reducing agents ↓","c":"force4","size":12,"a":"start"}]}
---
Standard reduction potentials of some pairs at $25\,^\circ\mathrm C$. At the top are the strongest oxidising agents, such as fluorine; at the bottom the strongest reducing agents, such as lithium. Each oxidising agent can spontaneously oxidise, under standard conditions, the reducing agents of the pairs that lie lower down.
:::

## How the series is used {#usa}

Three rules, which the notebook gives beside the table.

**The electromotive force of a cell** is the difference between the potential of the cathode and that of the anode: $E^\circ = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$. For the Daniell cell: $0.34 - (-0.76) = 1.10$ volts, in agreement with the measurement.

**A reaction is spontaneous** in standard conditions when the electromotive force calculated in this way is positive. Equivalently, an oxidising agent reacts spontaneously with a reducing agent that stands lower in the table.

**Potentials are not multiplied** when a half-reaction is multiplied. The potential is an intensive quantity, like temperature: when the coefficients are doubled the electrons double and the work doubles, and the potential stays what it was. It is the mistake that students make most often, and the module of problems takes it up again.

## What the series predicts for the colony {#colonia}

The table explains in three lines the metallurgical economy of {{colonia}}.

Copper, with a positive potential, is extracted easily: any reducing agent among those below it is enough, and electrolysis requires a modest voltage.

Zinc and nickel, with negative potentials, require more energy, and their electrolytic deposition competes with the evolution of hydrogen, which has a higher potential.

Aluminium and magnesium, with very negative potentials, stay in aqueous solution, because the water would be reduced before them. Producing them requires molten salts, and the colony does not produce them.

The same order explains corrosion, read the other way round. Iron, at minus 0.44 volts, is oxidised spontaneously in the presence of oxygen, which stands at plus 1.23: the difference of 1.67 volts is the force that drives rust, and it is the reason why Ivan Horvat’s office exists.

## What the series does not say {#tace}

The table of potentials is powerful and is silent on three things, which the following modules take up.

**It is silent on times.** A reaction with a positive electromotive force is permitted, and its speed may be negligible. The example that the notebook gives is the oxidation of gold by oxygen in the presence of chlorides, predicted by the table and so slow as to be irrelevant.

**It is silent on overpotentials.** The voltage needed for an electrode reaction to proceed at a useful speed exceeds the equilibrium one, and the supplement depends on the material of the electrode. The module on the limits deals with it, and the module on the estimate quantifies it for the plant.

**It is silent on real conditions.** The tabulated values hold at unit activity, that is, in conditions that no plant realises. The Nernst equation, in the next module, gives the correction.

## The cells the colony uses {#usa}

The table gathers the galvanic cells in service at {{colonia}}, with their voltage and their use.

| Type | Voltage per cell (V) | Where |
|---|---|---|
| lead-acid | 2.05 | starting vehicles, reserves |
| lithium iron phosphate | 3.25 | storage for the panels |
| lithium mixed oxide | 3.70 | portable instruments |
| nickel-metal hydride | 1.25 | buried probes |
| zinc-air | 1.40 | emergency beacons |
| hydrogen fuel cell | 0.70 under load | reserve for critical modules |

The last row deserves a note. A fuel cell has a thermodynamic voltage of 1.23 volts, equal to that of the oxygen-water couple, and under load it delivers 0.70: the difference is overpotential, concentrated almost entirely at the oxygen cathode. The efficiency that results, that is, the ratio of 0.70 to 1.23, is fifty-seven per cent, and it is the typical value for these devices.

Chiara Vitale points out that the choice between the six types depends on three quantities: the energy per unit mass, the power per unit mass and the number of cycles. No type optimises all three, and the colony keeps six of them because each application weighs the three quantities differently.

## Questions {#esercizi}

::: esercizio The electromotive force [base]
Calculate the standard electromotive force of a cell with silver and nickel electrodes.
>>> soluzione
Silver has the greater potential, so it is the cathode: $E^\circ = 0.80 - (-0.26) = 1.06$ volts.
:::

::: esercizio Anode and sign [medio]
Why is the anode the negative pole in a galvanic cell and the positive pole in an electrolytic one, although in both cases it is the seat of oxidation?
>>> soluzione
Because in a galvanic cell oxidation produces the electrons that leave the device, making that electrode negative; in an electrolytic cell the current is imposed from outside, and oxidation happens at the electrode connected to the positive pole of the supply.
:::

::: esercizio The intensive potential [medio]
If the coefficients of the copper half-reaction are doubled, does the potential double?
>>> soluzione
No. The potential is an intensive quantity: when the coefficients are doubled both the electrons and the electrical work double, and their ratio, that is, the potential, stays the same.
:::

::: esercizio The spontaneous reaction [avanzato]
Can the iron(III) ion oxidise metallic copper in standard conditions?
>>> soluzione
Yes. The iron(III)-iron(II) couple stands at plus 0.77 and the copper(II)-copper one at plus 0.34, so the cell with iron at the cathode gives $0.77 - 0.34 = +0.43$ volts: the reaction is spontaneous. It is the principle on which etching with iron(III) chloride is founded.
:::
