---
id: m02
titolo: Gibbs energy, coupling and barriers
sottotitolo: What can happen, how to push what would not happen, how fast
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: Gibbs energy; exergonic reaction; endergonic reaction; reaction quotient; energy coupling; hydrolysis of ATP; activation energy; transition state; Arrhenius law
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §6.3-6.4; P. Atkins, J. de Paula, Physical Chemistry, 11th ed., chs. 3, 17; Book of the galaxy, chapter “Energy, enzymes and catalysis”, sections “Gibbs energy”, “Coupling reactions” and “Rate and activation energy”
c-gr: g/9.81
---

The station base of {{pianeta}} houses the bioenergetics laboratory, where Hélène Dubois keeps on the wall a sign with two columns: “can it” and “how fast”.

The module develops the first column and opens the second.

## Gibbs energy {#gibbs}

To know whether a reaction can take place spontaneously at constant temperature and pressure one uses the **Gibbs energy**, $G = H - TS$, which combines enthalpy and entropy.

A reaction is spontaneous when the Gibbs energy decreases:

$$\Delta G = \Delta H - T\,\Delta S < 0 .$$

A reaction with negative Gibbs energy is called **exergonic** and can supply work; one with positive energy is called **endergonic** and requires work. At equilibrium the change is zero.

| Sign of ΔH | Sign of ΔS | Outcome |
|---|---|---|
| negative | positive | spontaneous at every temperature |
| negative | negative | spontaneous at low temperature |
| positive | positive | spontaneous at high temperature |
| positive | negative | never spontaneous |

The fourth row is the one that explains why many biosynthetic reactions become possible only with coupling: building a complex molecule lowers the entropy and requires energy, so a push is needed.

## Non-standard conditions {#nonstandard}

The change in Gibbs energy depends on the concentrations.

::: legge Gibbs energy in non-standard conditions
$$\Delta G = \Delta G^\circ + RT \ln Q$$
where $Q$ is the reaction quotient, that is, the ratio between the product of the concentrations of the products and that of the reactants, each raised to its own coefficient. At equilibrium $Q = K$ and the change vanishes, so $K = e^{-\Delta G^\circ/(RT)}$.
:::

In biochemistry the standard state is different: the pH is 7 instead of a concentration of hydrogen ions equal to one mole per litre, and the corresponding value is marked with an extra prime.

The hydrolysis of ATP into ADP and phosphate has a standard biochemical Gibbs energy of minus 30.5 kilojoules per mole.

In cells the concentrations are very far from the standard ones. With about five millimoles per litre of ATP and of phosphate and half a millimole per litre of ADP, at thirty-seven degrees:

$$Q = \frac{5\times10^{-4} \times 5\times10^{-3}}{5\times10^{-3}} = 5\times10^{-4}$$

$$\Delta G = -30.5 + 8.314\times10^{-3} \times 310 \times \ln(5\times10^{-4}) = -30.5 - 19.6 = -50.1 \ \text{kJ/mol}$$

The cell keeps the ratio between ATP and ADP very far from equilibrium, and that distance is the reserve of energy it uses to work.

A system at equilibrium is unable to supply work, so life can also be recognised in this way: many reactions kept away from equilibrium, ion gradients, electrical potentials. When the cell dies, the disequilibria dissipate.

## Coupling {#accoppiamento}

Many useful reactions are endergonic.

The synthesis of glutamine from glutamic acid and ammonium has a standard biochemical Gibbs energy of plus 14.2 kilojoules per mole: at equilibrium, at twenty-five degrees, the ratio between products and reactants would be

$$K = e^{-14{,}200/(8.314 \times 298)} = 3.2\times10^{-3} ,$$

and glutamine would stay very rare.

The cell produces it by **coupling** the reaction to the hydrolysis of ATP. The enzyme glutamine synthetase first transfers a phosphate group from ATP to glutamic acid, forming an activated intermediate, then replaces it with the ammonium.

The net result is the sum of the two reactions:

$$\Delta G^{\circ\prime}_{\text{tot}} = +14.2 - 30.5 = -16.3 \ \text{kJ/mol} ,$$

with an equilibrium constant

$$K = e^{16{,}300/(8.314 \times 298)} = 7.2\times10^{2} ,$$

that is, about seven hundred: almost all the glutamic acid can become glutamine.

Coupling requires a chemical mechanism that really ties the two reactions together, usually a common intermediate such as the transferred phosphate group.

An enzyme that hydrolysed ATP and, separately, joined ammonium to glutamic acid would waste the energy as heat.

This is one of the problems of prebiotic chemistry: to form bonds that are unfavourable in water, such as those between amino acids in peptides and between nucleotides in nucleic acids, one needs activated molecules that carry the energy with them and give it up in the reaction itself.

::: figura libro-accoppiamento
{"w":660,"h":320,"items":[{"t":"line","p":[70,130,620,130],"c":"muted","w":1.2},{"t":"text","p":[70,124],"s":"0","c":"muted","size":11,"a":"end"},{"t":"rect","p":[140,81.7,70,48.3],"c":"force3","r":3},{"t":"text","p":[175,73.7],"s":"+14.2 kJ/mol","c":"force3","size":12},{"t":"text","p":[175,300],"s":"glutamate + NH₄⁺ → glutamine","c":"ax","size":11},{"t":"rect","p":[310,130,70,103.7],"c":"force2","r":3},{"t":"text","p":[345,251.7],"s":"−30.5 kJ/mol","c":"force2","size":12},{"t":"text","p":[345,300],"s":"ATP → ADP + Pᵢ","c":"ax","size":11},{"t":"rect","p":[480,130,70,55.4],"c":"force","r":3},{"t":"text","p":[515,203.4],"s":"−16.3 kJ/mol","c":"force","size":12},{"t":"text","p":[515,300],"s":"coupled reaction","c":"ax","size":11},{"t":"text","p":[345,24],"s":"ΔG°′ a pH 7","c":"ax","size":13}]}
---
Energy coupling. The synthesis of glutamine, on its own, requires energy; the hydrolysis of ATP releases more. An enzyme that links the two reactions through a common intermediate makes the sum exergonic.
:::

## The barrier {#barriera}

That a reaction is spontaneous says nothing about its rate.

Glucose and oxygen react releasing about 2,870 kilojoules per mole, and the sugar in a jar lasts for years without burning.

Between reactants and products there is a barrier, the **activation energy**: to react, the molecules must pass through an intermediate configuration of high energy, the **transition state**, in which the old bonds break and the new ones form.

The Arrhenius law links the rate constant to the barrier:

$$k = A \, e^{-E_a/(RT)} .$$

Two consequences count.

**The first.** The rate grows quickly with temperature. With a barrier of fifty kilojoules per mole, going from twenty-five to thirty-five degrees multiplies it by

$$e^{-\frac{50{,}000}{8.314}\left(\frac{1}{308} - \frac{1}{298}\right)} = 1.93 ,$$

that is, almost doubles it.

**The second.** A small reduction of the barrier produces an enormous acceleration:

$$\frac{k_{\text{cat}}}{k} = e^{\Delta E_a/(RT)} .$$

| Reduction of the barrier (kJ/mol) | Acceleration factor at 25 °C |
|---|---|
| 5.7 | 10 |
| 10 | 56 |
| 20 | 3.2×10³ |
| 50 | 5.8×10⁸ |
| 98 | 1.5×10¹⁷ |

The last row corresponds to the acceleration of orotidine monophosphate decarboxylase, the enzyme that decarboxylates a precursor of uracil: without a catalyst half of the molecules would react in about seventy-eight million years, with the enzyme each molecule transforms forty of them per second.

The second row of the table deserves a mnemonic note that Dubois repeats: every 5.7 kilojoules per mole less multiply the rate by ten, at room temperature.

::: figura libro-accelerazione
{"w":720,"h":300,"items":[{"t":"axes","o":[90,270],"x":[600,"reduction of Eₐ (kJ/mol)"],"y":[240,"acceleration factor"],"sx":4.6,"sy":13,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[0,"10⁰"],[3,"10³"],[6,"10⁶"],[9,"10⁹"],[12,"10¹²"],[15,"10¹⁵"],[18,"10¹⁸"]]},{"t":"plot","o":[90,270],"sx":4.6,"sy":13,"pts":[[0,0],[2,0.3503848],[4,0.7007697],[6,1.0511545],[8,1.4015394],[10,1.7519242],[12,2.102309],[14,2.4526939],[16,2.8030787],[18,3.1534636],[20,3.5038484],[22,3.8542332],[24,4.2046181],[26,4.5550029],[28,4.9053878],[30,5.2557726],[32,5.6061575],[34,5.9565423],[36,6.3069271],[38,6.657312],[40,7.0076968],[42,7.3580817],[44,7.7084665],[46,8.0588513],[48,8.4092362],[50,8.759621],[52,9.1100059],[54,9.4603907],[56,9.8107755],[58,10.1611604],[60,10.5115452],[62,10.8619301],[64,11.2123149],[66,11.5626997],[68,11.9130846],[70,12.2634694],[72,12.6138543],[74,12.9642391],[76,13.3146239],[78,13.6650088],[80,14.0153936],[82,14.3657785],[84,14.7161633],[86,15.0665481],[88,15.416933],[90,15.7673178],[92,16.1177027],[94,16.4680875],[96,16.8184724],[98,17.1688572],[100,17.519242],[102,17.8696269],[104,18.2200117]],"c":"force2","w":2.4},{"t":"circle","p":[136,247.2,5],"c":"force"},{"t":"text","p":[128,239.2],"s":"56","c":"force","size":11,"a":"end"},{"t":"circle","p":[320,156.1,5],"c":"force"},{"t":"text","p":[312,148.1],"s":"5.7 · 10⁸","c":"force","size":11,"a":"end"},{"t":"circle","p":[540.8,46.8,5],"c":"force"},{"t":"text","p":[532.8,38.8],"s":"1.4 · 10¹⁷","c":"force","size":11,"a":"end"}]}
---
Acceleration factor $\mathrm e^{\Delta E_a/(RT)}$ as a function of the reduction in activation energy, at $25\,^\circ\mathrm C$, with the vertical axis on a logarithmic scale. Every $5.7\un{kJ/mol}$ less multiplies the rate by ten.
:::

## How to read the sign on the wall {#cartello}

The module closes by reproducing the sign on the wall, because it sums up the whole chapter.

| Question | Quantity | What changes it | What does not change it |
|---|---|---|---|
| can it happen? | Gibbs energy | concentrations, temperature | catalysts |
| how far does it go? | equilibrium constant | temperature | catalysts |
| how fast? | activation energy | catalysts, temperature | equilibrium concentrations |

The right-hand column is the one that the classes forget: a catalyst changes the rate and leaves the point of arrival intact.

This is the content of the next module, and the reason why enzymes cannot perform thermodynamic miracles.

## The numbers of the colony’s plants {#impianti}

Dubois uses two reactions from the plants of {{colonia}} as examples, because the classes know their smells and noises.

**The electrolysis of water.** The reaction that splits water into hydrogen and oxygen has a standard Gibbs energy of plus 237 kilojoules per mole: it is endergonic, and the plant pushes it with electricity.

**The synthesis of ammonia.** The reaction between nitrogen and hydrogen has a standard Gibbs energy of minus 33 kilojoules per mole of nitrogen at twenty-five degrees: it is exergonic, and the plant runs it at four hundred degrees because at room temperature it would be too slow.

The second case is the best example of the distinction between the two columns of the sign.

| Temperature | ΔG° (kJ/mol) | K | Relative rate |
|---|---|---|---|
| 25 °C | −33 | 6.1×10⁵ | 1 |
| 200 °C | +2 | 0.66 | 7.8×10³ |
| 400 °C | +41 | 6.2×10⁻⁴ | 7.3×10⁵ |

The last column assumes a barrier of sixty kilojoules per mole, the typical value for the reaction on the catalytic iron of the plant.

The column of the constant gets worse with temperature, that of the rate improves, and the plant works at four hundred degrees because a small yield obtained quickly is worth more than a large yield that would take centuries.

The yield is recovered with pressure, two hundred bars in the colony’s plant, because the reaction reduces the number of moles of gas.

The case shows that the choice of the conditions of a process is always a compromise between the two columns, and that neither of the two is enough by itself to decide.

Organisms solve the same problem in a different way: instead of heating, they lower the barrier with an enzyme, and keep the temperature where the thermodynamics is favourable.

Nitrogenase, the enzyme that fixes nitrogen, works at room temperature and consumes sixteen molecules of ATP for every molecule of nitrogen fixed, that is, it pays in chemical energy what the plant pays in heat and pressure.

The quantitative comparison is instructive: sixteen ATP are worth about eight hundred kilojoules per mole of nitrogen, while the industrial plant consumes about nine hundred and fifty, hydrogen included. The enzyme, however, also receives eight electrons, which are worth another nine hundred kilojoules and more. Its bill therefore comes to almost twice that of the plant, and the enzyme works under conditions that no plant could sustain.

## Why coupling requires an intermediate {#intermedio}

The most difficult point of the module concerns the mechanism, and it is worth developing it with an accounting example.

Imagine an enzyme that catalyses two reactions in the same site, without tying them together: it hydrolyses ATP when it finds ATP, and joins ammonium and glutamic acid when it finds those two.

The overall energy balance of the solution stays the same as in true coupling, because the Gibbs energies add up anyway.

The result, however, changes completely, and the reason is that the two reactions reach separate equilibria.

| Situation | Equilibrium reached |
|---|---|
| separate reactions | each at its own equilibrium: ATP hydrolysed, glutamine very rare |
| reactions coupled by an intermediate | a single equilibrium, with the sum of the energies |

The difference is that between two separate current accounts and a single account: with two accounts, one in credit and the other in debt, no algebraic sum makes it possible to pay.

The mechanism that merges the accounts is the common intermediate. Phosphorylated glutamic acid exists only because ATP has given it the phosphate, and it gives up the phosphate only when the ammonium arrives.

Until that intermediate forms, the cell has spent nothing; once it has formed, the route to the product is the only one available, because the direct hydrolysis of the intermediate in the active site is prevented by the geometry.

This condition, that an enzyme should block the escape route that is easiest in energy, is the real work of coupled catalysis, and the notebook of barriers records it as the point that distinguishes an enzyme from an ordinary catalyst.

## What happens to the constant with temperature {#vantHoff}

The equilibrium constant depends on temperature, and the dependence follows from the definition of the Gibbs energy.

$$\ln K = -\frac{\Delta H^\circ}{RT} + \frac{\Delta S^\circ}{R}$$

The relation, known as the van ’t Hoff equation, says that the logarithm of the constant is linear in the inverse of the temperature, with a slope given by the enthalpy.

| Sign of ΔH° | Effect of an increase in temperature |
|---|---|
| negative, exothermic reaction | the constant decreases |
| positive, endothermic reaction | the constant increases |
| zero | the constant stays unchanged |

The first row is the one that explains the behaviour of the synthesis of ammonia and of almost all the reactions of industrial synthesis: heating accelerates and worsens the yield.

The calculation for ammonia, with an enthalpy of minus 92 kilojoules per mole:

$$\ln \frac{K_{673}}{K_{298}} = -\frac{-92{,}000}{8.314}\left(\frac{1}{673} - \frac{1}{298}\right) = -20.7 ,$$

so the constant falls by a factor of $e^{20.7} = 9.8\times10^{8}$ in going from twenty-five to four hundred degrees.

The value explains by itself why the plant works at two hundred bars: the pressure recovers part of what the temperature takes away.

For biological reactions the effect counts less, because the temperature range is narrow, and it counts a great deal for the reactions of the environment.

Methanogenesis, with an enthalpy of minus 165 kilojoules per mole, has a constant that falls by over eight orders of magnitude between zero and a hundred degrees, and this is one of the reasons why methanogens thrive in the cold.

## Questions {#esercizi}

::: esercizio The constant from the energy [base]
A reaction has a standard Gibbs energy of minus 20 kJ/mol at 25 degrees. What is the equilibrium constant?
>>> soluzione
$K = e^{20{,}000/(8.314 \times 298)} = 3.2\times10^{3}$.
:::

::: esercizio The coupling that is enough [medio]
An endergonic reaction has a standard Gibbs energy of plus 25 kJ/mol. Is the hydrolysis of one molecule of ATP enough to make it spontaneous under standard biochemical conditions?
>>> soluzione
The sum is $+25 - 30.5 = -5.5$ kJ/mol, so yes, with an equilibrium constant of about 9.2. The margin is small, however, and under real cellular conditions the hydrolysis of ATP supplies about 50 kJ/mol, so the reaction proceeds with ease.
:::

::: esercizio The barrier from the acceleration [avanzato]
A mineral catalyst accelerates a reaction 4,000 times at 100 degrees. By how much does it lower the barrier, and what can be said of the comparison with an enzyme?
>>> soluzione
$\Delta E_a = RT \ln 4000 = 8.314 \times 373 \times 8.29 = 25.7$ kilojoules per mole. The value is modest compared with the 98 kilojoules per mole of the decarboxylase, and the difference measures how much more a protein active site does than a mineral surface: it binds the substrate in a precise geometry, stabilises the charges of the transition state and excludes water.
:::
