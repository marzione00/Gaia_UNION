---
id: m17
titolo: The words of heat
sottotitolo: Thirty terms of heat and of its transport, from heat capacity to the wet-bulb temperature, each with the meaning that it has in these modules and, where needed, with the misunderstanding met most often in homework and on work sites
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: heat and temperature; specific heat and heat capacity; molar heat capacities at constant volume and pressure; calorimetry and energy balance; latent heat and phase changes; heating curves; thermal inertia; microstates and multiplicity; Boltzmann factor; Dulong-Petit law; Einstein model; Debye model and phonons; thermal conduction; convection; heat radiation; Newton's cooling
fonti: Book of the galaxy, chapter “Heat and heat capacity”, from the paragraph “Heat capacity, specific heat and changes of phase” to the paragraph “Energy transfer: conduction, convection and radiation”, and glossary
c-tb: round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10
---
## How the entries are ordered {#ordine}

The entries follow the path of the planet’s modules: heat and its measurement, changes of phase, the microscopic world of solids and finally the three roads of transport. Wanjiru Kamau collected them for the cooling technicians of {{colonia}}, who every day have to tell a temperature from a flow of heat before touching a pipe.

## Heat and its measurement {#misura}

**Heat.** Energy transferred from one body to another because of a difference in temperature. *Common misunderstanding:* saying that a body “contains heat”; a body contains internal energy, heat is the energy that passes.

**Temperature.** The state variable that becomes equal between two bodies in thermal equilibrium. It measures the average energy of the disordered motion of the particles.

**Internal energy.** The total energy of the particles of a body, kinetic and potential, linked to their motion and to their interactions.

**Specific heat.** The heat needed to raise one kilogram of a substance by one kelvin, $c$, in J/(kg·K). Water has one of the highest values, about 4180.

**Heat capacity.** The heat needed to raise a whole body by one kelvin, $C = mc$, in J/K.

**Molar capacities.** Heat capacities referred to one mole, at constant volume $C_{V,m}$ or at constant pressure $C_{P,m}$. For an ideal gas they differ by $R$.

**Calorie.** Historical unit of heat, equal to 4.184 J. The calories of foods are kilocalories.

**Calorimeter.** An insulated vessel in which exchanges of heat are measured with a balance. It has to be calibrated, because it too absorbs part of the heat.

**Calorimetry balance.** In an isolated system the sum of the heats exchanged is zero. *Common misunderstanding:* mixing two sign conventions; with a single convention, the final temperature of a mixture falls between the initial temperatures.

## Changes of phase {#fasi}

**Latent heat.** The heat that a substance absorbs or gives up on changing state at constant temperature, $Q = mL$. For melting ice, 334 kJ/kg.

**Heating curve.** The graph of the temperature as a function of the heat supplied. The horizontal stretches mark the changes of phase.

**Boiling temperature.** The temperature at which the vapour pressure of a liquid equals the pressure outside. At {{pBar|1}} bar water boils at about {{tb|0}} °C.

**Critical point.** The temperature and the pressure above which liquid and vapour become indistinguishable and the latent heat vanishes. For water, 374 °C and 221 bar.

**Superheating.** The condition of a liquid hotter than its boiling temperature at the pressure at which it finds itself. It is the engine of geysers.

**Thermal inertia.** The resistance of a body or of an environment to changing temperature, linked to its heat capacity. The planet’s dense atmosphere has a great deal of it.

## The microscopic world {#microscopico}

**Microstate.** A precise configuration of all the particles of a system. A macrostate, described by a few measurable quantities, corresponds to many microstates.

**Multiplicity.** The number of microstates that produce a macrostate. Heat passes from hot to cold because the divisions of the energy with more microstates are enormously more probable.

**Boltzmann factor.** The factor $e^{-E/(k_BT)}$ that gives the relative probability of a state of energy $E$ in a system in equilibrium at temperature $T$.

**Dulong-Petit law.** The molar capacity of a solid is about $3R$ per mole of atoms. *Common misunderstanding:* applying it at every temperature; in the cold, and for solids of light atoms, it fails.

**Einstein model.** The model that treats every atom of a solid as a quantum oscillator with a single frequency, and explains the fall of the specific heat in the cold.

**Phonon.** The quantum of the collective vibrations of a crystal lattice, as the photon is the quantum of light.

**Debye model.** The model that treats the vibrations of a solid as quantised sound waves; it predicts a specific heat proportional to the cube of the temperature in extreme cold.

## Transport {#trasporto}

**Conduction.** The passage of heat through a material at rest, according to Fourier’s law, $\dot{Q} = kA\Delta T/L$.

**Thermal conductivity.** The constant $k$ of Fourier’s law, in W/(m·K): about 400 for copper, 0.05 for mycelium panels, 0.15 for helium.

**Thermal resistance.** The ratio $L/(kA)$ between the difference in temperature and the power that crosses a layer. Layers in series add their resistances.

**Convection.** The transport of heat by a moving fluid, spontaneous or forced. In the planet’s dense air it is very effective.

**Newton’s law of cooling.** The power exchanged by convection is proportional to the difference in temperature, $\dot{Q} = hA(T_s - T_\infty)$; a body approaches the temperature of its surroundings exponentially.

**Radiation.** The emission of electromagnetic radiation by every body, $P = \varepsilon\sigma AT^4$. It needs no medium.

**Emissivity.** The fraction of the radiation of a black body that a surface emits, between zero and one. *Common misunderstanding:* trusting a pyrometer pointed at a shiny metal, which reflects its surroundings.

**Wet-bulb temperature.** The temperature reached by a wet surface exposed to the air, when evaporation balances convection. It marks the limit of cooling by sweating.

## To check the entries {#verifica}

::: esercizio Heat or temperature [base]
A tub of lukewarm water and a cup of boiling water: which has the higher temperature? Which can give up more heat on cooling to 20 °C?
>>> soluzione
The cup has the higher temperature. The tub, with its much greater mass, can give up much more heat, because the heat given up depends on the mass as well as on the difference in temperature.
:::

::: esercizio Resistance in series [base]
Two layers with thermal resistances of 0.5 and 1.5 K/W are crossed in series. What power passes with a difference of 40 degrees?
>>> soluzione
The total resistance is 2 K/W, and the power is $40/2 = 20$ W.
:::
