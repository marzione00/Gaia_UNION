---
id: m17
titolo: The words of thermodynamics
sottotitolo: Thirty terms of thermodynamics, from the closed system to the Gibbs free energy, each with the meaning that it has in these modules and, where needed, with the misunderstanding met most often among those who are beginning to study engines and refrigerators
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: first law of thermodynamics; thermodynamic work; isobaric and isochoric processes; isothermal processes; adiabatic processes; thermodynamic cycles; heat engines and efficiency; Carnot cycle; refrigerators and heat pumps; second law; Clausius entropy; Boltzmann's statistical entropy; entropy of mixing; entropy production and quality of energy; Helmholtz free energy; enthalpy and Gibbs free energy
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, from the paragraph “First law and thermodynamic work” to the paragraph “Thermodynamic potentials and free energies”, and glossary
---
## How the entries are ordered {#ordine}

The entries follow the path of the planet’s modules: the first law and the transformations, the cycles and the machines, the second law and entropy, and finally the free energies. Tendai Moyo collected them for the new technicians of the power station and of the heat pumps of {{colonia}}, who have to know how to read an efficiency before touching an engine.

## The first law {#primo}

**Closed system.** A system that exchanges energy with its surroundings, but no matter. The gas in a cylinder with a piston is the typical example.

**State function.** A quantity whose value depends only on the state of the system, such as internal energy, entropy or temperature. *Common misunderstanding:* treating heat and work as state functions, when they depend on the path.

**Internal energy.** The total energy of the particles of a system. For an ideal gas it depends only on the temperature.

**First law.** The conservation of energy for thermodynamic systems, $\Delta U = Q - W$, with $W$ the work done by the system.

**Thermodynamic work.** The energy exchanged through the movement of the boundaries of the system, $W = \int p_\text{ext}\,dV$. In a quasi-static transformation it is the area under the curve on the pressure–volume plane.

**Quasi-static transformation.** A transformation so slow that the system goes through a succession of states of equilibrium.

**Isochoric process.** A transformation at constant volume: the work is zero and the heat all goes into internal energy.

**Isobaric process.** A transformation at constant pressure: the work is $p\,\Delta V$.

**Isothermal process.** A transformation at constant temperature; for an ideal gas the heat received is equal to the work done.

**Adiabatic process.** A transformation without exchanges of heat; for an ideal gas, if it is quasi-static, $pV^\gamma$ is constant. *Common misunderstanding:* thinking that without heat the temperature stays constant; in adiabatic transformations it changes, because the internal energy changes.

**Ratio of the specific heats.** The ratio $\gamma = C_P/C_V$: 5/3 for monatomic gases, 7/5 for diatomic ones.

## Machines {#macchine}

**Cycle.** A succession of transformations that brings the system back to its initial state. In a cycle $\Delta U = 0$, and the net work is equal to the net heat.

**Heat engine.** A cyclic machine that receives heat from a hot reservoir, does work and gives up heat to a cold reservoir.

**Efficiency.** The ratio between the work done and the heat received from the hot reservoir, $\eta = W/Q_h$.

**Carnot cycle.** The reversible cycle made of two isotherms and two adiabats; its efficiency, $1 - T_c/T_h$, is the greatest possible between two temperatures.

**Reversible machine.** An ideal machine that can also work backwards without leaving a trace in the surroundings. No real machine is completely reversible.

**Refrigerator.** A machine that uses work to take heat from a cold reservoir and give it up to a hot one. *Common misunderstanding:* believing that it produces cold; it moves heat, and gives up more of it outside than it takes away.

**Heat pump.** The same type of machine used to heat the hot reservoir instead of to cool the cold one.

**Coefficient of performance.** The ratio between the heat moved and the work spent. It can exceed one without violating the conservation of energy.

## Entropy {#entropia}

**Second law.** The law that establishes the direction of processes: heat passes spontaneously from hot to cold, and no cyclic machine turns into work all the heat of a single reservoir.

**Entropy.** The state function defined by $dS = \delta Q_\text{rev}/T$. In an isolated system it never decreases.

**Statistical entropy.** Boltzmann’s formula $S = k_B\ln\Omega$, where $\Omega$ is the number of microstates of a macrostate.

**Irreversible process.** A process that produces entropy, such as friction, the passage of heat between different temperatures or mixing. All real processes are irreversible.

**Production of entropy.** The entropy created by the irreversibilities of a process. Multiplied by the temperature of the surroundings, it gives the lost work.

**Entropy of mixing.** The increase in entropy when different gases mix, $-R\sum x_i\ln x_i$ per mole of mixture.

**Quality of energy.** The capacity of an energy to produce work. Heat at a high temperature has a lot of it, heat at room temperature almost none.

**Third law.** The entropy of a perfect crystal tends to zero at absolute zero, which is not reached with a finite number of steps.

## Free energies {#libere}

**Enthalpy.** The quantity $H = U + pV$; its variation is the heat exchanged at constant pressure.

**Helmholtz free energy.** The quantity $F = U - TS$; its decrease is the greatest work obtainable at constant temperature.

**Gibbs free energy.** The quantity $G = H - TS$. At constant temperature and pressure a process is spontaneous if it makes $G$ decrease, and the decrease is the greatest work other than expansion work. *Common misunderstanding:* judging the spontaneity of a reaction from the enthalpy alone; the term $T\Delta S$ counts too.

## To check the entries {#verifica}

::: esercizio State function or not [base]
Among internal energy, heat, work, entropy and enthalpy, which are state functions?
>>> soluzione
Internal energy, entropy and enthalpy. Heat and work depend on the path of the transformation.
:::

::: esercizio The cycle and internal energy [base]
A gas completes a cycle receiving 800 J of heat in all and giving up 500. How much net work does it do?
>>> soluzione
In a cycle $\Delta U = 0$, and the net work is the net heat: $800 - 500 = 300$ J.
:::
