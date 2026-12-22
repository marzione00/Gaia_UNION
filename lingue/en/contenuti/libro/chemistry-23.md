---
unit: chemistry-23
titolo: Oxidation, reduction and electrochemistry
sottotitolo: Redox reactions, oxidation numbers, balancing, galvanic cells, standard potentials, Gibbs energy, Nernst equation, batteries, corrosion and electrolysis
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §5-4–5-6 and 19-1–19-8
---

## Before you start {#apertura}

A strip of zinc immersed in a blue solution of copper sulfate is covered in a few minutes by a reddish layer of metallic copper, while the solution slowly loses its colour. The zinc dissolves, the copper ions are deposited: between the two there is an exchange of electrons. If instead the zinc and the copper are in two separate vessels, each in the solution of its own ion, connected by a metal wire and by a tube full of a saline solution, an electric current flows along the wire. This is the cell that the English chemist John Frederic Daniell built in 1836: the same reaction, turned into electrical energy.

Reactions in which electrons are transferred, called **oxidation–reduction** or **redox** reactions, are among the most important in chemistry. They include combustion and respiration, rust and photosynthesis, the extraction of metals from ores and the working of every battery. This chapter introduces oxidation numbers and the method for balancing redox equations, describes galvanic cells and standard reduction potentials, links the voltage of a cell to the Gibbs energy and to the equilibrium constant, and shows with the Nernst equation how the voltage depends on the concentrations. The last parts deal with batteries and accumulators, corrosion and electrolysis, the inverse process in which electric current forces a non-spontaneous reaction to take place.

::: obiettivi
- recognise oxidation and reduction, oxidising agent and reducing agent in a reaction;
- assign oxidation numbers;
- balance redox equations with the method of half-reactions, in acidic and basic conditions;
- describe a galvanic cell and write its notation;
- use standard potentials to calculate the voltage of a cell and predict spontaneous reactions;
- link standard voltage, Gibbs energy and equilibrium constant;
- calculate the voltage under non-standard conditions with the Nernst equation;
- describe batteries, accumulators, fuel cells and corrosion;
- calculate the amounts produced in an electrolysis with Faraday’s laws.
:::

The chapter uses the reactions in solution of the chapter [Solutions and concentration](unit:chemistry-12), the stoichiometry of the chapter [Stoichiometry and limiting reactant](unit:chemistry-14), the Gibbs energy and the equilibrium constant of the chapters [Thermochemistry and calorimetry](unit:chemistry-16) and [Chemical equilibrium](unit:chemistry-19). The electrical quantities, charge, potential difference and energy, are those of the physics chapters [Electric potential and energy](unit:physics-22) and [Circuits and Ohm’s law](unit:physics-23). The Faraday constant, the charge of one mole of electrons, is $F=96{,}485\un{C/mol}$.

## Oxidation and reduction {#redox}

In the reaction between zinc and copper ions,

$$\mathrm{Zn(s)}+\mathrm{Cu^{2+}(aq)}\longrightarrow\mathrm{Zn^{2+}(aq)}+\mathrm{Cu(s)},$$

each zinc atom loses two electrons and becomes an ion, each copper ion gains two and becomes an atom. The reaction separates into two **half-reactions**, which describe the loss and the gain separately:

$$\mathrm{Zn}\longrightarrow\mathrm{Zn^{2+}}+2\,\mathrm e^-,\qquad\mathrm{Cu^{2+}}+2\,\mathrm e^-\longrightarrow\mathrm{Cu}.$$

::: definizione Oxidation and reduction
**Oxidation** is the loss of electrons by a species; **reduction** is the gain of electrons. The two always take place together, because the electrons given up by one species must be accepted by another. The species that is reduced, taking electrons from the other, is the **oxidising agent**; the species that is oxidised, giving up electrons, is the **reducing agent**.
:::

In the reaction of the example zinc is the reducing agent and is oxidised; the copper ion is the oxidising agent and is reduced. The names have a historical origin: “oxidation” originally meant combination with oxygen, as in the formation of rust or in combustion, and “reduction” the extraction of the metal from its oxide, which reduced the mass of the ore. The two words were later extended to all reactions with electron transfer, with or without oxygen.

## Oxidation numbers {#numeri}

In reactions between ions the transfer of electrons is evident. In many reactions between molecules, such as the combustion of methane, the electrons do not pass entirely from one atom to another, and to follow them we use a conventional accounting system, **oxidation numbers**. The oxidation number of an atom is the charge it would have if all its bonds were ionic, that is, if the electrons of each bond belonged entirely to the more electronegative atom.

::: metodo Assigning oxidation numbers
1. Atoms in elements have oxidation number $0$: $\mathrm{Na}$, $\mathrm{O_2}$, $\mathrm{S_8}$.
2. In a monatomic ion the oxidation number is the charge of the ion: $+2$ in $\mathrm{Zn^{2+}}$, $-1$ in $\mathrm{Cl^-}$.
3. Fluorine always has $-1$. The alkali metals have $+1$, the alkaline earth metals $+2$, aluminium $+3$.
4. Hydrogen usually has $+1$, and $-1$ in the hydrides of metals, such as $\mathrm{NaH}$.
5. Oxygen usually has $-2$; it has $-1$ in peroxides, such as $\mathrm{H_2O_2}$, and positive values in compounds with fluorine.
6. The sum of the oxidation numbers is equal to the charge of the species: zero for a molecule, the charge for a polyatomic ion.
:::

With these rules chromium in the dichromate ion $\mathrm{Cr_2O_7^{2-}}$ has oxidation number $+6$, because $2x+7(-2)=-2$; manganese in the permanganate ion $\mathrm{MnO_4^-}$ has $+7$; sulfur has $-2$ in $\mathrm{H_2S}$, $+4$ in $\mathrm{SO_2}$ and $+6$ in $\mathrm{H_2SO_4}$. Carbon goes from $-4$ in methane to $+4$ in carbon dioxide, passing through $-2$ in methanol, $0$ in formaldehyde and $+2$ in formic acid: combustion and metabolism oxidise carbon along this scale. The oxidation number can also be fractional, as in magnetite $\mathrm{Fe_3O_4}$, where iron has on average $+8/3$: an average value between two atoms with $+3$ and one with $+2$.

A reaction is a redox reaction if some oxidation number changes. An increase indicates an oxidation, a decrease a reduction. In the combustion of methane, $\mathrm{CH_4}+2\,\mathrm{O_2}\to\mathrm{CO_2}+2\,\mathrm{H_2O}$, carbon goes from $-4$ to $+4$ and is oxidised; oxygen goes from $0$ to $-2$ and is reduced. The acid–base and precipitation reactions of the previous chapters, instead, do not change any oxidation number.

## Balancing redox reactions {#bilanciamento}

Many redox reactions in solution have equations that are difficult to balance by trial and error, because they also involve water and oxonium or hydroxide ions. The **method of half-reactions** separates the problem into simple parts: it balances the mass and the charge of each half-reaction, then combines them so that the electrons given up are equal to those gained.

::: metodo Method of half-reactions in acidic conditions
1. Write the two half-reactions, of oxidation and of reduction, with the main species.
2. In each one, balance the atoms other than oxygen and hydrogen.
3. Balance the oxygen by adding water molecules, then the hydrogen by adding $\mathrm{H^+}$ ions.
4. Balance the charge by adding electrons on the more positive side.
5. Multiply the half-reactions by the factors that make the number of electrons equal, add them and simplify.
6. Check the balance of each element and of the charge.
:::

::: esempio Dichromate and alcohol
The old chemical breathalyser passed exhaled air through an acidic solution of potassium dichromate, which is orange and which alcohol transforms into chromium(III) ions, which are green. Balance the reaction between $\mathrm{Cr_2O_7^{2-}}$ and ethanol, which is oxidised to acetic acid.

The reduction half-reaction, with chromium, oxygen, hydrogen and charge balanced, is
$$\mathrm{Cr_2O_7^{2-}}+14\,\mathrm{H^+}+6\,\mathrm e^-\longrightarrow2\,\mathrm{Cr^{3+}}+7\,\mathrm{H_2O}.$$
That of oxidation is
$$\mathrm{C_2H_5OH}+\mathrm{H_2O}\longrightarrow\mathrm{CH_3COOH}+4\,\mathrm{H^+}+4\,\mathrm e^-.$$
To exchange twelve electrons we multiply the first by $2$ and the second by $3$. Adding and cancelling the water and hydrogen ions present on both sides we obtain
$$2\,\mathrm{Cr_2O_7^{2-}}+3\,\mathrm{C_2H_5OH}+16\,\mathrm{H^+}\longrightarrow4\,\mathrm{Cr^{3+}}+3\,\mathrm{CH_3COOH}+11\,\mathrm{H_2O}.$$
The check: seventeen oxygen atoms, thirty-four of hydrogen and charge $+12$ on each side.
:::

In basic conditions we proceed in the same way, and at the end we neutralise the $\mathrm{H^+}$ ions by adding to both sides as many $\mathrm{OH^-}$ ions, which with the $\mathrm{H^+}$ form water. For the permanganate ion that oxidises the sulfite ion in basic solution, being reduced to manganese dioxide, we obtain
$$2\,\mathrm{MnO_4^-}+3\,\mathrm{SO_3^{2-}}+\mathrm{H_2O}\longrightarrow2\,\mathrm{MnO_2}+3\,\mathrm{SO_4^{2-}}+2\,\mathrm{OH^-}.$$

## Oxidising agents, reducing agents and redox titrations {#agenti}

Common oxidising agents are highly electronegative elements, such as oxygen and the halogens, and ions with an atom in a high oxidation number, such as permanganate, dichromate and nitrate in acidic conditions, or hydrogen peroxide. Common reducing agents are the metals, especially the alkali and alkaline earth metals, hydrogen, carbon and carbon monoxide, used in metallurgy to extract metals from their oxides. The same species can be oxidised and reduced at once, in a **disproportionation**: hydrogen peroxide, in which oxygen has oxidation number $-1$, decomposes into water, with oxygen at $-2$, and molecular oxygen, at $0$; chlorine in basic solution is transformed into chloride and hypochlorite, the active ingredient of bleach.

Like acid–base reactions, fast and complete redox reactions are also used in **titrations**. Potassium permanganate is a classic titrant, because in acidic conditions it is reduced to the manganese(II) ion, almost colourless, and the first drop in excess colours the solution pink: it acts as its own indicator. With iron(II) the reaction is
$$\mathrm{MnO_4^-}+5\,\mathrm{Fe^{2+}}+8\,\mathrm{H^+}\longrightarrow\mathrm{Mn^{2+}}+5\,\mathrm{Fe^{3+}}+4\,\mathrm{H_2O}.$$
If $20.00\un{mL}$ of a solution of iron(II) require $18.40\un{mL}$ of $0.0200\un{M}$ permanganate, the moles of permanganate are $3.68\times10^{-4}$, those of iron five times as many, $1.84\times10^{-3}$, and the concentration of iron(II) is $0.0920\un{M}$.

## Galvanic cells {#pile}

When zinc is immersed directly in the solution of copper ions, the electrons pass from one atom to the other at the point of contact, and the energy of the reaction is dissipated as heat. By separating the two half-reactions into two vessels, the electrons are forced to travel along an external wire, where they can do electrical work. A device of this type, which transforms the energy of a spontaneous redox reaction into electrical energy, is called a **galvanic cell** or **voltaic cell**.

::: figura daniell
{"w":660,"h":330,"items":[{"t":"poly","pts":[[40,110],[40,270],[220,270],[220,110]],"c":"ax","w":1.8},{"t":"poly","pts":[[42,150],[218,150]],"c":"force4","w":1.2,"dash":true},{"t":"text","p":[130,250],"s":"Zn²⁺, SO₄²⁻","c":"muted","size":12},{"t":"rect","p":[110,60,40,150],"c":"body","r":3},{"t":"poly","pts":[[110,60],[150,60],[150,210],[110,210]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[130,140],"s":"Zn","c":"force4","size":15},{"t":"poly","pts":[[420,110],[420,270],[600,270],[600,110]],"c":"ax","w":1.8},{"t":"poly","pts":[[422,150],[598,150]],"c":"force2","w":1.2,"dash":true},{"t":"text","p":[510,250],"s":"Cu²⁺, SO₄²⁻","c":"muted","size":12},{"t":"rect","p":[490,60,40,150],"c":"body","r":3},{"t":"poly","pts":[[490,60],[530,60],[530,210],[490,210]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[510,140],"s":"Cu","c":"force2","size":15},{"t":"poly","pts":[[130,60],[130,30],[290,30]],"c":"ax","w":1.6},{"t":"poly","pts":[[370,30],[510,30],[510,60]],"c":"ax","w":1.6},{"t":"circle","p":[330,30,22],"c":"body"},{"t":"text","p":[330,36],"s":"V","c":"ax","size":15},{"t":"arrow","p":[170,18,260,18],"c":"accent","w":1.8,"head":8},{"t":"text","p":[215,12],"s":"e⁻","c":"accent","size":12},{"t":"poly","pts":[[190,200],[190,170],[470,170],[470,200]],"c":"force3","w":10},{"t":"poly","pts":[[190,200],[190,170],[470,170],[470,200]],"c":"body","w":6},{"t":"text","p":[330,162],"s":"salt bridge (KNO₃)","c":"force3","size":12},{"t":"arrow","p":[300,186,230,186],"c":"muted","w":1.4,"head":7},{"t":"text","p":[250,202],"s":"NO₃⁻","c":"muted","size":11},{"t":"arrow","p":[360,186,430,186],"c":"muted","w":1.4,"head":7},{"t":"text","p":[410,202],"s":"K⁺","c":"muted","size":11},{"t":"text","p":[130,296],"s":"anode (−): oxidation","c":"force4","size":12},{"t":"text","p":[130,314],"s":"Zn → Zn²⁺ + 2 e⁻","c":"ax","size":12},{"t":"text","p":[510,296],"s":"cathode (+): reduction","c":"force2","size":12},{"t":"text","p":[510,314],"s":"Cu²⁺ + 2 e⁻ → Cu","c":"ax","size":12}]}
---
The Daniell cell. Oxidation takes place at the zinc anode; the electrons travel along the external circuit to the copper cathode, where the copper ions are reduced. The salt bridge closes the circuit: the anions migrate towards the anode, the cations towards the cathode, keeping the two solutions neutral.
:::

Every cell has two **electrodes**, conductors in contact with the solution. The electrode where oxidation takes place is called the **anode**, that where reduction takes place the **cathode**. In a galvanic cell the anode is the negative pole, because the electrons given up by the zinc accumulate there, and the cathode is the positive pole. The **salt bridge**, a tube full of a concentrated solution of a salt such as potassium nitrate, prevents the two solutions from mixing and allows the ions to pass: without it the zinc solution would become positively charged and the copper one negatively charged, and the current would stop at once.

A cell is described with a compact notation, which writes the anode on the left and the cathode on the right; a vertical bar separates two phases, a double bar indicates the salt bridge:

$$\mathrm{Zn(s)}\,|\,\mathrm{Zn^{2+}(aq)}\,\|\,\mathrm{Cu^{2+}(aq)}\,|\,\mathrm{Cu(s)}.$$

The **voltage of the cell**, or electromotive force, $E_\text{cell}$, is the potential difference between the two electrodes when the cell delivers no current. It measures the tendency of the electrons to pass from the anode to the cathode. For the Daniell cell, with $1\un{M}$ solutions at $25\,^\circ\mathrm C$, it is $1.10\un{V}$.

## Standard reduction potentials {#potenziali}

The potential of a single electrode cannot be measured; what is measured is always the difference between two. To build a table we therefore choose a reference electrode and assign it, by convention, zero potential. The **standard hydrogen electrode** is a strip of platinum coated with finely divided platinum, immersed in a solution with unit activity of hydrogen ions, about $1\un{M}$, and bathed by hydrogen gas at $1\un{bar}$:

$$2\,\mathrm{H^+(aq)}+2\,\mathrm e^-\rightleftharpoons\mathrm{H_2(g)},\qquad E^\circ=0\un{V}.$$

The **standard reduction potential** $E^\circ$ of a half-reaction is the voltage of a cell in which that half-reaction, under standard conditions, acts as the cathode and the hydrogen electrode as the anode. The tables list the half-reactions written always as reductions. A positive potential indicates that the oxidised species of the pair is reduced more easily than hydrogen ions; a negative potential, that it is reduced less easily.

::: figura potenziali
{"w":700,"h":370,"items":[{"t":"arrow","p":[330,354,330,23.8],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,27.8],"s":"E° (V)","c":"ax","size":12,"a":"start"},{"t":"line","p":[326,341,334,341],"c":"ax","w":1.2},{"t":"text","p":[320,345],"s":"−3","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,289,334,289],"c":"ax","w":1.2},{"t":"text","p":[320,293],"s":"−2","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,237,334,237],"c":"ax","w":1.2},{"t":"text","p":[320,241],"s":"−1","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,185,334,185],"c":"ax","w":1.2},{"t":"text","p":[320,189],"s":"0","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,133,334,133],"c":"ax","w":1.2},{"t":"text","p":[320,137],"s":"1","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,81,334,81],"c":"ax","w":1.2},{"t":"text","p":[320,85],"s":"2","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,29,334,29],"c":"ax","w":1.2},{"t":"text","p":[320,33],"s":"3","c":"muted","size":11,"a":"end"},{"t":"circle","p":[330,36,4],"c":"force3"},{"t":"line","p":[334,36,372,36],"c":"muted","w":1},{"t":"text","p":[378,40],"s":"F₂/F⁻  2.87","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,106.5,4],"c":"force3"},{"t":"line","p":[288,106.5,326,106.5],"c":"muted","w":1},{"t":"text","p":[282,110.5],"s":"1.51  MnO₄⁻/Mn²⁺","c":"ax","size":11,"a":"end"},{"t":"circle","p":[330,114.3,4],"c":"force3"},{"t":"line","p":[334,114.3,372,114.3],"c":"muted","w":1},{"t":"text","p":[378,118.3],"s":"Cl₂/Cl⁻  1.36","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,143.4,4],"c":"force3"},{"t":"line","p":[334,143.4,372,143.4],"c":"muted","w":1},{"t":"text","p":[378,147.4],"s":"Ag⁺/Ag  0.80","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,167.3,4],"c":"force3"},{"t":"line","p":[288,167.3,326,167.3],"c":"muted","w":1},{"t":"text","p":[282,171.3],"s":"0.34  Cu²⁺/Cu","c":"ax","size":11,"a":"end"},{"t":"circle","p":[330,185,4],"c":"force3"},{"t":"line","p":[334,185,372,185],"c":"muted","w":1},{"t":"text","p":[378,189],"s":"H⁺/H₂  0.00","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,207.9,4],"c":"force3"},{"t":"line","p":[288,207.9,326,207.9],"c":"muted","w":1},{"t":"text","p":[282,211.9],"s":"−0.44  Fe²⁺/Fe","c":"ax","size":11,"a":"end"},{"t":"circle","p":[330,224.7,4],"c":"force3"},{"t":"line","p":[334,224.7,372,224.7],"c":"muted","w":1},{"t":"text","p":[378,228.7],"s":"Zn²⁺/Zn  −0.76","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,271.4,4],"c":"force3"},{"t":"line","p":[288,271.4,326,271.4],"c":"muted","w":1},{"t":"text","p":[282,275.4],"s":"−1.66  Al³⁺/Al","c":"ax","size":11,"a":"end"},{"t":"circle","p":[330,308.3,4],"c":"force3"},{"t":"line","p":[334,308.3,372,308.3],"c":"muted","w":1},{"t":"text","p":[378,312.3],"s":"Mg²⁺/Mg  −2.37","c":"ax","size":11,"a":"start"},{"t":"circle","p":[330,343.6,4],"c":"force3"},{"t":"line","p":[288,343.6,326,343.6],"c":"muted","w":1},{"t":"text","p":[282,347.6],"s":"−3.05  Li⁺/Li","c":"ax","size":11,"a":"end"},{"t":"arrow","p":[600,315,600,55],"c":"force2","w":2,"head":9},{"t":"text","p":[612,179],"s":"stronger","c":"force2","size":12,"a":"start"},{"t":"text","p":[612,197],"s":"oxidising agents ↑","c":"force2","size":12,"a":"start"},{"t":"arrow","p":[60,55,60,315],"c":"force4","w":2,"head":9},{"t":"text","p":[72,179],"s":"stronger","c":"force4","size":12,"a":"start"},{"t":"text","p":[72,197],"s":"reducing agents ↓","c":"force4","size":12,"a":"start"}]}
---
Standard reduction potentials of some pairs at $25\,^\circ\mathrm C$. At the top are the strongest oxidising agents, such as fluorine; at the bottom the strongest reducing agents, such as lithium. Each oxidising agent can spontaneously oxidise, under standard conditions, the reducing agents of the pairs that lie lower down.
:::

The standard voltage of a cell is calculated from the potentials of the two half-reactions.

::: legge Standard voltage of a cell
$$E^\circ_\text{cell}=E^\circ_\text{cathode}-E^\circ_\text{anode},$$
where both potentials are standard reduction potentials. The reaction is spontaneous under standard conditions if $E^\circ_\text{cell}>0$.
:::

For the Daniell cell, with $E^\circ(\mathrm{Cu^{2+}/Cu})=+0.340\un{V}$ and $E^\circ(\mathrm{Zn^{2+}/Zn})=-0.763\un{V}$, the standard voltage is $0.340-(-0.763)=1.103\un{V}$. A zinc–silver cell, with $E^\circ(\mathrm{Ag^+/Ag})=+0.800\un{V}$, would give $1.563\un{V}$. The potential is an intensive property: when a half-reaction is multiplied by two, to balance the electrons, its potential does not change, because the energy and the charge transferred double together.

## Predicting reactions {#serie}

The table of potentials puts oxidising and reducing agents in order of strength. The oxidised species of one pair spontaneously oxidises the reduced species of every pair with a lower potential. Some practical rules follow.

- **Metals and acids.** Metals with a negative standard potential, such as zinc, iron, magnesium and aluminium, are oxidised by the hydrogen ions of a $1\un{M}$ acid and give off hydrogen. Copper, silver and gold, with positive potentials, do not react with hydrochloric acid. Copper dissolves instead in nitric acid, because the nitrate ion in acidic conditions, with $E^\circ=+0.956\un{V}$ for its reduction to nitrogen monoxide, is a stronger oxidising agent than hydrogen ions.
- **Displacement of metals.** A metal reduces the ions of metals with a higher potential: zinc deposits copper, copper deposits silver from a solution of silver nitrate, in long branching crystals.
- **Halogens.** Chlorine, with $E^\circ=+1.36\un{V}$, oxidises bromide ions, $+1.065\un{V}$, and iodide ions, $+0.535\un{V}$; bromine oxidises iodide and leaves chloride unchanged.

The potentials show whether a reaction can take place, and are silent on its rate. Aluminium, with a very negative potential, is in practice stable in air and water because it is covered by a very thin, compact layer of oxide that protects it.

## Voltage, Gibbs energy and equilibrium constant {#gibbs}

The maximum electrical work that a cell can do is the product of the charge it makes circulate and the potential difference. For $n$ moles of electrons transferred in the reaction as written, the charge is $nF$, and the maximum work coincides with the decrease in the Gibbs energy.

::: legge Gibbs energy and voltage
$$\Delta G=-nFE_\text{cell},\qquad\Delta G^\circ=-nFE^\circ_\text{cell}.$$
A positive voltage corresponds to a negative Gibbs energy, that is, to a spontaneous reaction.
:::

For the Daniell cell, with $n=2$,

$$\Delta G^\circ=-2\times96{,}485\un{C/mol}\times1.103\un{V}=-2.13\times10^5\un{J/mol}=-213\un{kJ/mol}.$$

Combining with $\Delta G^\circ=-RT\ln K$ from the chapter [Chemical equilibrium](unit:chemistry-19), we link the standard voltage to the equilibrium constant:

$$E^\circ_\text{cell}=\frac{RT}{nF}\ln K=\frac{0.05916\un{V}}{n}\log K\quad\text{a }25\,^\circ\mathrm C.$$

For the reaction of the Daniell cell, $\log K=2\times1.103/0.05916=37.3$, and $K\simeq2\times10^{37}$: at equilibrium practically no copper ions are left in solution. Measurements of voltage are one of the most precise methods for determining very large or very small equilibrium constants, such as solubility products. The cell formed by the silver–silver chloride electrode, $E^\circ=+0.2223\un{V}$, and by the silver electrode, $+0.800\un{V}$, corresponds to the reaction $\mathrm{AgCl(s)}\rightleftharpoons\mathrm{Ag^+}+\mathrm{Cl^-}$, with $\log K_\mathrm{sp}=(0.2223-0.800)/0.05916$, that is, $K_\mathrm{sp}\simeq1.7\times10^{-10}$, in agreement with the value of the chapter [Solubility and heterogeneous equilibrium](unit:chemistry-13).

## The Nernst equation {#nernst}

The voltage of a cell changes with the concentrations, like the Gibbs energy. Dividing the relation $\Delta G=\Delta G^\circ+RT\ln Q$ by $-nF$ we obtain the equation proposed in 1889 by Walther Nernst.

::: legge Nernst equation
$$E_\text{cell}=E^\circ_\text{cell}-\frac{RT}{nF}\ln Q=E^\circ_\text{cell}-\frac{0.05916\un{V}}{n}\log Q\quad\text{a }25\,^\circ\mathrm C,$$
where $Q$ is the reaction quotient of the cell reaction.
:::

For the Daniell cell the quotient is $Q=[\mathrm{Zn^{2+}}]/[\mathrm{Cu^{2+}}]$, because solid metals do not appear. With $[\mathrm{Zn^{2+}}]=1.0\un{M}$ and $[\mathrm{Cu^{2+}}]=0.010\un{M}$, $\log Q=2$ and

$$E=1.103-\frac{0.05916}{2}\times2=1.044\un{V}.$$

::: figura nernst
{"w":660,"h":290,"items":[{"t":"line","p":[80,250,620,250],"c":"ax","w":1.4},{"t":"arrow","p":[330,282,330,22],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,30],"s":"E (V)","c":"ax","size":12,"a":"start"},{"t":"text","p":[618,236],"s":"log Q","c":"ax","size":12,"a":"end"},{"t":"line","p":[90,246,90,254],"c":"ax","w":1.2},{"t":"text","p":[90,270],"s":"−6","c":"muted","size":11},{"t":"line","p":[170,246,170,254],"c":"ax","w":1.2},{"t":"text","p":[170,270],"s":"−4","c":"muted","size":11},{"t":"line","p":[250,246,250,254],"c":"ax","w":1.2},{"t":"text","p":[250,270],"s":"−2","c":"muted","size":11},{"t":"line","p":[410,246,410,254],"c":"ax","w":1.2},{"t":"text","p":[410,270],"s":"2","c":"muted","size":11},{"t":"line","p":[490,246,490,254],"c":"ax","w":1.2},{"t":"text","p":[490,270],"s":"4","c":"muted","size":11},{"t":"line","p":[570,246,570,254],"c":"ax","w":1.2},{"t":"text","p":[570,270],"s":"6","c":"muted","size":11},{"t":"line","p":[326,194,334,194],"c":"ax","w":1.2},{"t":"text","p":[320,198],"s":"1.0","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,138,334,138],"c":"ax","w":1.2},{"t":"text","p":[320,142],"s":"1.1","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,82,334,82],"c":"ax","w":1.2},{"t":"text","p":[320,86],"s":"1.2","c":"muted","size":11,"a":"end"},{"t":"plot","o":[330,250],"sx":40,"sy":560,"pts":[[-6,0.380478],[6,0.025522]],"c":"force2","w":2.6},{"t":"circle","p":[330,136.3,5],"c":"force4"},{"t":"text","p":[342,130.3],"s":"Q = 1: E = E° = 1.103 V","c":"force4","size":12,"a":"start"},{"t":"circle","p":[410,169.4,5],"c":"force3"},{"t":"text","p":[420,157.4],"s":"[Cu²⁺] = 0.010 M: 1.044 V","c":"force3","size":12,"a":"start"},{"t":"text","p":[98,177.2],"s":"slope: −0.0296 V per unit of log Q","c":"muted","size":11,"a":"start"}]}
---
Voltage of the Daniell cell at $25\,^\circ\mathrm C$ as a function of the logarithm of the reaction quotient. Each factor of ten in $Q$ lowers the voltage by $0.0296\un{V}$. While the cell is working the copper ions are consumed and the zinc ions accumulate, $Q$ grows and the voltage decreases; it would vanish at equilibrium, with $\log Q=37.3$.
:::

The equation explains why a cell runs down: as the reaction proceeds, the quotient grows towards the constant and the voltage decreases, until at equilibrium it vanishes. It also explains **concentration cells**, formed by two equal electrodes immersed in solutions of the same ion at different concentrations. Two copper electrodes in $1.0\un{M}$ and $0.0010\un{M}$ solutions of copper ions give a voltage of $(0.05916/2)\times3=0.089\un{V}$: the electrons pass from the electrode in the dilute solution, where the copper dissolves, to that in the concentrated solution, where it is deposited, until the two concentrations become equal.

::: approfondimento How the pH meter works
The pH meter, presented in the chapter [Acids, bases and pH](unit:chemistry-21), is a concentration cell for hydrogen ions. The glass electrode is a very thin bulb of special glass, which contains a solution at fixed pH and an internal reference electrode. Hydrogen ions change places with sodium ions in the surface layers of the glass, and between the two faces of the bulb a potential difference is established that depends on the ratio between the concentrations of hydrogen ions inside and outside. According to the Nernst equation, at $25\,^\circ\mathrm C$ the voltage measured with respect to a second reference electrode changes by $59.16\un{mV}$ for each unit of pH. The instrument is calibrated with two or more buffers of known pH and converts the voltage into pH. The glass electrode was proposed in 1909 by Fritz Haber and Zygmunt Klemensiewicz; the first commercial pH meter, by Arnold Beckman, dates from 1934.
:::

## Batteries, accumulators and fuel cells {#batterie}

Practical cells replace the solutions and the salt bridge of the Daniell cell with pastes and porous separators, so as to be compact, sturdy and portable. We distinguish **primary cells**, which are thrown away when the reaction has run out, and **accumulators** or secondary cells, which are recharged by making the inverse reaction take place with an external current.

- **Alkaline cell.** It is the most widespread primary cell, at $1.5\un{V}$. The anode is zinc powder, the cathode manganese dioxide, the electrolyte a paste of potassium hydroxide. The zinc is oxidised, the manganese goes from oxidation number $+4$ to $+3$.
- **Lead accumulator.** It is the battery of cars. Each cell has a lead anode and a lead dioxide cathode, immersed in sulfuric acid. During discharge both electrodes are transformed into lead sulfate:
$$\mathrm{Pb}+\mathrm{PbO_2}+2\,\mathrm{H_2SO_4}\longrightarrow2\,\mathrm{PbSO_4}+2\,\mathrm{H_2O}.$$
The standard voltage is $1.69-(-0.356)=2.05\un{V}$; six cells in series give the $12\un{V}$ of the battery. During charging the reaction is reversed. The density of the acid decreases during discharge, because the sulfuric acid is consumed and water forms, and measuring it shows the state of charge.
- **Lithium-ion accumulator.** In telephones, laptops and electric cars, lithium ions move through an organic electrolyte between an anode of graphite, into whose layers they are inserted, and a cathode of a metal oxide, such as lithium cobalt oxide. The voltage of a cell is around $3.6$–$3.7\un{V}$, and lithium, extremely light and with the most negative potential in the table, makes it possible to store a lot of energy in a small mass. John Goodenough, Stanley Whittingham and Akira Yoshino received the Nobel Prize in Chemistry in 2019 for this invention.
- **Fuel cell.** A fuel cell receives its reactants continuously from outside, instead of containing them. In the hydrogen fuel cell, hydrogen is oxidised at the anode and the oxygen of the air is reduced at the cathode, producing only water. The standard voltage is $1.229\un{V}$, and the Gibbs energy of the reaction, $-237.1\un{kJ}$ per mole of liquid water, is $83\%$ of its enthalpy: this is the maximum theoretical efficiency, much higher than that of a heat engine. Fuel cells supplied the electrical energy of the Gemini and Apollo space capsules; on the Apollo missions the water produced was also used for drinking.

::: quotidiano The lemon battery
A lemon with a galvanised screw and a coin or a copper wire stuck into its flesh is a cell: the zinc is oxidised, and at the copper the hydrogen ions of the citric acid are reduced. A voltmeter reads about one volt. Yet the lemon battery barely lights a light-emitting diode: its internal resistance is large, the surface of the electrodes small, and the current it can deliver is a few tenths of a milliampere. The voltage says how much energy each electron carries; the current, how many electrons pass every second. A useful battery must offer both.
:::

## Corrosion {#corrosione}

**Corrosion** is the unwanted oxidation of a metal by its environment. The most important case is the formation of rust on iron, which every year destroys a considerable fraction of the steel produced. Iron rusts in the presence of water and oxygen together; dry iron, or iron immersed in water free of oxygen, lasts a long time.

The mechanism is that of a miniature cell. Under a drop of water, the iron is oxidised in the central region, where oxygen arrives with difficulty and which acts as the anode; the electrons cross the metal and reduce the oxygen at the edge of the drop, where the air is near and which acts as the cathode:

$$\mathrm{Fe}\longrightarrow\mathrm{Fe^{2+}}+2\,\mathrm e^-,\qquad\mathrm{O_2}+2\,\mathrm{H_2O}+4\,\mathrm e^-\longrightarrow4\,\mathrm{OH^-}.$$

The iron(II) and hydroxide ions meet in the water; oxygen oxidises the iron further, and a hydrated oxide of iron(III) precipitates, rust, which is porous and crumbly and does not protect the metal underneath. Dissolved salts, such as the sodium chloride spread on roads in winter or present in sea air, speed up the process because they make the water a better conductor.

::: figura corrosione
{"w":660,"h":260,"items":[{"t":"rect","p":[40,200,580,50],"c":"muted","r":2},{"t":"text","p":[330,232],"s":"iron","c":"ax","size":13},{"t":"poly","pts":[[110,200],[550,200],[549.3,191.4],[547.3,182.8],[543.9,174.3],[539.2,166],[533.3,157.9],[526,150.1],[517.6,142.5],[508,135.3],[497.3,128.6],[485.6,122.2],[472.9,116.4],[459.3,111],[444.9,106.2],[429.9,102],[414.2,98.4],[398,95.4],[381.4,93],[364.4,91.4],[347.3,90.3],[330,90],[312.7,90.3],[295.6,91.4],[278.6,93],[262,95.4],[245.8,98.4],[230.1,102],[215.1,106.2],[200.7,111],[187.1,116.4],[174.4,122.2],[162.7,128.6],[152,135.3],[142.4,142.5],[134,150.1],[126.7,157.9],[120.8,166],[116.1,174.3],[112.7,182.8],[110.7,191.4],[110,200]],"c":"force2","w":2},{"t":"text","p":[330,84],"s":"drop of water","c":"force2","size":12},{"t":"text","p":[330,140],"s":"anodic region (little O₂)","c":"force4","size":12},{"t":"text","p":[330,158],"s":"Fe → Fe²⁺ + 2 e⁻","c":"ax","size":12},{"t":"arrow","p":[330,190,330,176],"c":"force4","w":1.6,"head":7},{"t":"text","p":[20,30],"s":"cathodic region, at the edge (plenty of O₂)","c":"force3","size":11,"a":"start"},{"t":"text","p":[20,48],"s":"O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻","c":"ax","size":11,"a":"start"},{"t":"arrow","p":[70,56,124,180],"c":"force3","w":1.4,"head":7},{"t":"arrow","p":[300,205,175,205],"c":"accent","w":1.6,"head":7},{"t":"text","p":[240,222],"s":"e⁻ in the metal","c":"accent","size":11},{"t":"arrow","p":[360,205,485,205],"c":"accent","w":1.6,"head":7},{"t":"circle","p":[160,196,5],"c":"force"},{"t":"circle","p":[500,196,5],"c":"force"},{"t":"text","p":[520,186],"s":"rust","c":"force","size":11,"a":"start"}]}
---
The corrosion of iron under a drop of water. At the centre, where oxygen is scarce, the iron is oxidised; at the edge, where oxygen is abundant, oxygen is reduced. The electrons pass through the metal; the rust is deposited between the two regions.
:::

Protection follows from the mechanism. **Painting** isolates the iron from water and oxygen. **Galvanising**, coating with a layer of zinc, protects even where the layer is scratched: zinc, with a more negative potential than iron, is oxidised in its place and keeps it reduced. For ships, oil pipelines and buried tanks **cathodic protection** is used: blocks of magnesium or zinc connected to the structure are slowly consumed as sacrificial anodes, and must be replaced from time to time. Joining two different metals in a damp environment, on the contrary, speeds up the corrosion of the one with the lower potential: the Statue of Liberty, with its copper skin held up by an iron framework, had to be restored in the mid-1980s precisely because of the corrosion of the framework at the points of contact.

## Electrolysis {#elettrolisi}

A galvanic cell uses a spontaneous reaction to produce current. The inverse process, **electrolysis**, uses a current supplied from outside to make a non-spontaneous reaction take place. In an **electrolytic cell** the generator pushes electrons into one electrode, which becomes the cathode, where reduction takes place, and takes them from the other, which becomes the anode, where oxidation takes place. In an electrolytic cell the cathode is the negative pole, the opposite of a galvanic cell; the definitions of anode and cathode, linked to the type of reaction, stay the same.

::: figura elettrolisi
{"w":660,"h":330,"items":[{"t":"poly","pts":[[150,110],[150,270],[510,270],[510,110]],"c":"ax","w":1.8},{"t":"text","p":[330,252],"s":"molten NaCl","c":"muted","size":12},{"t":"rect","p":[200,80,30,140],"c":"body","r":3},{"t":"poly","pts":[[200,80],[230,80],[230,220],[200,220]],"close":true,"c":"force4","w":1.6},{"t":"rect","p":[430,80,30,140],"c":"body","r":3},{"t":"poly","pts":[[430,80],[460,80],[460,220],[430,220]],"close":true,"c":"force2","w":1.6},{"t":"poly","pts":[[215,80],[215,40],[300,40]],"c":"ax","w":1.6},{"t":"poly","pts":[[360,40],[445,40],[445,80]],"c":"ax","w":1.6},{"t":"line","p":[300,32,300,48],"c":"ax","w":2.4},{"t":"line","p":[312,26,312,54],"c":"ax","w":2.4},{"t":"line","p":[324,32,324,48],"c":"ax","w":2.4},{"t":"line","p":[336,26,336,54],"c":"ax","w":2.4},{"t":"line","p":[336,40,360,40],"c":"ax","w":1.6},{"t":"text","p":[330,18],"s":"generator","c":"muted","size":11},{"t":"arrow","p":[260,52,220,52],"c":"accent","w":1.6,"head":7},{"t":"arrow","p":[440,52,400,52],"c":"accent","w":1.6,"head":7},{"t":"text","p":[410,66],"s":"e⁻","c":"accent","size":11},{"t":"text","p":[245,66],"s":"e⁻","c":"accent","size":11},{"t":"text","p":[215,296],"s":"cathode (−): reduction","c":"force4","size":12},{"t":"text","p":[215,314],"s":"Na⁺ + e⁻ → Na","c":"ax","size":12},{"t":"text","p":[445,296],"s":"anode (+): oxidation","c":"force2","size":12},{"t":"text","p":[445,314],"s":"2 Cl⁻ → Cl₂ + 2 e⁻","c":"ax","size":12},{"t":"text","p":[260,170],"s":"Na⁺ →","c":"force","size":12},{"t":"text","p":[400,170],"s":"← Cl⁻","c":"force3","size":12}]}
---
Electrolysis of molten sodium chloride. The generator pushes the electrons towards the cathode, where the sodium ions are reduced to metallic sodium, and takes them from the anode, where the chloride ions are oxidised to chlorine gas.
:::

In molten sodium chloride the sodium ions migrate towards the cathode and are reduced to liquid sodium, the chloride ions migrate towards the anode and are oxidised to chlorine gas. This is the process by which sodium and other highly reactive metals are produced industrially. To make the reaction take place we need a voltage at least equal to the voltage of the cell that would work in the opposite direction; in practice more is needed, because the reactions at the electrodes have activation energies and the solution has a resistance. This excess voltage is called the **overpotential**. In the electrolysis of water, which has a minimum voltage of $1.229\un{V}$, the overpotentials of the electrodes bring the working voltage to about $1.8$–$2\un{V}$.

In aqueous solution electrolysis is complicated by the possible oxidation or reduction of water itself. In the electrolysis of a concentrated solution of sodium chloride, the **chlor-alkali** process, at the cathode water is reduced, forming hydrogen and hydroxide ions, and at the anode the chloride ion is oxidised, because of the overpotentials that make the oxidation of water slower. The process produces chlorine, hydrogen and sodium hydroxide together, three of the substances most used by the chemical industry.

## Faraday’s laws {#faraday}

Michael Faraday discovered in 1834 that the amount of substance transformed at an electrode is proportional to the charge that passes through the cell. In modern terms, each mole of electrons carries the charge of one Faraday constant, $96{,}485\un{C}$, and the stoichiometry of the half-reaction says how many moles of product correspond to each mole of electrons.

::: metodo Electrolysis calculations
1. Calculate the charge: $Q=It$, with the current in amperes and the time in seconds.
2. Calculate the moles of electrons: $n_{\mathrm e}=Q/F$.
3. With the half-reaction, pass to the moles of product: for $\mathrm{Cu^{2+}}+2\,\mathrm e^-\to\mathrm{Cu}$, one mole of copper for every two moles of electrons.
4. Pass to the mass with the molar mass.
:::

::: esempio Copper plating
A current of $2.00\un{A}$ passes for one hour through a solution of copper sulfate. How much copper is deposited at the cathode?

The charge is $Q=2.00\un{A}\times3600\un{s}=7200\un{C}$; the moles of electrons are $7200/96{,}485=0.0746$, those of copper half as many, $0.0373$; the mass is $0.0373\times63.55\un{g/mol}=2.37\un{g}$.
:::

Electrolysis has enormous industrial applications. Aluminium has been produced since 1886 by the process invented independently by Charles Martin Hall in the United States and Paul Héroult in France: aluminium oxide, dissolved in molten cryolite at about $950\,^\circ\mathrm C$, is electrolysed between carbon electrodes. Each kilogram of aluminium requires three moles of electrons for each mole of metal, that is, about $1.07\times10^7\un{C}$; with a working voltage of around $4.5\un{V}$ about $13\un{kWh}$ are needed, and this is why recycling aluminium, which requires only a small fraction of that energy, is so worthwhile. **Electroplating** deposits thin layers of precious or resistant metals, such as gold, silver, nickel and chromium, on objects made of less valuable metal; electrolytic refining brings copper to the purity of $99.99\%$ required by electrical conductors.

::: storia From Galvani to Nernst
In the 1780s the Bologna physician Luigi Galvani observed that the legs of a dissected frog contracted when the nerves and muscles were connected by two different metals, and attributed the phenomenon to an “animal electricity”. Alessandro Volta, in Pavia, maintained that the electricity arose from the contact between the different metals, and in 1800 described in a letter to the Royal Society his pile, a column of alternating discs of zinc and copper separated by cardboard soaked in salt water: the first generator of direct current. Within a few months the pile was used to decompose water, and a few years later Humphry Davy isolated sodium and potassium by electrolysis. In 1834 Michael Faraday stated the laws of electrolysis and, with the philosopher William Whewell, coined the terms electrode, anode, cathode, ion and electrolyte. Daniell built his two-liquid cell in 1836, stable enough to power the first telegraph lines. In 1889 Walther Nernst linked the voltage of cells to the concentrations with the equation that bears his name; he received the Nobel Prize in Chemistry in 1920, for his work in thermochemistry.
:::

## Common mistakes {#errori}

::: errore The anode is always the positive pole
The anode is defined by the reaction that takes place there, oxidation. In a galvanic cell it is the negative pole; in an electrolytic cell it is the positive pole, connected to the positive terminal of the generator.
:::

::: errore Multiplying a half-reaction multiplies its potential
The potential is an intensive quantity, the energy per unit charge. Doubling the coefficients doubles the energy and the charge, and the potential stays the same. What is multiplied instead is $\Delta G^\circ$ and the number of electrons.
:::

::: errore For the voltage of the cell the reduction potentials are added
With the tabulated reduction potentials, the voltage is the difference $E^\circ_\text{cathode}-E^\circ_\text{anode}$. Adding them would be correct only after first changing the sign of the potential of the anode, to turn it into an oxidation potential.
:::

::: errore A positive potential guarantees a fast reaction
The potential concerns the Gibbs energy, and hence spontaneity. The rate depends on the activation barriers at the electrodes, which can be high, as shown by overpotentials and by the apparent stability of aluminium.
:::

::: errore The voltage of a cell stays constant until it is flat
According to the Nernst equation the voltage decreases as the reactants are consumed and the products accumulate. In commercial cells the decrease is limited because many reactants and products are solids, with constant activity, until one reactant runs out.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- Oxidation is loss of electrons, reduction gain; the oxidising agent is reduced, the reducing agent is oxidised.
- Oxidation numbers follow the accounting of the electrons; a reaction is a redox reaction if any of them changes.
- Redox equations are balanced with the method of half-reactions, with $\mathrm{H_2O}$ and $\mathrm{H^+}$ in acidic conditions, and then $\mathrm{OH^-}$ in basic conditions.
- In a galvanic cell oxidation takes place at the anode, the negative pole, and reduction at the cathode, the positive pole; the salt bridge closes the circuit.
- $E^\circ_\text{cell}=E^\circ_\text{cathode}-E^\circ_\text{anode}$; the reaction is spontaneous if it is positive.
- $\Delta G^\circ=-nFE^\circ$ and, at $25\,^\circ\mathrm C$, $E^\circ=(0.05916\un{V}/n)\log K$.
- Nernst equation: $E=E^\circ-(0.05916\un{V}/n)\log Q$.
- The corrosion of iron is a miniature cell; it is prevented with paints, galvanising and sacrificial anodes.
- In electrolysis the external current makes non-spontaneous reactions take place; the moles transformed are linked to the charge by $n_{\mathrm e}=It/F$.
:::

## Glossary {#glossario}

- **Oxidation** and **reduction**: loss and gain of electrons.
- **Oxidising agent** and **reducing agent**: species that are reduced or oxidised, causing the oxidation or the reduction of the other.
- **Oxidation number**: charge that an atom would have if all its bonds were ionic.
- **Half-reaction**: part of a redox reaction that describes only the oxidation or only the reduction.
- **Disproportionation**: reaction in which the same species is oxidised and reduced.
- **Galvanic cell**: device that produces electrical energy from a spontaneous redox reaction.
- **Anode** and **cathode**: electrodes where oxidation and reduction respectively take place.
- **Salt bridge**: ionic connection between the two half-cells.
- **Standard reduction potential**: voltage of a standard half-cell measured with respect to the standard hydrogen electrode.
- **Faraday constant**: charge of one mole of electrons, $96{,}485\un{C/mol}$.
- **Nernst equation**: relation between the voltage of a cell and the reaction quotient.
- **Concentration cell**: cell with two equal electrodes in solutions of different concentrations.
- **Accumulator**: rechargeable cell.
- **Fuel cell**: galvanic cell supplied continuously with the reactants.
- **Corrosion**: unwanted oxidation of a metal by its environment.
- **Sacrificial anode**: more easily oxidised metal connected to a structure to protect it.
- **Electrolysis**: non-spontaneous reaction caused by an electric current.
- **Overpotential**: voltage in excess of the thermodynamic one, needed for a reaction at the electrodes.

## Exercises {#esercizi}

The exercises are divided into three levels. Unless otherwise stated, the temperature is $25\,^\circ\mathrm C$ and the standard potentials are those of the text; moreover $E^\circ(\mathrm{Ni^{2+}/Ni})=-0.257\un{V}$ and $E^\circ(\mathrm{Mg^{2+}/Mg})=-2.372\un{V}$.

::: esercizio Oxidation numbers [base]
Assign the oxidation number to nitrogen in $\mathrm{NH_3}$, $\mathrm{NO_2}$, $\mathrm{HNO_3}$ and $\mathrm{NO_2^-}$; to sulfur in $\mathrm{S_2O_3^{2-}}$ and $\mathrm{SO_3^{2-}}$; to chlorine in $\mathrm{ClO_4^-}$ and $\mathrm{ClO^-}$.
>>> soluzione
Nitrogen: $-3$, $+4$, $+5$, $+3$. Sulfur: $+2$ in thiosulfate, as an average value, and $+4$ in sulfite. Chlorine: $+7$ in perchlorate, $+1$ in hypochlorite.
:::

::: esercizio Who oxidises and who reduces [base]
Identify the oxidising agent and the reducing agent in the reactions $2\,\mathrm{Al}+3\,\mathrm{Cl_2}\to2\,\mathrm{AlCl_3}$ and $\mathrm{Fe_2O_3}+3\,\mathrm{CO}\to2\,\mathrm{Fe}+3\,\mathrm{CO_2}$. What is special about the reaction $2\,\mathrm{H_2O_2}\to2\,\mathrm{H_2O}+\mathrm{O_2}$?
>>> soluzione
In the first aluminium, from $0$ to $+3$, is the reducing agent; chlorine, from $0$ to $-1$, is the oxidising agent. In the second carbon monoxide, with carbon from $+2$ to $+4$, is the reducing agent; iron oxide, with iron from $+3$ to $0$, is the oxidising agent. In the third oxygen, at $-1$ in the peroxide, goes partly to $-2$ and partly to $0$: it is a disproportionation, and the peroxide is oxidising agent and reducing agent at once.
:::

::: esercizio Standard voltages [base]
Calculate the standard voltage of the magnesium–silver and iron–copper cells, identifying the anode of each.
>>> soluzione
Magnesium–silver: magnesium anode, $E^\circ=0.800-(-2.372)=3.172\un{V}$. Iron–copper: iron anode, $E^\circ=0.340-(-0.440)=0.780\un{V}$.
:::

::: esercizio Does it take place or not [base]
Predict whether a spontaneous reaction takes place under standard conditions: (a) an iron nail in a solution of copper sulfate; (b) a silver wire in $1\un{M}$ hydrochloric acid; (c) chlorine gas in a solution of potassium iodide; (d) a strip of copper in a solution of zinc sulfate.
>>> soluzione
(a) Yes: iron, with a lower potential, is oxidised and copper is deposited. (b) No: silver has a higher potential than hydrogen. (c) Yes: chlorine oxidises iodide to iodine. (d) No: copper does not reduce zinc ions, the spontaneous reaction is the inverse one.
:::

::: esercizio Notation of a cell [base]
For the cell $\mathrm{Ni(s)}\,|\,\mathrm{Ni^{2+}}\,\|\,\mathrm{Ag^+}\,|\,\mathrm{Ag(s)}$ identify the anode and cathode, write the overall balanced reaction and calculate the standard voltage.
>>> soluzione
Nickel anode, silver cathode; the electrons go from the nickel to the silver. The reaction is $\mathrm{Ni}+2\,\mathrm{Ag^+}\to\mathrm{Ni^{2+}}+2\,\mathrm{Ag}$, and $E^\circ=0.800-(-0.257)=1.057\un{V}$.
:::

::: esercizio Permanganate and hydrogen peroxide [medio]
Balance in acidic conditions the reaction between the permanganate ion and hydrogen peroxide, which forms the manganese(II) ion and oxygen.
>>> soluzione
Reduction: $\mathrm{MnO_4^-}+8\,\mathrm{H^+}+5\,\mathrm e^-\to\mathrm{Mn^{2+}}+4\,\mathrm{H_2O}$. Oxidation: $\mathrm{H_2O_2}\to\mathrm{O_2}+2\,\mathrm{H^+}+2\,\mathrm e^-$. Multiplying by $2$ and by $5$ and simplifying:
$$2\,\mathrm{MnO_4^-}+5\,\mathrm{H_2O_2}+6\,\mathrm{H^+}\longrightarrow2\,\mathrm{Mn^{2+}}+5\,\mathrm{O_2}+8\,\mathrm{H_2O}.$$
Eighteen oxygen atoms, sixteen of hydrogen and charge $+4$ on each side.
:::

::: esercizio A balancing in basic conditions [medio]
Balance in basic conditions the reaction between chromium(III) hydroxide and the chlorate ion, which forms the chromate ion and the chloride ion.
>>> soluzione
The two half-reactions are
$$\begin{aligned}
\mathrm{Cr(OH)_3}+5\,\mathrm{OH^-}&\to\mathrm{CrO_4^{2-}}+4\,\mathrm{H_2O}+3\,\mathrm e^-,\\
\mathrm{ClO_3^-}+3\,\mathrm{H_2O}+6\,\mathrm e^-&\to\mathrm{Cl^-}+6\,\mathrm{OH^-}.
\end{aligned}$$
Multiplying the first by $2$ and adding:
$$2\,\mathrm{Cr(OH)_3}+\mathrm{ClO_3^-}+4\,\mathrm{OH^-}\longrightarrow2\,\mathrm{CrO_4^{2-}}+\mathrm{Cl^-}+5\,\mathrm{H_2O}.$$
:::

::: esercizio Energy and constant [medio]
Calculate $\Delta G^\circ$ and the equilibrium constant of the reaction $\mathrm{Zn}+2\,\mathrm{Ag^+}\to\mathrm{Zn^{2+}}+2\,\mathrm{Ag}$.
>>> soluzione
$E^\circ=0.800-(-0.763)=1.563\un{V}$ and $n=2$. $\Delta G^\circ=-2\times96{,}485\times1.563\un{J}\simeq-302\un{kJ}$. $\log K=2\times1.563/0.05916=52.8$, and $K\simeq7\times10^{52}$.
:::

::: esercizio A cell away from the standard [medio]
Calculate the voltage of the cell $\mathrm{Zn}\,|\,\mathrm{Zn^{2+}}(0.10\un{M})\,\|\,\mathrm{Cu^{2+}}(0.50\un{M})\,|\,\mathrm{Cu}$.
>>> soluzione
$Q=0.10/0.50=0.20$ and $\log Q=-0.70$, so
$$E=1.103-\frac{0.05916}{2}\times(-0.70)=1.103+0.021=1.124\un{V}.$$
With more oxidising agent and less product the voltage exceeds the standard one.
:::

::: esercizio Silver plating [medio]
How long does it take to deposit $1.00\un{g}$ of silver on an object with a current of $0.500\un{A}$, from a solution of $\mathrm{Ag^+}$ ions?
>>> soluzione
The moles of silver, and of electrons, are $1.00/107.87=9.27\times10^{-3}$. The charge is $9.27\times10^{-3}\times96{,}485=894\un{C}$, and the time $894/0.500=1789\un{s}$, about $30$ minutes.
:::

::: esercizio Copper(I) in water [avanzato]
With $E^\circ(\mathrm{Cu^+/Cu})=+0.520\un{V}$ and $E^\circ(\mathrm{Cu^{2+}/Cu^+})=+0.159\un{V}$, show that the copper(I) ion disproportionates in water according to $2\,\mathrm{Cu^+}\to\mathrm{Cu}+\mathrm{Cu^{2+}}$, and calculate the constant.
>>> soluzione
In the disproportionation the copper(I) ion is reduced to copper, cathode with $+0.520\un{V}$, and is oxidised to copper(II), anode with $+0.159\un{V}$. $E^\circ=0.520-0.159=0.361\un{V}$, positive: the reaction is spontaneous. With $n=1$, $\log K=0.361/0.05916=6.10$, and $K\simeq1.3\times10^6$. This is why soluble copper(I) salts are unstable in aqueous solution.
:::

::: esercizio Measuring pH with hydrogen [avanzato]
A cell is formed by a standard hydrogen electrode, as the cathode, and by a hydrogen electrode, with hydrogen at $1\un{bar}$, immersed in a solution of unknown pH, as the anode. The measured voltage is $0.236\un{V}$. Calculate the pH.
>>> soluzione
The cell reaction transfers hydrogen ions from the standard solution to the unknown one, and it is a concentration cell with $E^\circ=0$ and $n=1$. The quotient is $[\mathrm{H^+}]_x/1$, and so $E=-0.05916\log[\mathrm{H^+}]_x$, that is, $E=0.05916\,\mathrm{pH}_x$. Hence $\mathrm{pH}=0.236/0.05916=3.99$.
:::

::: esercizio The car battery [avanzato]
A $12\un{V}$ lead battery has a capacity of $60\un{Ah}$. Calculate the energy stored, $\Delta G^\circ$ per mole of lead consumed in one cell, and the mass of lead transformed into sulfate in each cell during a complete discharge.
>>> soluzione
The energy is $12\un{V}\times60\un{Ah}=720\un{Wh}$, about $2.6\un{MJ}$. With $E^\circ=2.05\un{V}$ and $n=2$, $\Delta G^\circ=-2\times96{,}485\times2.05\un{J}\simeq-396\un{kJ}$ per mole of lead. The charge is $60\times3600=2.16\times10^5\un{C}$, that is, $2.24\un{mol}$ of electrons, which in each cell oxidise $1.12\un{mol}$ of lead, about $232\un{g}$; in the six cells about $1.4\un{kg}$ of lead are consumed at the anode, besides the lead dioxide at the cathode.
:::

::: esercizio The energy of aluminium [avanzato]
Calculate the charge needed to produce $1.00\un{kg}$ of aluminium by electrolysis and the electrical energy required with a working voltage of $4.5\un{V}$, in kilowatt-hours.
>>> soluzione
The moles of aluminium are $1000/26.98=37.1$, those of electrons three times as many, $111.2$. The charge is $111.2\times96{,}485=1.07\times10^7\un{C}$, and the energy $1.07\times10^7\times4.5\un{J}=4.8\times10^7\un{J}$, that is, about $13\un{kWh}$.
:::

::: esercizio The efficiency of the hydrogen cell [avanzato]
With $\Delta G^\circ=-237.1\un{kJ}$ and $\Delta H^\circ=-285.8\un{kJ}$ per mole of liquid water, calculate the standard voltage of the hydrogen fuel cell and its maximum theoretical efficiency, understood as the ratio between electrical work and enthalpy of combustion.
>>> soluzione
Each mole of water requires two moles of electrons: $E^\circ=237{,}100/(2\times96{,}485)=1.229\un{V}$. The maximum efficiency is $237.1/285.8\simeq0.83$. The difference, $T\Delta S^\circ$, is the heat that the cell inevitably gives to the surroundings even when it works ideally.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original; the data of the titration with permanganate and of the battery are illustrative. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 5-4–5-6 and 19-1–19-8. The numerical data come from the following sources.

1. Faraday constant and gas constant: CODATA 2022 recommended values.
2. Standard reduction potentials at $25\,^\circ\mathrm C$: table D.4 in appendix D of the textbook by Petrucci et al., in agreement with A. J. Bard, R. Parsons and J. Jordan, *Standard Potentials in Aqueous Solution*, IUPAC, Marcel Dekker, New York, 1985.
3. Gibbs energy and enthalpy of formation of liquid water: NBS tables (D. D. Wagman et al., J. Phys. Chem. Ref. Data 11, 1982, supplement 2). Solubility product of silver chloride: chapter [Solubility and heterogeneous equilibrium](unit:chemistry-13). Molar masses: IUPAC standard atomic weights (CIAAW).
4. Voltages of commercial cells, conditions of the Hall–Héroult process and energy consumption of aluminium: technical literature of industrial electrochemistry. Nobel Prizes in Chemistry 2019 and 1920: Nobel Foundation.
5. For the history: L. Galvani, *De viribus electricitatis in motu musculari commentarius*, Bologna, 1791; A. Volta, Phil. Trans. R. Soc. 90 (1800) 403; M. Faraday, Phil. Trans. R. Soc. 124 (1834) 77; J. F. Daniell, Phil. Trans. R. Soc. 126 (1836) 107; W. Nernst, Z. Phys. Chem. 4 (1889) 129; F. Haber and Z. Klemensiewicz, Z. Phys. Chem. 67 (1909) 385.
