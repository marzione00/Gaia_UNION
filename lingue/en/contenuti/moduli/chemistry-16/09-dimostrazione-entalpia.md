---
id: m09
titolo: Where enthalpy comes from
sottotitolo: In an abandoned plant on {{pianeta}}, Kiran Mehta derives the three formulas that the modules use without proving them: the work of expansion as $-\Delta n RT$, the relation between enthalpy and internal energy, and Hess’s law as a consequence of the fact that enthalpy is a state function
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: first law of thermodynamics; expansion work; enthalpy and enthalpy change; Hess's law; system and surroundings; bomb calorimeter
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 2A, 2B and 2C; E. Fermi, Thermodynamics, Dover, 1956, chapters 1 and 2; Book of the galaxy, chapter “Thermochemistry and calorimetry”, sections “The first law of thermodynamics” and “Enthalpy”
c-rt: 8.314*T/1000
---
## The cylinder {#cilindro}

In the abandoned plant along the east tunnel, where the colony kept its first boiler, there remains a cylinder with a free piston, once used to make up for the expansion of the circuit. Kiran Mehta takes Tiago Ferreira’s older students there because that piston, he says, is the drawing found in every book of thermodynamics, and here it is made of metal.

“You’ve used the formulas of the chapter,” he begins. “Today we’ll derive them, because a formula derived once is remembered better than one learnt ten times.”

## First: the work of expansion {#lavoro}

The piston has an area $A$ and above it the planet’s air presses with a pressure $p_{\text{ext}}$, exerting a force $F = p_{\text{ext}} A$. If the gas inside the cylinder expands and the piston rises by a stretch $\mathrm{d}x$, the system does against that force a work $F\,\mathrm{d}x$, and by the sign convention the work done on the system is

$$\mathrm{d}w = -F\,\mathrm{d}x = -p_{\text{ext}} A\,\mathrm{d}x = -p_{\text{ext}}\,\mathrm{d}V .$$

If the external pressure stays constant during the whole expansion, the integration is immediate:

$$w = -p_{\text{ext}}\,\Delta V .$$

For a chemical reaction that takes place in the open air, the change in volume is due almost entirely to the gases, because a litre of gas contains hundreds of times less matter than a litre of solid or liquid. Treating the gases as ideal, $pV = nRT$, and at constant pressure and temperature one has $p\,\Delta V = \Delta n_{\text{gas}} RT$, from which

$$w = -\Delta n_{\text{gas}}\,R\,T .$$

Kiran remarks that nothing of the volume and of the area of the piston is left in the result, and that only the moles of gas that are born or vanish appear in it. At the temperature of {{pianeta}}, $RT$ is {{rt|2}} kilojoules per mole, and it is the work associated with every mole of gas that is born or vanishes.

::: figura libro-lavoro
{"w":640,"h":270,"items":[{"t":"line","p":[60,60,60,230],"c":"ax","w":2.4},{"t":"line","p":[60,230,200,230],"c":"ax","w":2.4},{"t":"line","p":[200,60,200,230],"c":"ax","w":2.4},{"t":"rect","p":[62,120,136,14],"c":"muted","r":1},{"t":"line","p":[130,120,130,70],"c":"ax","w":2},{"t":"rect","p":[62,90,136,14],"c":"muted","r":1,"dash":true},{"t":"arrow","p":[215,127,215,97],"c":"force2","w":2,"head":7},{"t":"text","p":[222,116],"s":"Δh","c":"force2","size":13,"a":"start"},{"t":"text","p":[130,185],"s":"gas","c":"ax","size":14},{"t":"arrow","p":[100,40,100,86],"c":"force4","w":2,"head":7},{"t":"text","p":[106,40],"s":"Pₑₛₜ","c":"force4","size":13,"a":"start"},{"t":"text","p":[130,255],"s":"the piston rises against Pₑₓₜ","c":"muted","size":11},{"t":"axes","o":[320,230],"x":[300,"V"],"y":[190,"P"],"sx":28,"sy":40},{"t":"poly","pts":[[376,230],[376,130],[544,130],[544,230]],"close":true,"fill":true,"c":"muted"},{"t":"line","p":[376,130,544,130],"c":"force4","w":2.6},{"t":"text","p":[460,185],"s":"|w| = Pₑₛₜ ΔV","c":"ax","size":13},{"t":"text","p":[376,248],"s":"V₁","c":"muted","size":12},{"t":"text","p":[544,248],"s":"V₂","c":"muted","size":12},{"t":"text","p":[312,134],"s":"Pₑₛₜ","c":"force4","size":12,"a":"end"}]}
---
The work of expansion against a constant external pressure. On the left the gas pushes the piston upwards; on the right, in the pressure–volume plane, the work given to the surroundings is the area of the rectangle of height $P_\mathrm{ext}$ and base $\Delta V$.
:::

## Second: enthalpy and internal energy {#entalpia}

Enthalpy is defined by $H = U + pV$. For a transformation at constant pressure,

$$\Delta H = \Delta U + p\,\Delta V .$$

Substituting the first law, $\Delta U = q + w$, and the work just derived, $w = -p\Delta V$, one obtains

$$\Delta H = (q - p\,\Delta V) + p\,\Delta V = q_p .$$

The change in enthalpy at constant pressure therefore coincides with the heat exchanged: this is the reason why chemists, who work in open containers, tabulate enthalpies instead of internal energies.

The same definition, applied to gases with $p\Delta V = \Delta n_{\text{gas}} RT$, gives the link between the two quantities:

$$\Delta H = \Delta U + \Delta n_{\text{gas}}\,R\,T ,$$

which serves to convert the measurement of a bomb calorimeter, made at constant volume, into the tabulated value. Kiran underlines a consequence that the students find counterintuitive: in a reaction in which the number of moles of gas does not change, the two quantities coincide, whatever the pressure.

## Third: Hess’s law {#hess}

There remains the law that the experiment in the greenhouses verified. Let $H$ be a state function, that is, a quantity whose value depends only on the state of the system. Consider three states, $A$, $B$ and $C$. By the definition of a difference,

$$(H_B - H_A) + (H_C - H_B) = H_C - H_A ,$$

because $H_B$ appears twice with opposite signs and cancels. The first term is the change in enthalpy of the passage from $A$ to $B$, the second that from $B$ to $C$, the third the direct one from $A$ to $C$: the sum of the stages equals the direct passage.

The proof takes one line and uses nothing chemical. It holds for any state function, and this is why the same property is found in the heights of a topographic map. All the strength of Hess’s law lies in the premise, that is, in the fact that enthalpy is a state function, and that premise follows from its definition in terms of $U$, $p$ and $V$, which are state functions.

Two corollaries follow at once. Reversing a reaction changes the sign of its enthalpy, because it swaps the ends of the difference. Multiplying the coefficients by a number multiplies the enthalpy by the same number, because the quantity is extensive, that is, proportional to the amount of matter transformed.

## Fourth: the calorimeter equation {#calorimetro}

Kiran adds a short proof, which is useful in every laboratory report. In a calorimeter the system that reacts and the contents of the calorimeter, that is, the solution and the walls, together form an isolated system: the heat given up by one is absorbed by the other, and the sum is zero.

$$q_{\text{reaction}} + q_{\text{solution}} + q_{\text{calorimeter}} = 0$$

With $q_{\text{solution}} = m c \Delta T$ and $q_{\text{calorimeter}} = C_{\text{cal}} \Delta T$ one obtains

$$q_{\text{reaction}} = -(m c + C_{\text{cal}})\,\Delta T ,$$

which is the formula used in the measurements. The minus sign says that if the temperature rises the heat of the reaction is negative, that is, the reaction is exothermic. The calorimeter constant appears because the walls are part of what warms up, and neglecting it is equivalent to saying that the cup stays cold while the liquid inside warms.

## What the proofs required {#richiesto}

Kiran closes by listing the hypotheses, as he always does. The work $-p\Delta V$ requires the external pressure to be constant, a condition satisfied in an open container. The passage to $-\Delta n RT$ requires the gases to be ideal and the volumes of solids and liquids to be negligible: the first hypothesis is good at the pressures of {{pianeta}}, the second always is, except in reactions between condensed phases alone, where however the term is tiny. The equality $\Delta H = q_p$ requires the only work to be that of expansion, and falls in an electrochemical cell, where the system also does electrical work. Hess’s law requires only that the initial and final states of the two roads really coincide, a condition that in the laboratory translates into stating physical states and concentrations.

## Questions {#esercizi}

::: esercizio The work of a decomposition [avanzato]
In the decomposition of a mole of limestone one mole of carbon dioxide forms, at constant pressure and at the average temperature of {{pianeta}}. How much work does the system do, and by how much does $\Delta H$ differ from $\Delta U$?
>>> soluzione
$\Delta n_{\text{gas}} = +1$, so $w = -{{rt|2}}$ kilojoules and $\Delta H = \Delta U + {{rt|2}}$ kilojoules per mole: out of 179 kilojoules, a little over one per cent.
:::

::: esercizio The bomb and the cup [avanzato]
A combustion measured in the bomb gives $\Delta U = -2650$ kilojoules per mole, with three moles of gas becoming two. What is $\Delta H$?
>>> soluzione
$\Delta n_{\text{gas}} = -1$, so $\Delta H = -2650 - {{rt|2}} \approx -2652$ kilojoules per mole.
:::

::: esercizio The constant neglected [avanzato]
A calorimeter with a constant of 30 joules per kelvin contains a hundred grams of solution. By what percentage is the enthalpy of reaction wrong if the constant is neglected?
>>> soluzione
The heat capacity of the solution is 418.6 joules per kelvin: neglecting 30 means underestimating the heat by $30/448.6 \approx 6.7$ per cent.
:::
