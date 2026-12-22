---
unit: physics-20
titolo: Thermodynamics and efficiency
sottotitolo: First and second law, cycles and entropy
volume: Physics volume
fonte: Dispensa di fisica, sections 6.7-6.10 and materials from sections 6.12, 6.13, 6.14
origine: dispensa
---
## Before you start {#apertura}

An ideal engine works between a hot reservoir and a cold one, and the station wants to know the maximum efficiency before discussing losses and construction details. The limit is fixed by the temperatures of the two reservoirs alone, and no real engine working between the same temperatures exceeds it.

The chapter deals with the first law and thermodynamic work, cycles, engines, refrigerators and heat pumps, the second law and entropy in its statistical reading, thermodynamic potentials and free energies. The final sections collect the experimental activities, the summary and the list of formulas of thermodynamics. The chapter assumes [heat](unit:physics-19) and [ideal gases](unit:physics-18).

## First law and thermodynamic work {#s-6-7}

For a closed system, the first law is the balance of the total energy. With $W>0$ for the work done by the system on its surroundings,

::: legge First law for a closed system
$$\Delta E=Q-W,
\qquad
E=U+K+E_{\mathrm p}.$$

If the changes in macroscopic kinetic and potential energy are negligible, the relation reduces to

$$\Delta U=Q-W.$$
:::

The opposite convention, based on the work done *on* the system, is equally valid and changes the sign of the work term. The convention must be stated at the start and kept until the result.

For a gas in a cylinder, the boundary work associated with the displacement of the piston is

::: legge Pressure-volume work
$$W_{pV}=\int_{V_i}^{V_f}p_{\mathrm{ext}}\,\dd V.$$
:::

The pressure that determines the work is the external one, against which the boundary moves. Only in a quasi-static transformation, close to mechanical equilibrium, can we set $p_{\mathrm{ext}}\approx p$ and interpret the work as the area under the curve of the system in the $p$–$V$ diagram. Friction, electrical work or shaft work require additional terms.

::: errore Work depends on the path
Two transformations that connect the same states can have different works and heats. The change in internal energy is the same, because $U$ is a state function; $Q$ and $W$ depend instead on the path followed.
:::

### Elementary transformations {#trasformazioni-elementari}

The following relations concern a fixed quantity of ideal gas, with pressure-volume work only; the heat capacities are considered constant over the range examined.

::: legge Isochoric transformation
$$\Delta V=0,\qquad W_{pV}=0,\qquad Q=\Delta U.$$

The last equality requires that no other forms of work be present.
:::

::: legge Isobaric transformation
$$W_{pV}=p\Delta V=nR\Delta T,
\qquad Q=nC_{P,m}\Delta T.$$
:::

::: legge Reversible isothermal transformation
$$\Delta U=0,
\qquad W_{pV}=Q=nRT\ln\!\frac{V_f}{V_i}.$$
:::

::: legge Reversible adiabatic transformation
$$Q=0,
\qquad pV^\gamma=\text{constant},
\qquad TV^{\gamma-1}=\text{constant},$$

$$W_{pV}=\frac{p_iV_i-p_fV_f}{\gamma-1}=nC_{V,m}(T_i-T_f),
\qquad \gamma=\frac{C_{P,m}}{C_{V,m}}=\frac{C_P}{C_V}.$$
:::

An adiabatic transformation exchanges no energy as heat, and it can do work and change the temperature. “Adiabatic” does not automatically mean “isothermal”, nor is “fast” a definition: a fast transformation can be approximately adiabatic if the time for heat exchange is much longer.

::: approfondimento Case study: bicycle pump and rapid compression
When the air in a pump is compressed rapidly, the work done on the gas increases its internal energy and its temperature. A slow compression allows instead a greater exchange with the surroundings. The phenomenon shows that the same final state of the piston does not determine the temperature on its own: the path counts, and so does the speed compared with the times of heat transfer.
:::

### Four ideal processes read on the $p$–$V$ plane {#quattro-processi-ideali-letti-sul-piano-p-v}

The $p$–$V$ diagram is more than a figure: it displays quasi-static work as an oriented area

$$W=\int_{V_i}^{V_f}p(V)\,\dd V.$$

The change in internal energy depends on the initial and final states, while work and heat depend on the path. For an ideal gas, four transformations are useful references:

| Process | Constraint | Main consequence |
|–|–|–|
| isochoric | $V=$ constant | $W=0$ |
| isobaric | $p=$ constant | $W=p\Delta V$ |
| isothermal | $T=$ constant | $\Delta U=0$ for an ideal gas |
| reversible adiabatic | $Q=0$ | $pV^\gamma=$ constant |

::: approfondimento Proof: adiabatic relation of an ideal gas
**Assumptions.** Ideal gas, quasi-static transformation, no heat exchange and constant heat capacities.

**Steps.** From the first law with the convention $\Delta U=Q-W$,

$$nC_{V,m}\,\dd T=-p\,\dd V.$$

Using $p=nRT/V$,

$$C_{V,m}\frac{\dd T}{T}=-R\frac{\dd V}{V}.$$

Since $R=C_{P,m}-C_{V,m}$ and $\gamma=C_{P,m}/C_{V,m}$,

$$\frac{\dd T}{T}=-(\gamma-1)\frac{\dd V}{V}.$$

Integrating,

$$TV^{\gamma-1}=\text{constant},
\qquad
pV^\gamma=\text{constant}.$$

**Physical meaning.** During an adiabatic expansion the gas does work at the expense of its internal energy and therefore, in the ideal model, it cools.

**Limits of validity.** The relation does not hold for free expansions, strongly irreversible processes or non-ideal gases outside the regime in which $C_{P,m}$ and $C_{V,m}$ can be treated as constants.
:::

![Schematic curves from the same initial state: the adiabatic curve falls more rapidly than the isotherm during expansion.](fig/physics-20-01.svg "336x238")

## Cycles, engines, refrigerators and heat pumps {#s-6-8}

A cyclic device returns to its initial state after every cycle, so $\Delta U_{\mathrm{cycle}}=0$. From the first law,

$$W_{\mathrm{net}}=Q_{\mathrm{net}}.$$

In the $p$–$V$ diagram, the net work is the oriented area enclosed by the cycle: clockwise for positive net work done by the gas.

Let $Q_H>0$ and $Q_C>0$ be the quantities of energy exchanged with the hot reservoir and with the cold one respectively. An engine absorbs $Q_H$, does work $W$ and gives up $Q_C$:

::: legge Efficiency of an engine
$$W=Q_H-Q_C,
\qquad
\eta=\frac{W}{Q_H}=1-\frac{Q_C}{Q_H},
\qquad 0\leq\eta<1.$$
:::

A refrigerator uses work to take the quantity $Q_C$ away from the cold region:

::: legge Coefficients of performance
$$\mathrm{COP}_{\mathrm{fridge}}=\frac{Q_C}{W},
\qquad
\mathrm{COP}_{\mathrm{pump}}=\frac{Q_H}{W}=\mathrm{COP}_{\mathrm{fridge}}+1.$$
:::

The coefficient of performance can exceed 1 because it is not an efficiency: it compares the energy transferred with the work supplied.

::: legge Carnot limits
For reversible devices between absolute temperatures $T_H>T_C$,

$$\eta_{\mathrm C}=1-\frac{T_C}{T_H},$$

$$\mathrm{COP}_{\mathrm{fridge,C}}=\frac{T_C}{T_H-T_C},
\qquad
\mathrm{COP}_{\mathrm{pump,C}}=\frac{T_H}{T_H-T_C}.$$
:::

The temperatures must be expressed in kelvins. The Carnot limit depends only on the temperatures of the reservoirs and holds for any cyclic device that operates between them; reaching it would require a reversible cycle, travelled ideally without dissipation and with heat exchanges across infinitesimal temperature differences. A real engine stays below that limit because of friction, exchanges across finite temperature differences, combustion and non-ideal fluids, losses and constraints on the materials.

::: quotidiano Heat pump and electric heater
An electric heater converts almost all the electrical work into internal energy in the heated space, with a ratio close to 1 between the heat supplied and the electrical work. A heat pump also transfers energy from outside and can have $\mathrm{COP}>1$. The real value decreases when the difference between the internal and external temperatures grows, and it depends on the complete installation.
:::

## Second law and statistical entropy {#s-6-9}

The first law allows energy to pass spontaneously from a cold body to a hot one, provided that the energy balance is respected. Experience shows, however, a privileged direction of processes. The second law can be formulated in equivalent ways.

::: legge Operational statements of the second law
- No cyclic process has as its only effect the complete conversion into work of the energy absorbed from a single heat reservoir.
- Energy does not pass spontaneously from a colder body to a hotter one without other effects.
:::

Entropy is a state function. Its change can be calculated along any imaginary reversible path that connects the same states:

::: legge Change in entropy
$$\dd S=\frac{\delta Q_{\mathrm{rev}}}{T},
\qquad
\Delta S=\int_i^f\frac{\delta Q_{\mathrm{rev}}}{T}.$$
:::

For a real process of a closed system it is useful to separate the entropy transferred from that produced internally:

$$\Delta S=\int_i^f\frac{\delta Q}{T_b}+S_{\mathrm{gen}},
\qquad S_{\mathrm{gen}}\geq0,$$

where $T_b$ is the temperature of the boundary at the point where the exchange takes place. For an isolated system,

::: legge Principle of increase of entropy
$$\Delta S_{\mathrm{isolated}}=S_{\mathrm{gen}}\geq0.$$

The equality belongs to the reversible limit; an irreversible process produces entropy.
:::

For an ideal gas with molar heat capacity $C_{V,m}$ constant over the temperature range, the change in entropy between two states is

$$\Delta S=nC_{V,m}\ln\frac{T_f}{T_i}+nR\ln\frac{V_f}{V_i}.$$

For a reversible change of phase at temperature $T$, $\Delta S=mL/T$.

::: nota Reversible does not simply mean slow
A reversible transformation is an ideal limit formed of equilibrium states infinitely close to one another and free from dissipation. Moving a piston with friction slowly still produces entropy. A finite difference in temperature during heat transfer makes the process irreversible even if it lasts a long time.
:::

### Gibbs entropy and the microcanonical limit {#entropia-di-gibbs-e-limite-microcanonico}

For a discrete probability distribution $\{P_i\}$,

::: legge Statistical entropy
$$S=-k_{\mathrm B}\sum_i P_i\ln P_i.$$
:::

### Entropy production and the quality of energy {#produzione-di-entropia-e-qualita-dell-energia}

For a real process,

$$\Delta S\geq\int\frac{\delta Q}{T_{\mathrm{boundary}}},$$

with equality in the reversible limit. The difference

$$S_{\mathrm{gen}}=\Delta S-\int\frac{\delta Q}{T_{\mathrm{boundary}}}\geq0$$

measures the entropy produced internally by friction, viscosity, mixing, spontaneous reactions and transfers across finite temperature differences.

::: esempio Heat exchange between two bodies
A quantity of heat $Q$ passes from a hot reservoir at temperature $T_h$ to a cold one at temperature $T_c<T_h$.

**Entropy balance.**  The heat lost by the hot reservoir equals that absorbed by the cold one; the two changes in entropy have different denominators.

$$\Delta S_{\mathrm{tot}}=-\frac{Q}{T_h}+\frac{Q}{T_c}
=Q\left(\frac1{T_c}-\frac1{T_h}\right)>0.$$

**Sign and limit.**  The positive sign corresponds to a spontaneous, irreversible process. For $T_c\to T_h$ the production tends to zero, as in an infinitesimal reversible exchange.
:::

## Thermodynamic potentials and free energies {#s-6-10}

::: nota For those who go on to university
This section uses tools of university courses, such as partial derivatives, operators and integrals over lines and surfaces. The course of the unit and its tests do without them: the section can be read later on, or skipped.
:::

The internal energy $U(S,V,N)$ is the natural fundamental function for an isolated system, but in the laboratory it is often simpler to control temperature or pressure instead of entropy. Thermodynamic potentials replace some variables by means of Legendre transformations, keeping the same information about equilibrium in a form suited to the experimental constraints.

For a simple compressible system with one component,

::: legge Fundamental relation
$$\dd U=T\,\dd S-p\,\dd V+\mu\,\dd N.$$
:::

### Helmholtz free energy {#energia-libera-di-helmholtz}

We define

::: legge Helmholtz free energy
$$F=U-TS.$$

Its differential is

$$\dd F=-S\,\dd T-p\,\dd V+\mu\,\dd N.$$
:::

The natural variables are $T$, $V$ and $N$. Consequently,

::: legge Derivatives of the Helmholtz function
$$S=-\left(\frac{\partial F}{\partial T}\right)_{V,N},
\qquad
p=-\left(\frac{\partial F}{\partial V}\right)_{T,N},
\qquad
\mu=\left(\frac{\partial F}{\partial N}\right)_{T,V}.$$
:::

For a closed system kept at constant temperature and volume, the second law implies

::: legge Equilibrium criterion at constant $T,V,N$
$$\Delta F\leq0.$$

A spontaneous process reduces $F$; stable equilibrium corresponds to a local minimum compatible with the constraints. In the reversible limit, the maximum non-expansion work obtainable from the system is $-\Delta F$. At constant volume there is no $p\,\dd V$ work, so this quantity coincides with the maximum total work that can be exported through other channels, for example electrical ones.
:::

::: errore “Free” does not mean a separate energy inside the system
$F$ is a state function that combines energy and entropy to incorporate the thermal cost imposed by contact with a thermostat; no material portion of the internal energy corresponds to it. Its absolute value depends on the conventions of the model; differences and derivatives are what mostly determine processes and equilibrium.
:::

### Helmholtz from the partition function {#helmholtz-dalla-funzione-di-partizione}

In the canonical ensemble,

::: legge Free energy and partition function
$$F=-k_{\mathrm B}T\ln Z.$$
:::

Indeed, using $S=k_{\mathrm B}(\ln Z+\beta U)$,

$$U-TS=U-k_{\mathrm B}T\ln Z-U=-k_{\mathrm B}T\ln Z.$$

The partition function therefore acts as a generating function: macroscopic quantities are obtained from its derivatives.

::: approfondimento Calculation: fluctuations and curvature of $F$
The heat capacity at constant volume can be written as

$$C_V=-T\left(\frac{\partial^2F}{\partial T^2}\right)_{V,N}
=\frac{\operatorname{var}(E)}{k_{\mathrm B}T^2}\geq0$$

for an ordinary canonical system. The curvature of $F(T,V,N)$ therefore encodes the thermal response and the energy fluctuations.
:::

### Example: free energy of the classical ideal gas {#esempio-energia-libera-del-gas-ideale-classico}

Using $Z_N=(V/\lambda_T^3)^N/N!$ and Stirling’s approximation $\ln N!\simeq N\ln N-N$,

::: legge Helmholtz free energy of the monatomic ideal gas
$$F=-Nk_{\mathrm B}T\left[\ln\!\left(\frac{V}{N\lambda_T^3}\right)+1\right].$$
:::

### Example: free energy of an oscillator and of an Einstein solid {#esempio-energia-libera-di-un-oscillatore-e-di-un-solido-di-e}

For a quantum oscillator,

::: legge Helmholtz free energy of the harmonic oscillator
$$F_{\mathrm{osc}}=-k_{\mathrm B}T\ln z_{\mathrm{osc}}
=\frac12\hbar\omega+k_{\mathrm B}T\ln\!\left(1-e^{-\beta\hbar\omega}\right)
=k_{\mathrm B}T\ln\!\left[2\sinh\!\left(\frac{\beta\hbar\omega}{2}\right)\right].$$
:::

### Enthalpy, Gibbs and the choice of the potential {#entalpia-gibbs-e-scelta-del-potenziale}

We define

::: legge Enthalpy and Gibbs free energy
$$H=U+pV,
\qquad
G=H-TS=F+pV,$$

$$\dd H=T\,\dd S+V\,\dd p+\mu\,\dd N,
\qquad
\dd G=-S\,\dd T+V\,\dd p+\mu\,\dd N.$$
:::

At constant temperature, pressure and amount of matter, a spontaneous process satisfies $\Delta G\leq0$. For systems of variable composition, the chemical potential $\mu$ controls transfers of particles, reactions and phase equilibrium. Two phases in equilibrium at the same $T$ and $p$ have the same chemical potential for every component that can be exchanged.

::: nota Which potential should be used?
| Controlled constraints | Potential | Equilibrium criterion |
|–|–|–|
| $S,V,N$ | $U$ | minimum of $U$ |
| $S,p,N$ | $H=U+pV$ | minimum of $H$ |
| $T,V,N$ | $F=U-TS$ | minimum of $F$ |
| $T,p,N$ | $G=U+pV-TS$ | minimum of $G$ |

The physics is the same whatever the potential: what changes is the representation suited to the quantities kept fixed by the surroundings.
:::

::: storia From Gibbs and Helmholtz to free energies
In the 1870s Gibbs developed the geometrical and analytical method of potentials for equilibrium and phases. Helmholtz applied the notion of available energy to chemical processes at controlled temperature. Modern terminology distinguishes $F=U-TS$, natural at fixed volume, from $G=U+pV-TS$, natural at fixed pressure  [1, 2](#fonti).
:::

## Summary and self-check {#sintesi}

::: metodo How to set up a problem in thermodynamics
1. Define system, surroundings and time interval; establish whether matter, work or thermal energy crosses the boundary.
2. List the initial and final states with absolute temperatures, absolute pressures, volumes and amounts of substance.
3. State the sign convention for $Q$ and $W$.
4. Choose the model: calorimetry, ideal gas, a specific transformation, cycle, entropy or heat transfer.
5. Separate state functions from path quantities; do not assign to $Q$ or $W$ a value obtained only from the end states without knowing the process.
6. Check units, signs, limits and compatibility with the second law.
7. Compare the result with real performance, losses and the range of validity of the model.
:::

::: sintesi Self-check
1. What is the difference between temperature, internal energy and heat?
2. Why does the zeroth law make a thermometer possible?
3. What does a horizontal stretch in a heating curve represent?
4. Under which conditions is the ideal gas a good approximation?
5. Why do $Q$ and $W$ depend on the path while $\Delta U$ does not?
6. How does the temperature of an ideal gas change in a reversible adiabatic compression?
7. Why can no engine between two reservoirs exceed the Carnot efficiency?
8. Why can the coefficient of performance of a heat pump exceed 1?
9. What distinguishes a reversible process from a process that is only slow?
10. Why does the classical model of oscillators lead to $C_{V,m}\simeq3R$ for a monatomic solid?
11. Why is a perfectly harmonic potential not enough to explain thermal expansion?
12. What is the difference between the Boltzmann factor and the Maxwell-Boltzmann distribution?
13. How does the partition function determine energy and entropy?
14. Why is $F$ the appropriate potential at constant temperature and volume?
15. How is the limit of classical validity recognised by means of $n_N\lambda_T^3$?
16. Which mechanisms contribute to the heat loss of a building?
:::

::: sintesi Conceptual summary
Thermodynamics starts from the choice of the system and of its boundary. Temperature, pressure, volume, internal energy and entropy describe the state; heat and work describe instead transfers during a process. Statistical mechanics links macrostate and microstates: the Boltzmann factor assigns the canonical weights, the partition function generates energy, entropy and fluctuations, while the Maxwell-Boltzmann distribution describes the velocities of a dilute classical gas. In solids, the vibrational modes link oscillators to the heat capacity: equipartition leads to the Dulong-Petit limit, quantisation explains the fall at low temperature and anharmonicity makes expansion possible.

The first law imposes the energy balance; the second establishes the direction of processes; the potentials $F$ and $G$ supply equilibrium criteria suited to the constraints imposed by the surroundings. Ideal gases, harmonic solids and cycles are models that can be controlled; materials, the atmosphere, the human body and real machines also require interactions, characteristic times and transport mechanisms.
:::

::: approfondimento Matter, fields and transport
In materials, heat capacity, conduction, dielectric response and optical absorption depend both on the statistics of the carriers and on electromagnetic fields. Microscopic models of solids must therefore combine the structure of matter, statistical distributions and the dynamics of the fields.
:::

::: sintesi Short test: heat, work and entropy
1. A closed system absorbs $300\un{J}$ as heat and does $120\un{J}$ of work. Neglecting macroscopic kinetic and potential changes, calculate $\Delta U$ and state the sign convention.
2. One mole of ideal gas expands freely into a vacuum inside an insulated container, doubling its volume. What are $Q$, $W$, $\Delta U$ and $\Delta T$? Does the entropy of the gas increase?
3. A cyclic engine operates only between reservoirs at $600\un{K}$ and $300\un{K}$. Is an efficiency of 60% compatible with the second law?
4. Two moles of monatomic ideal gas have molar heat capacity $C_{V,m}=3R/2$. Calculate the total heat capacity and the energy needed to increase the temperature by $10\un{K}$ at constant volume, in the absence of other forms of work.
:::

::: approfondimento Essential answers: thermodynamics
1. With $Q>0$ entering and $W>0$ leaving, $\Delta U=Q-W=180\un{J}$. Go back to *First law and thermodynamic work*.
2. $Q=W=\Delta U=0$; for the ideal gas also $\Delta T=0$. The entropy increases: $\Delta S=nR\ln2\simeq5.76\un{J/K}$. Go back to *Second law and statistical entropy*.
3. No: $\eta\leq1-300/600=0.50$. Go back to *Cycles, engines, refrigerators and heat pumps*.
4. $C_V=nC_{V,m}=n(3R/2)\simeq24.9\un{J/K}$ and $Q=C_V\Delta T\simeq249\un{J}$. Go back to *Molecular pressure and equipartition* and to isochoric transformations.
:::

## Annotated list of formulas {#formulario}

::: legge Temperature and calorimetry
$$T\,[\mathrm{K}]=\vartheta\,[\mathrm{°C}]+273.15,
\qquad Q=mc\Delta T,
\qquad Q=mL.$$

For an ideally isolated calorimetric system, $\sum_iQ_i=0$.
:::

::: legge Harmonic solid: classical limit
For a monatomic solid in the high-temperature regime,

$$U_{\mathrm{vib}}\simeq3nRT,
\qquad
C_{V,m}\simeq3R.$$

At low temperature the Debye model predicts $C_V\propto T^3$. Thermal expansion requires anharmonicity of the interatomic potential.
:::

::: legge Canonical statistics
$$P_i=\frac{e^{-\beta E_i}}{Z},
\qquad
Z=\sum_i e^{-\beta E_i},
\qquad
\beta=\frac{1}{k_{\mathrm B}T},$$

$$U=-\frac{\partial\ln Z}{\partial\beta},
\qquad
S=k_{\mathrm B}(\ln Z+\beta U),
\qquad
F=-k_{\mathrm B}T\ln Z.$$
:::

::: legge Ideal gas and Maxwell-Boltzmann
$$pV=nRT=Nk_{\mathrm B}T,
\qquad
p=\frac13\frac NVm\langle v^2\rangle,$$

$$f(v)=4\pi\left(\frac{m}{2\pi k_{\mathrm B}T}\right)^{3/2}v^2e^{-mv^2/(2k_{\mathrm B}T)},$$

$$v_{\mathrm{mp}}=\sqrt{\frac{2RT}{M}},
\quad
\overline v=\sqrt{\frac{8RT}{\pi M}},
\quad
v_{\mathrm{rms}}=\sqrt{\frac{3RT}{M}}.$$

For a monatomic ideal gas,

$$U=\frac32nRT,
\qquad C_{V,m}=\frac32R,
\qquad C_{P,m}=\frac52R.$$
:::

::: legge Thermodynamic potentials
$$H=U+pV,
\qquad F=U-TS,
\qquad G=U+pV-TS,$$

$$\dd F=-S\,\dd T-p\,\dd V+\mu\,\dd N,
\qquad
\dd G=-S\,\dd T+V\,\dd p+\mu\,\dd N.$$

At constant $T,V,N$, $\Delta F\leq0$; at constant $T,p,N$, $\Delta G\leq0$.
:::

::: legge First law and work
With $W>0$ the work done by the system,

$$\Delta E=Q-W,
\qquad
\Delta U=Q-W
\quad(\Delta K=\Delta E_{\mathrm p}=0),$$

$$W_{pV}=\int p_{\mathrm{ext}}\,\dd V.$$

$$W_{\mathrm{isobaric}}=p\Delta V,
\qquad
W_{\mathrm{isothermal}}=nRT\ln\frac{V_f}{V_i}.$$
:::

::: legge Reversible adiabatic transformation of an ideal gas
$$pV^\gamma=\text{constant},
\qquad
TV^{\gamma-1}=\text{constant},$$

$$W=\frac{p_iV_i-p_fV_f}{\gamma-1}=nC_{V,m}(T_i-T_f).$$
:::

::: legge Heat engines
$$\eta=\frac{W}{Q_H}=1-\frac{Q_C}{Q_H},
\qquad
\eta_C=1-\frac{T_C}{T_H},$$

$$\mathrm{COP}_{\mathrm{fridge}}=\frac{Q_C}{W},
\qquad
\mathrm{COP}_{\mathrm{pump}}=\frac{Q_H}{W}.$$
:::

::: legge Entropy
$$\Delta S=\int_i^f\frac{\delta Q_{\mathrm{rev}}}{T},
\qquad
\Delta S_{\mathrm{isolated}}\geq0,$$

$$\Delta S_{\mathrm{ideal\ gas}}=nC_{V,m}\ln\frac{T_f}{T_i}+nR\ln\frac{V_f}{V_i},
\qquad
\Delta S_{\mathrm{phase}}=\frac{mL}{T}.$$
:::

::: legge Heat transfer
$$\dot Q_{\mathrm{cond}}=\frac{kA}{L}\Delta T,
\qquad
R_{\mathrm{th}}=\frac{L}{kA},$$

$$\dot Q_{\mathrm{conv}}=hA(T_s-T_\infty),
\qquad
P_{\mathrm{rad}}=\varepsilon\sigma A(T^4-T_{\mathrm{amb}}^4).$$
:::

## Glossary {#glossario}

- **Gibbs free energy**: Potential $G=U+pV-TS$, natural for systems at controlled temperature, pressure and amount of matter; it decreases in spontaneous processes under these constraints.
- **Helmholtz free energy**: Potential $F=U-TS$, natural for systems at controlled temperature, volume and amount of matter; in the canonical ensemble it is $F=-k_BT\ln Z$.
- **Enthalpy**: State function $H=U+pV$, useful when the external pressure is a controlled variable.
- **Chemical potential**: Variation of the thermodynamic potential with respect to the number of particles; it controls exchange of matter, phase equilibrium and reactions.
- **Heat**: Energy transferred across the boundary of a system because of a difference in temperature; it is not a state function.
- **Entropy**: State function that quantifies the limits on the conversion of energy and, in the statistical description, the number of microstates compatible with a macrostate.
- **First law of thermodynamics**: Energy balance $\Delta U=Q-W$ with the convention of the book; it links internal energy, heat and work.
- **Second law of thermodynamics**: Set of equivalent statements that introduces the direction of spontaneous processes and the limits of heat engines.
- **Adiabatic transformation**: Process in which the system exchanges no energy as heat with its surroundings.
- **Reversible transformation**: Ideal limit free from dissipation, which can be travelled in the opposite direction without net changes in the system and in its surroundings.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### First law and gas transformations {#primo-principio-e-trasformazioni-dei-gas}

::: esercizio Isochoric heating of a monatomic gas [medio]
One mole of monatomic ideal gas is heated at constant volume from $300\un{K}$ to $420\un{K}$. Calculate $W$, $\Delta U$ and $Q$.

![](fig/physics-20-02.svg "229x178")
>>> soluzione
**Work.**  $W=0$.

**Internal energy.**  $\Delta U=nC_{V,m}\Delta T=(1)(3R/2)(120)\approx1.50\un{kJ}$.

**First law.**  $Q=\Delta U+W=1.50\un{kJ}$.
:::

::: esercizio Isobaric expansion [base]
Two moles of ideal gas expand at constant pressure $150\un{kPa}$ from $0.020\un{m^3}$ to $0.035\un{m^3}$. The gas receives $7.0\un{kJ}$. Find the work and the change in internal energy.

![](fig/physics-20-03.svg "246x161")
>>> soluzione
**Work.**  $W=p\Delta V=(150\times10^3)(0.015)=2.25\un{kJ}$.

**Internal energy.**  $\Delta U=Q-W=7.0-2.25=4.75\un{kJ}$.
:::

::: esercizio Reversible isothermal expansion [medio]
One mole of ideal gas at $320\un{K}$ doubles its volume in a reversible isothermal way. Calculate the work, the heat and the change in internal energy.

![](fig/physics-20-04.svg "246x178")
>>> soluzione
**Internal energy.**  For an isothermal ideal gas, $\Delta U=0$.

**Work.**  $W=nRT\ln2=(1)(8.314)(320)\ln2\approx1.84\un{kJ}$.

**Heat.**  $Q=W=1.84\un{kJ}$.
:::

::: esercizio Adiabatic compression [base]
One mole of monatomic ideal gas is compressed reversibly from $300\un{K}$ and volume $V_i$ to $V_f=V_i/2$. Use $\gamma=5/3$ and find the final temperature.

![](fig/physics-20-05.svg "246x178")
>>> soluzione
**Relazione.**  $TV^{\gamma-1}$ è costante.

**Calculation.**  $T_f=T_i(V_i/V_f)^{\gamma-1}=300\,2^{2/3}\approx476\un{K}$.
:::

::: esercizio Different paths between the same states [medio]
A gas passes from $A:(V_0,p_0)$ to $C:(2V_0,2p_0)$. Path 1: first isochoric, then isobaric at $2p_0$. Path 2: first isobaric at $p_0$, then isochoric. Compare the works.

![](fig/physics-20-06.svg "239x178")
>>> soluzione
**Path 1.**  Only the isobaric stretch does work: $W_1=(2p_0)(2V_0-V_0)=2p_0V_0$.

**Path 2.**  $W_2=p_0(2V_0-V_0)=p_0V_0$.

**Conclusion.**  The end states are the same, and the work depends on the path.
:::

::: esercizio Net work in a rectangular cycle [base]
A rectangular cycle in the $p$–$V$ plane operates between pressures of $100\un{kPa}$ and $300\un{kPa}$, and volumes of $0.010\un{m^3}$ and $0.030\un{m^3}$. The cycle is travelled clockwise. Calculate the net work.

![](fig/physics-20-07.svg "246x178")
>>> soluzione
**Oriented area.**  $W_{net}=(p_H-p_L)(V_H-V_L)$.

**Calculation.**  $W_{net}=(200\times10^3)(0.020)=4.0\un{kJ}$. The sign is positive because the cycle is clockwise.
:::

::: esercizio Free expansion in an insulated vessel [medio]
An ideal gas expands into a vacuum from one half of a rigid insulated vessel until it occupies the whole volume. Find $Q$, $W$ and $\Delta U$; state what happens to the temperature in the ideal model.

![](fig/physics-20-08.svg "215x114")
>>> soluzione
**Heat.**  The vessel is insulated: $Q=0$.

**Work.**  The gas expands against zero external pressure: $W=0$.

**First law.**  $\Delta U=0$. For an ideal gas $U$ depends only on $T$, so $\Delta T=0$. The process is irreversible all the same.
:::

::: esercizio Linear process in the $p$–$V$ plane [base]
The pressure varies linearly from $300\un{kPa}$ to $100\un{kPa}$ while the volume goes from $0.010\un{m^3}$ to $0.040\un{m^3}$. Calculate the work of the gas.

![](fig/physics-20-09.svg "246x178")
>>> soluzione
**Area of the trapezium.**  $W=\bar p\Delta V=[(300+100)/2]\,\mathrm{kPa}\,(0.030\,\mathrm{m^3})$.

**Calculation.**  $W=6.0\un{kJ}$.
:::

### Heat engines and refrigeration {#macchine-termiche-e-refrigerazione}

::: esercizio Efficiency of an engine [base]
An engine absorbs $2.50\un{MJ}$ from the hot reservoir and gives up $1.70\un{MJ}$ to the cold reservoir per cycle. Calculate the work and the efficiency.

![](fig/physics-20-10.svg "159x162")
>>> soluzione
**Work.**  $W=Q_H-Q_C=2.50-1.70=0.80\un{MJ}$.

**Efficiency.**  $\eta=W/Q_H=0.80/2.50=0.320=32.0\%$.
:::

::: esercizio Carnot limit [base]
An engine operates between $600\un{K}$ and $300\un{K}$. Calculate the maximum theoretical efficiency and compare it with a real efficiency of 38%.

![](fig/physics-20-11.svg "215x141")
>>> soluzione
**Carnot.**  $\eta_C=1-T_C/T_H=1-300/600=0.50$.

**Comparison.**  38% is below the limit of 50% and does not violate the second law.
:::

::: esercizio Household refrigerator [base]
A refrigerator takes $900\un{kJ}$ away from its cold compartment, using $300\un{kJ}$ of electrical work. Calculate the COP and the energy given up to the kitchen.

![](fig/physics-20-12.svg "216x105")
>>> soluzione
**COP.**  $\mathrm{COP}=Q_C/W=900/300=3.0$.

**Balance.**  $Q_H=Q_C+W=1.20\un{MJ}$.
:::

::: esercizio Heat pump [base]
A heat pump has $\mathrm{COP}_{pompa}=4.2$ and draws electrical power $2.0\un{kW}$. What thermal power does it supply to the building and how much of it does it take from outside?

![](fig/physics-20-13.svg "282x114")
>>> soluzione
**Heat supplied.**  $\dot Q_H=\mathrm{COP}\,P_e=4.2(2.0)=8.4\un{kW}$.

**Taken from outside.**  $\dot Q_C=\dot Q_H-P_e=6.4\un{kW}$.
:::

::: esercizio An impossible engine [medio]
An inventor claims an engine that absorbs $100\un{kJ}$ from a reservoir at $500\un{K}$, produces $60\un{kJ}$ of work and gives up the rest at $300\un{K}$. Assess the claim.

![](fig/physics-20-14.svg "144x168")
>>> soluzione
**Claimed efficiency.**  $\eta=60/100=0.60$.

**Limit.**  $\eta_C=1-300/500=0.40$.

**Verdict.**  The claimed efficiency exceeds Carnot’s; the device is incompatible with the second law.
:::

::: esercizio Mechanical power of an engine [base]
An engine absorbs thermal energy at a power of $80\un{kW}$ and has an efficiency of 28%. Calculate the mechanical power and the power given up to the surroundings.

![](fig/physics-20-15.svg "215x95")
>>> soluzione
**Useful power.**  $P_W=\eta P_H=0.28(80)=22.4\un{kW}$.

**Waste.**  $P_C=P_H-P_W=57.6\un{kW}$.
:::

::: esercizio Carnot COP for a refrigerator [medio]
An ideal refrigerator operates between $270\un{K}$ and $300\un{K}$. Calculate the maximum COP. How does it change if the hot reservoir rises to $315\un{K}$?

![](fig/physics-20-16.svg "282x114")
>>> soluzione
**First situation.**  $\mathrm{COP}_C=270/(300-270)=9.0$.

**Second situation.**  $\mathrm{COP}_C=270/(315-270)=6.0$. A larger difference in temperature reduces the maximum performance.
:::

::: esercizio Yearly energy of a heat pump [base]
A building requires on average $6.0\un{kW}$ of heat for $1200\un{h}$ a year. With an average COP of 3.0, estimate the electrical energy used.

![](fig/physics-20-17.svg "265x114")
>>> soluzione
**Thermal energy.**  $E_H=(6.0\,\mathrm{kW})(1200\,\mathrm{h})=7200\un{kW\,h}$.

**Electricity.**  $E_e=E_H/\mathrm{COP}=2400\un{kW\,h}$.
:::

### Entropy, partition function and free energies {#entropia-funzione-di-partizione-ed-energie-libere}

::: esercizio Entropy in an isothermal expansion [base]
One mole of ideal gas doubles its volume in a reversible isothermal way. Calculate the change in entropy of the gas.

![](fig/physics-20-18.svg "246x178")
>>> soluzione
**Formula.**  $\Delta S=nR\ln(V_f/V_i)$.

**Calculation.**  $\Delta S=(1)(8.314)\ln2\approx5.76\un{J/K}$.
:::

::: esercizio Entropy of mixing of two gases [avanzato]
One mole of helium and one mole of neon, initially separate, are at the same temperature and pressure. When the wall is removed, together they occupy the total volume. Calculate the ideal entropy of mixing.

![](fig/physics-20-19.svg "215x157")
>>> soluzione
**Mole fractions.**  $x_{He}=x_{Ne}=1/2$.

**Formula.**  $\Delta S_{mix}=-R\sum_i n_i\ln x_i=2R\ln2$.

**Result.**  $\Delta S_{mix}\approx11.53\un{J/K}$. For two identical gases in the same conditions the physical result would be zero.
:::

::: esercizio Canonical system with two levels [medio]
A system has levels $E_0=0$ and $E_1=\epsilon$, both non-degenerate. At the temperature considered $\epsilon/(k_BT)=2$. Calculate $Z$, the probability of the excited state and $U/\epsilon$.

![](fig/physics-20-20.svg "167x105")
>>> soluzione
**Partition function.**  $Z=1+e^{-2}\approx1.1353$.

**Probability.**  $P_1=e^{-2}/Z=1/(e^2+1)\approx0.1192$.

**Energy.**  $U=P_1\epsilon$, so $U/\epsilon\approx0.1192$.
:::

::: esercizio Helmholtz free energy of two levels [medio]
For the system of the previous exercise calculate $F/(k_BT)$.

![](fig/physics-20-21.svg "243x148")
>>> soluzione
**Relation.**  $F=-k_BT\ln Z$.

**Calculation.**  $F/(k_BT)=-\ln(1+e^{-2})\approx-0.1269$. The value depends on the zero of energy chosen, while differences and derivatives have a direct physical meaning.
:::

::: esercizio Spontaneous direction and maximum work [medio]
At constant temperature and volume, two configurations of a device have free energies $F_A=1.20\un{kJ}$ and $F_B=0.70\un{kJ}$. Which configuration is favoured and what is the maximum non-expansion work obtainable in the reversible transformation $A\to B$?

![](fig/physics-20-22.svg "250x83")
>>> soluzione
**Criterion.**  At constant $T,V,N$ the configuration with the smaller $F$ is favoured: $B$.

**Maximum work.**  $W_{max}=-\Delta F=F_A-F_B=0.50\un{kJ}$. The limit is reached only in the reversible process.
:::

::: esercizio Pressure from the Helmholtz function [medio]
A monatomic ideal gas has

$$F=-Nk_BT\left[\ln\left(\frac{V}{N\lambda_T^3}\right)+1\right].$$

Calculate $-\left(\partial F/\partial V\right)_{T,N}$ and interpret the result.

![](fig/physics-20-23.svg "241x114")
>>> soluzione
**Derivative.**  At constant $T,N$, $\partial F/\partial V=-Nk_BT/V$.

**Result.**  $p=-\partial F/\partial V=Nk_BT/V$. The equation of state of the ideal gas is recovered: the pressure is the thermodynamic force conjugate to the volume.
:::

::: esercizio Helmholtz free energy of a quantum oscillator [medio]
For an oscillator with $\beta\hbar\omega=1$, find $F/(k_BT)$ and $U/(k_BT)$.

![](fig/physics-20-24.svg "274x104")
>>> soluzione
**Helmholtz.**  $F/(k_BT)=\tfrac12+\ln(1-e^{-1})\approx0.0413$.

**Energy.**  $U/(k_BT)=\tfrac12+1/(e-1)\approx1.082$. The small positive value of $F$ includes the zero of energy fixed by the zero-point energy.
:::

::: esercizio Macroscopic energy fluctuations [avanzato]
A canonical monatomic ideal gas contains $N=10^{23}$ particles. Estimate $\sigma_E/U$, knowing that $U=(3/2)Nk_BT$ and $C_V=(3/2)Nk_B$.

![](fig/physics-20-25.svg "255x164")
>>> soluzione
**Fluctuation.**  $\sigma_E^2=k_BT^2C_V=(3/2)N(k_BT)^2$.

**Ratio.**  $\sigma_E/U=\sqrt{2/(3N)}$.

**Calculation.**  $\sigma_E/U\approx2.58\times10^{-12}$. Microscopic fluctuations are real, and relatively invisible on a macroscopic scale.
:::

### Summary problems: thermodynamics {#problemi-di-sintesi-termodinamica}

::: esercizio Isobaric expansion of a monatomic gas [avanzato]
One mole of monatomic ideal gas expands at constant pressure $200000.0\un{Pa}$, increasing its volume by $0.012\un{m^3}$. Calculate the work, the change in temperature and the heat absorbed.
>>> soluzione
**Work.**  $W=p\Delta V=2400\un{J}$.

**State.**  $nR\Delta T=p\Delta V$, so $\Delta T=289\un{K}$.

**Heat.**  $Q=nC_{P,m}\Delta T=(5/2)nR\Delta T=6000\un{J}$.
:::

::: esercizio Isothermal expansion [avanzato]
$1.5\un{mol}$ of ideal gas at $350\un{K}$ expand reversibly until the volume triples. Calculate the work and the heat.
>>> soluzione
**Internal energy.**  For an isothermal ideal gas, $\Delta U=0$.

**Work.**

$$W=nRT\ln(V_f/V_i)=4796\un{J}.$$

**First law.**  With the convention $\Delta U=Q-W$, $Q=W$.
:::

::: esercizio Adiabatic expansion of a diatomic gas [avanzato]
An ideal diatomic gas expands reversibly from $0.01\un{m^3}$ to $0.025\un{m^3}$, starting from $400\un{K}$. Assume $\gamma=1.4$ and calculate $T_f$.
>>> soluzione
**Adiabatic.**  $TV^{\gamma-1}=\mathrm{constant}$.

$$T_f=T_i(V_i/V_f)^{\gamma-1}=277\un{K}.$$
:::

::: esercizio First law with signs [avanzato]
A gas absorbs $1200\un{J}$ of heat and does $450\un{J}$ of work on its surroundings. Calculate the change in internal energy.
>>> soluzione
**Convention.**  $\Delta U=Q-W$.

$$\Delta U=1200-450=750\un{J}.$$

The internal energy increases because the heat absorbed exceeds the work given up.
:::

::: esercizio Work of a rectangular cycle [avanzato]
A cycle travelled clockwise in the $p$–$V$ plane is a rectangle between 100 and $300\un{kPa}$ and between 0.015 and $0.040\un{m^3}$. Calculate the net work.
>>> soluzione
**Oriented area.**

$$W_{ciclo}=(p_H-p_L)(V_H-V_L)=5000\un{J}.$$

The sign is positive because the cycle is clockwise: the gas does net work.
:::

::: esercizio Carnot engine [avanzato]
A reversible engine operates between $600\un{K}$ and $300\un{K}$ and absorbs $8.0\un{kJ}$ per cycle. Calculate the efficiency and the work.
>>> soluzione
**Efficiency.**  $\eta_C=1-T_c/T_h=0.500$.

**Work.**  $W=\eta Q_h=4000\un{J}=4.00\un{kJ}$.
:::

::: esercizio Reversible refrigerator [avanzato]
An ideal refrigerator operates between $270\un{K}$ and $300\un{K}$ and absorbs $500\un{J}$ of work per cycle. Calculate the COP and the heat taken away from the cold reservoir.
>>> soluzione
**COP.**  $\mathrm{COP}_R=T_c/(T_h-T_c)=9.00$.

**Heat.**  $Q_c=\mathrm{COP}\,W=4500\un{J}$.
:::

::: esercizio Entropy in heated water [avanzato]
$1.2\un{kg}$ of water is heated reversibly from $290\un{K}$ to $330\un{K}$. Assuming $c=4186\un{J/(kg\,K)}$, calculate $\Delta S$.
>>> soluzione
**Integral.**

$$\Delta S=mc\ln\frac{T_f}{T_i}=649\un{J/K}.$$
:::

::: esercizio Entropy in a free expansion [avanzato]
Two moles of ideal gas expand freely in an insulated container until the volume is four times as large. Calculate $\Delta U$, $Q$, $W$ and $\Delta S$.
>>> soluzione
**First law.**  In an isolated free expansion $Q=0$ and $W=0$, so $\Delta U=0$ and, for an ideal gas, $\Delta T=0$.

**Entropy.**  Calculating it along an equivalent reversible path,

$$\Delta S=nR\ln(V_f/V_i)=23.1\un{J/K}>0.$$
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 6.7-6.10 and materials from sections 6.12, 6.13, 6.14), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. H. von Helmholtz, “Die Thermodynamik chemischer Vorgänge”, *Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften zu Berlin*, 1882; English translation in *Physical Memoirs Selected and Translated from Foreign Sources*, Taylor and Francis, London, 1882.
2. J. W. Gibbs, *Elementary Principles in Statistical Mechanics: Developed with Especial Reference to the Rational Foundation of Thermodynamics*, Charles Scribner's Sons, New York, 1902.
