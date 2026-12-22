---
unit: physics-19
titolo: Heat and heat capacity
sottotitolo: Specific heat, changes of phase and energy transfer
volume: Physics volume
fonte: Dispensa di fisica, sections 6.4-6.5, 6.11 and materials from sections 6.12
origine: dispensa
---
## Before you start {#apertura}

Two samples receive the same energy and show different increases in temperature. The difference depends on the mass and on the specific heat of the materials, and the sensor is working correctly. Heat is transferred energy, temperature is a state variable.

The chapter deals with heat capacity, specific heat and changes of phase, then with the link between oscillators, microstates and the thermal properties of solids, and finally with the mechanisms of energy transfer: conduction, convection and radiation. The exercises include calorimetry, cooling and heat flow through walls. The chapter assumes [ideal gases](unit:physics-18).

## Heat capacity, specific heat and changes of phase {#s-6-4}

When a body does not change phase and the specific heat can be considered constant, the energy transferred thermally is

::: legge Heating without a change of phase
$$Q=mc\Delta T,$$

where $m$ is the mass and $c$ the specific heat. The heat capacity of the body is $C=mc$; the value of $c$ also depends on the constraints of the heating, for example constant volume or pressure.
:::

::: nota Total, molar and specific capacity
The symbols $C_V$ and $C_P$ indicate the heat capacities of the whole system, at constant volume and at constant pressure respectively, and have units $\mathrm{J/K}$. For an amount of substance $n$ the molar heat capacities are defined

$$C_{V,m}=\frac{C_V}{n},\qquad C_{P,m}=\frac{C_P}{n},$$

in $\mathrm{J/(mol\,K)}$. The specific heat $c$ refers instead to the unit of mass and is measured in $\mathrm{J/(kg\,K)}$. The subscript $m$ always distinguishes the molar quantity from the total one.
:::

The sign of $Q$ depends on the convention. We adopt the convention $Q>0$ for the energy transferred to the system and $Q<0$ for the energy given up by the system. For an ideally isolated mixture,

$$\sum_i Q_i=0.$$

The relation must be applied to all the bodies, to the vessel and to any changes of phase included in the model.

During a change of phase at fixed pressure, the temperature can stay almost constant while the microscopic organisation changes. In the elementary model,

::: legge Latent heat
$$Q=mL,$$

where $L$ is the specific latent heat of the transformation.
:::

::: nota Heating curves
A temperature-energy curve shows sloping stretches in the single phases and almost horizontal ones during melting or boiling at fixed pressure. The real shape depends on purity, pressure, losses and heat capacity of the vessel. Along the horizontal stretch the transfer goes on: the energy changes the phase instead of the temperature.
:::

::: approfondimento Case study: water, climate and thermal inertia
Water has a high specific heat compared with many common materials. Seas and lakes can therefore absorb or give up large quantities of energy with moderate changes in temperature. This contributes to the smaller temperature range of coastal areas. The real climate involves atmospheric circulation, currents, evaporation and radiation; the value of $c$ alone is not enough to describe it.
:::

## Oscillators, microstates and the thermal properties of solids {#s-6-5}

::: nota For those who go on to university
This section uses tools of university courses, such as partial derivatives, operators and integrals over lines and surfaces. The course of the unit and its tests do without them: the section can be read later on, or skipped.
:::

The [chapter “Harmonic oscillations”](unit:physics-16) showed that a linear system of coupled masses can be described as a superposition of normal modes. In a crystal the atoms oscillate about equilibrium positions and the forces between neighbouring atoms couple their displacements. For small amplitudes, the local expansion of the potential energy is dominated by the quadratic terms: every mode therefore behaves, to a first approximation, like a harmonic oscillator.

::: nota From the lattice to the normal modes
![](fig/physics-19-01.svg "318x137")

A three-dimensional crystal with $N$ atoms has about $3N$ vibrational degrees of freedom. Three of them correspond, in a free sample, to global translations; for a macroscopic body this difference is negligible in the thermal count.
:::

### Macrostates, microstates and multiplicity {#macrostati-microstati-e-molteplicita}

A **macrostate** is specified by a few observable quantities, for example $E$, $V$ and $N$. A **microstate** specifies instead all the coordinates and momenta compatible with that macrostate or, in a quantum description, the occupation of the available levels. Many different microstates can produce the same macroscopic values.

For an isolated system in equilibrium, the microcanonical hypothesis assigns the same probability to the accessible microstates compatible with the constraints. If the number of these configurations is $\Omega$, the Boltzmann entropy is

::: legge Entropy and multiplicity
$$S=k_{\mathrm B}\ln\Omega.$$
:::

The relation has nothing to do with a system that “seeks disorder”. It says that equilibrium macrostates occupy an enormously larger portion of the space of microstates than macrostates far from equilibrium. For a macroscopic system, the relative fluctuations about the most probable behaviour are typically of the order of $N^{-1/2}$.

::: storia Maxwell, Boltzmann and Gibbs
In 1860 Maxwell derived a distribution of molecular velocities, showing that a gas in equilibrium does not have a single characteristic speed  [1](#fonti). Boltzmann developed the probabilistic description of collisions and of equilibrium and linked entropy and probability  [2, 3](#fonti). Gibbs organised these ideas by means of statistical ensembles and partition functions, supplying a general basis for statistical thermodynamics  [4](#fonti).
:::

### The Boltzmann factor and the canonical ensemble {#il-fattore-di-boltzmann-e-l-insieme-canonico}

Consider a small system in thermal contact with much larger surroundings that keep the temperature $T$. The system can exchange energy, while $V$ and $N$ stay fixed. The probability of the microstate $i$, of energy $E_i$, is

::: legge Canonical Boltzmann distribution
$$P_i=\frac{e^{-\beta E_i}}{Z},
\qquad
\beta=\frac{1}{k_{\mathrm B}T},
\qquad
Z(T,V,N)=\sum_i e^{-\beta E_i}.$$

$Z$ is the **canonical partition function**. It normalises the probabilities and contains the thermodynamic information of the microscopic model.
:::

The relative probability of two states depends only on the difference in energy:

$$\frac{P_j}{P_i}=e^{-\beta(E_j-E_i)}.$$

At low temperature a fixed energy difference weighs a lot; at high temperature the states become more uniformly populated. Degeneracy counts: if a level of energy $E_r$ has $g_r$ microstates, its overall probability is proportional to $g_r e^{-\beta E_r}$.

From the partition function averages and fluctuations are obtained:

::: legge Average energy and canonical fluctuations
$$U=\langle E\rangle=-\frac{\partial\ln Z}{\partial\beta},
\qquad
\operatorname{var}(E)=\langle E^2\rangle-\langle E\rangle^2=k_{\mathrm B}T^2C_V.$$
:::

The second relation shows that a positive heat capacity corresponds to positive energy fluctuations. In macroscopic systems $U\propto N$ and $\sigma_E\propto\sqrt N$, so $\sigma_E/U\propto N^{-1/2}$: on ordinary scales the energy appears practically deterministic.

::: errore Boltzmann does not always mean Maxwell-Boltzmann
The factor $e^{-E/(k_{\mathrm B}T)}$ describes the canonical weight of a microstate. The Maxwell-Boltzmann distribution of velocities is a specific consequence for free classical particles. At high densities or sufficiently low temperatures, indistinguishability and quantisation require Bose-Einstein or Fermi-Dirac statistics.
:::

### The classical harmonic solid and the Dulong-Petit law {#solido-armonico-classico-e-legge-di-dulong-petit}

In the classical model of equipartition, every quadratic term in the energy contributes $\tfrac12k_{\mathrm B}T$ on average. A harmonic mode has one kinetic and one potential term, so it stores $k_{\mathrm B}T$ on average. For a monatomic solid with $N$ atoms,

::: legge Classical harmonic solid at high temperature
$$U_{\mathrm{vib}}\simeq 3Nk_{\mathrm B}T=3nRT,
\qquad
C_V=\left(\frac{\partial U}{\partial T}\right)_V\simeq3Nk_{\mathrm B}=3nR.$$

For one mole, $C_{V,m}\simeq3R\simeq24.9\un{J/(mol\,K)}$. The result is a high-temperature limit, valid as long as the temperature is high enough.
:::

In 1819 Dulong and Petit observed that the molar heat capacity of many solid elements takes values close to $3R$ at ordinary temperature. The classical model of oscillators gives a natural explanation of this, and fails for materials with high characteristic frequencies and, in general, when the temperature becomes sufficiently low  [5](#fonti).

::: quotidiano A quick estimate
For two moles of a monatomic solid in the Dulong-Petit regime, the heat capacity at constant volume is about

$$C_V\simeq 3nR\simeq49.9\un{J/K}.$$

An increase in temperature of $50\un{K}$ therefore requires, in the model, $Q\simeq C_V\Delta T\simeq2.49\un{kJ}$. The estimate neglects expansion, changes in the heat capacity, changes of phase and exchanges with the surroundings.
:::

### The quantum oscillator and the Einstein model {#oscillatore-quantistico-e-modello-di-einstein}

For a quantum oscillator of frequency $\omega$, the levels are

$$E_n=\hbar\omega\left(n+\frac12\right),
\qquad n=0,1,2,\ldots$$

and the partition function is

::: legge Quantum harmonic oscillator
$$z_{\mathrm{osc}}=\frac{e^{-\beta\hbar\omega/2}}{1-e^{-\beta\hbar\omega}},$$

$$U_{\mathrm{osc}}=\frac{\hbar\omega}{2}+\frac{\hbar\omega}{e^{\beta\hbar\omega}-1},
\qquad
C_{V,\mathrm{osc}}=k_{\mathrm B}\frac{x^2e^x}{(e^x-1)^2},
\quad x=\frac{\hbar\omega}{k_{\mathrm B}T}.$$
:::

The term $\hbar\omega/2$ is the zero-point energy and does not contribute to $C_V$ if $\omega$ is independent of $T$. When $x\ll1$, $U_{\mathrm{osc}}\simeq k_{\mathrm B}T$ and equipartition is recovered. When $x\gg1$, the thermal excitation of the mode is strongly suppressed.

In 1907 Einstein proposed treating the $3N$ modes of a solid as oscillators with the same characteristic frequency. Introducing $\Theta_E=\hbar\omega_E/k_{\mathrm B}$,

::: legge Heat capacity of the Einstein solid
$$C_V=3Nk_{\mathrm B}\left(\frac{\Theta_E}{T}\right)^2
\frac{e^{\Theta_E/T}}{\left(e^{\Theta_E/T}-1\right)^2}.$$
:::

### The Debye model, phonons and the low-temperature limit {#modello-di-debye-fononi-e-limite-a-bassa-temperatura}

Debye described the vibrations as collective modes with a density of states proportional to $\omega^2$ up to a maximum frequency $\omega_D$. Defining $\Theta_D=\hbar\omega_D/k_{\mathrm B}$,

::: legge Debye heat capacity
$$C_V=9Nk_{\mathrm B}\left(\frac{T}{\Theta_D}\right)^3
\int_0^{\Theta_D/T}\frac{x^4e^x}{(e^x-1)^2}\,\dd x.$$

For $T\ll\Theta_D$,

$$C_V\simeq\frac{12\pi^4}{5}Nk_{\mathrm B}\left(\frac{T}{\Theta_D}\right)^3,$$

while for $T\gg\Theta_D$ the Dulong-Petit limit is recovered.
:::

The $T^3$ behaviour arises from the numerous low-frequency acoustic modes and from the three-dimensional density of states  [6](#fonti).

::: errore A phonon is not an atom that travels
In quantum language, a phonon is a quantum of excitation of a collective mode of the lattice. It does not identify a single material particle that crosses the crystal. The term is useful for describing heat capacity, propagation and scattering of vibrations, and belongs to a theoretical level that comes after classical mechanics.
:::

### Expansion and conduction require something more {#dilatazione-e-conduzione-richiedono-qualcosa-in-piu}

A perfectly harmonic potential is symmetrical about equilibrium. Increasing the amplitude of the oscillations then leaves the average position where it is: the pure harmonic model produces no thermal expansion. In real solids the potential is anharmonic; its asymmetry makes the average distance between atoms increase as the temperature grows. The same anharmonicity also allows interactions between modes and contributes to the resistance to energy transport.

The vibrations of the lattice can carry energy through the solid. Defects, edges, impurities and interactions between modes limit their mean free path and hence the thermal conductivity. In metals the conduction electrons contribute too. Fourier’s macroscopic law describes the resulting flux without following each microscopic mechanism.

::: nota What the model of oscillators explains
The harmonic model clarifies the origin of the vibrational modes and the classical limit of the heat capacity. Quantisation explains the decrease of $C_V$ at low temperatures; anharmonicity is needed for expansion and for the interaction between modes. None of these ingredients, on its own, determines all the properties of a real material: crystal structure, defects, electrons and phase transitions can be essential.
:::

## Energy transfer: conduction, convection and radiation {#s-6-11}

Thermodynamics establishes balances and limits; to know how fast a process takes place additional models of energy transfer are needed.

For a homogeneous plane wall, with constant properties, one-dimensional flow and steady state, if $T_1>T_2$ the power transferred from side 1 to side 2 is

::: legge Conduction through a wall
$$\dot Q_{1\to2}=\frac{kA}{L}(T_1-T_2),$$

where $k$ is the thermal conductivity, $A$ the area and $L$ the thickness.
:::

For several layers in series thermal resistances are introduced

$$R_{\mathrm{th}}=\frac{L}{kA},
\qquad
\dot Q=\frac{\Delta T}{\sum_iR_{\mathrm{th},i}}.$$

Convection involves the motion of the fluid and depends on geometry, velocity and properties of the fluid. The elementary relation

$$\dot Q_{s\to f}=hA(T_s-T_\infty)$$

uses an empirical coefficient $h$, valid only for the configuration and the regime of motion considered.

A body emits and absorbs electromagnetic radiation. For a grey surface that exchanges mostly with large, almost isothermal surroundings,

::: legge Net radiative exchange
$$P_{\mathrm{rad}}=\varepsilon\sigma A\left(T^4-T_{\mathrm{amb}}^4\right),$$

where $0\leq\varepsilon\leq1$ is the emissivity and $\sigma$ the Stefan-Boltzmann constant. Finite geometries and multiple surfaces require view factors.
:::

::: errore Insulation and air
A layer of still air can reduce conduction, while a large cavity can set off convective motions. Material, thickness, humidity, thermal bridges and airtightness influence the real behaviour. Tabulated conductivity alone does not determine the performance of a building.
:::

::: approfondimento Case study: energy balance of the human body
The body exchanges energy by conduction, convection, radiation, evaporation and metabolic work. An almost constant body temperature goes together with a continuous production of energy: in steady conditions the metabolic power is balanced by the transfers to the surroundings. Clothing, humidity, wind and activity change the single contributions.
:::

::: approfondimento Case study: atmosphere and adiabatic transformations
A mass of air that rises meets lower pressures, expands and tends to cool. The adiabatic model gives a first interpretation of the temperature gradient of the atmosphere. Condensation, humidity, mixing and radiation require further models; the atmosphere is more than a single closed ideal gas in equilibrium.
:::

## Case studies and experimental activities {#casi}

### Experimental activity: calorimetry by mixing {#attivita-sperimentale-calorimetria-di-miscela}

**Aim.**  to estimate the specific heat of a solid by means of thermal equilibrium.

**Materials or data.**  a metal sample, water, an insulating vessel, a balance, a thermometer and a source of hot water.

**Procedure.**

1. Measure the masses and initial temperatures of the water and the sample.
2. Bring the sample to a known temperature, dry it quickly and put it into the calorimeter.
3. Stir with care and record the temperature up to its maximum or to the equilibrium value.
4. Apply the balance including, if available, the heat capacity of the vessel.

**Check and discussion.**  estimate the effect of the losses and compare the result with tabulated values without using them as exact data.

**Safety.**  use moderate temperatures, tongs and protection against splashes; avoid closed vessels during heating.

### Experimental activity: cooling of a liquid {#attivita-sperimentale-raffreddamento-di-un-liquido}

**Aim.**  to study how the cooling rate depends on the difference in temperature from the surroundings.

**Materials or data.**  a cup, hot water at a moderate temperature, a thermometer or sensor, a stopwatch and an optional lid.

**Procedure.**

1. Record the temperature of the liquid and of the surroundings at regular intervals.
2. Repeat the measurement with and without the lid, keeping mass and vessel comparable.
3. Plot $T-T_{\mathrm{amb}}$ and its logarithm as a function of time.
4. Identify the interval in which an exponential decay is a good approximation.

**Check and discussion.**  discuss evaporation, convection, radiation and changes in the overall exchange coefficient.

**Safety.**  avoid liquids close to boiling and protect sensors and electronic devices from splashes.

### Experimental activity: conduction through different materials {#attivita-sperimentale-conduzione-attraverso-materiali-divers}

**Aim.**  to compare qualitatively the thermal resistance of samples with controlled geometry.

**Materials or data.**  flat samples, two temperature sensors, a low-power heat source and lateral insulation.

**Procedure.**

1. Insert a sample between a lukewarm source and a heat sink with the same geometry.
2. Wait for an almost steady state and measure the temperatures on the two sides.
3. Repeat with different materials or thicknesses, keeping area and power comparable.
4. Interpret the results by means of $R_{\mathrm{th}}=L/(kA)$ without deriving $k$ if the lateral losses are not known.

**Check and discussion.**  check the thermal contact, the stability of the source and the effect of the lateral insulation.

**Safety.**  use only lukewarm surfaces, low-voltage power supplies and non-flammable materials.

## Glossary {#glossario}

- **Normal mode**: Collective motion of a coupled linear system in which all the parts oscillate with the same frequency and with constant amplitude ratios.
- **Boltzmann factor**: Relative weight $e^{-E/(k_BT)}$ assigned to a state of energy $E$ in the canonical ensemble.
- **Partition function**: Sum $Z=\sum_i e^{-\beta E_i}$ that normalises the canonical probabilities and generates energy, entropy and thermodynamic potentials by means of derivatives.
- **Macrostate**: Description by means of a few observable variables, such as energy, volume, pressure and number of particles.
- **Microstate**: Complete microscopic configuration compatible with a macrostate, expressed by means of coordinates and momenta or of quantum occupations.
- **Multiplicity**: Number $\Omega$ of microstates compatible with a macrostate; in the equiprobable case $S=k_B\ln\Omega$.
- **Anharmonicity**: Deviation of the potential energy from the purely quadratic form. In solids it is essential, among other things, for thermal expansion and for the interaction between vibrational modes.
- **Phonon**: Quantum of excitation of a collective vibrational mode of the crystal lattice; it differs from the motion of a single atom.
- **Dulong-Petit law**: Classical limit according to which the molar heat capacity at constant volume of many monatomic solids tends to $3R$ at high temperature.
- **Debye temperature**: Characteristic scale that qualitatively separates the quantum regime at low temperature from the classical limit of lattice vibrations.
- **Heat capacity**: Infinitesimal ratio between heat transferred and change in temperature along a specified process. $C_V$ and $C_P$ indicate the capacities of the whole system, at constant volume or pressure, in $\mathrm{J/K}$; the molar capacities $C_{V,m}=C_V/n$ and $C_{P,m}=C_P/n$ are measured in $\mathrm{J/(mol\,K)}$.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Calorimetry and changes of phase {#calorimetria-e-cambiamenti-di-fase}

::: esercizio Heating a mass of water [base]
How much energy is needed to bring $1.50\un{kg}$ of water from $18\,{}^\circ\mathrm{C}$ to $75\,{}^\circ\mathrm{C}$? Use $c=4180\un{J/(kg\,K)}$.

![](fig/physics-19-02.svg "114x148")
>>> soluzione
**Change.**  $\Delta T=75-18=57\un{K}$.

**Energy.**  $Q=mc\Delta T=(1.50)(4180)(57)\approx3.57\times10^{5}\un{J}$.
:::

::: esercizio Mixing hot and cold water [base]
$0.300\un{kg}$ of water at $80\,{}^\circ\mathrm{C}$ and $0.500\un{kg}$ at $20\,{}^\circ\mathrm{C}$ are mixed. Neglect the vessel and find the final temperature.

![](fig/physics-19-03.svg "249x94")
>>> soluzione
**Balance.**  Since the material is the same, $m_h(80-T_f)=m_c(T_f-20)$.

**Calculation.**  $T_f=[0.300(80)+0.500(20)]/0.800=42.5\,{}^\circ\mathrm{C}$.
:::

::: esercizio Specific heat of a metal [base]
A block of mass $0.200\un{kg}$ at $150\,{}^\circ\mathrm{C}$ is immersed in $0.400\un{kg}$ of water at $20\,{}^\circ\mathrm{C}$. The final temperature is $25.5\,{}^\circ\mathrm{C}$. Neglecting the calorimeter, find the specific heat of the metal.

![](fig/physics-19-04.svg "221x114")
>>> soluzione
**Balance.**  $m_mc_m(150-25.5)=m_wc_w(25.5-20)$.

**Calculation.**  $c_m=0.400(4180)(5.5)/[0.200(124.5)]\approx369\un{J/(kg\,K)}$.
:::

::: esercizio Ice in water [avanzato]
$0.050\un{kg}$ of ice at $0\,{}^\circ\mathrm{C}$ is put into $0.300\un{kg}$ of water at $30\,{}^\circ\mathrm{C}$. Use $L_f=334\un{kJ/kg}$. Check whether all the ice melts and find the final temperature.

![](fig/physics-19-05.svg "148x114")
>>> soluzione
**Available energy.**  The water can give up to $0.300(4180)(30)=37.6\un{kJ}$ on cooling to $0\,{}^\circ\mathrm{C}$.

**Melting.**  $0.050(334)=16.7\un{kJ}$ are needed, so all the ice melts.

**Final temperature.**  $0.300(4180)(30-T_f)=0.050L_f+0.050(4180)T_f$, from which $T_f\approx14.3\,{}^\circ\mathrm{C}$.
:::

::: esercizio Steam that condenses [avanzato]
What mass of steam at $100\,{}^\circ\mathrm{C}$ must condense and cool to $40\,{}^\circ\mathrm{C}$ to bring $0.500\un{kg}$ of water from $20\,{}^\circ\mathrm{C}$ to $40\,{}^\circ\mathrm{C}$? Use $L_v=2.26\times10^{6}\un{J/kg}$.

![](fig/physics-19-06.svg "124x168")
>>> soluzione
**Energy required.**  $Q_w=0.500(4180)(20)=41.8\un{kJ}$.

**Energy per kilogram of steam.**  $q=L_v+c(100-40)=2.26\times10^6+4180(60)=2.511\times10^{6}\un{J/kg}$.

**Mass.**  $m=Q_w/q\approx0.0166\un{kg}=16.6\un{g}$.
:::

::: esercizio Heating time with known power [medio]
A heater of $900\un{W}$ brings $1.0\un{kg}$ of water from $20\,{}^\circ\mathrm{C}$ to $80\,{}^\circ\mathrm{C}$. If 75% of the power reaches the water, estimate the time.

![](fig/physics-19-07.svg "210x114")
>>> soluzione
**Energy.**  $Q=1.0(4180)(60)=2.508\times10^{5}\un{J}$.

**Useful power.**  $P_u=0.75(900)=675\un{W}$.

**Time.**  $t=Q/P_u\approx372\un{s}=6.2\un{min}$.
:::

::: esercizio Heat capacity of the calorimeter [medio]
In a calorimeter $0.200\un{kg}$ of water at $70\,{}^\circ\mathrm{C}$ and $0.300\un{kg}$ at $20\,{}^\circ\mathrm{C}$ are mixed. The calorimeter was initially at $20\,{}^\circ\mathrm{C}$ and the final temperature is $38.0\,{}^\circ\mathrm{C}$. Find the heat capacity of the calorimeter.

![](fig/physics-19-08.svg "148x114")
>>> soluzione
**Balance.**  $m_hc(70-38)=m_cc(38-20)+C_{cal}(38-20)$.

**Calculation.**  $C_{cal}=[0.200(4180)(32)-0.300(4180)(18)]/18\approx232\un{J/K}$.
:::

::: esercizio Complete heating curve [avanzato]
How much energy is needed to turn $0.100\un{kg}$ of ice at $-10\,{}^\circ\mathrm{C}$ into water at $20\,{}^\circ\mathrm{C}$? Use $c_{ghiaccio}=2100\un{J/(kg\,K)}$, $L_f=334\un{kJ/kg}$ and $c_{acqua}=4180\un{J/(kg\,K)}$.

![](fig/physics-19-09.svg "309x180")
>>> soluzione
**Heating the ice.**  $Q_1=0.100(2100)(10)=2.10\un{kJ}$.

**Melting it.**  $Q_2=0.100(334)=33.4\un{kJ}$.

**Heating the water.**  $Q_3=0.100(4180)(20)=8.36\un{kJ}$.

**Total.**  $Q=43.9\un{kJ}$.
:::

### Heat transfer and real systems {#trasferimento-termico-e-sistemi-reali}

::: esercizio Conduction through a wall [base]
A wall of area $12\un{m^2}$, thickness $0.20\un{m}$ and conductivity $0.80\un{W/(m\,K)}$ separates rooms with a difference in temperature of $18\un{K}$. Calculate the power conducted in the steady one-dimensional model.

![](fig/physics-19-10.svg "203x155")
>>> soluzione
**Conduction law.**  $\dot Q=kA\Delta T/L$.

**Calculation.**  $\dot Q=0.80(12)(18)/0.20=864\un{W}$.
:::

::: esercizio Two-layer wall [medio]
A wall has area $10\un{m^2}$. The first layer has $L_1=0.10\un{m}$, $k_1=0.50\un{W/(m\,K)}$; the second $L_2=0.08\un{m}$, $k_2=0.040\un{W/(m\,K)}$. For $\Delta T=20\un{K}$, find the power conducted.

![](fig/physics-19-11.svg "235x114")
>>> soluzione
**Resistances.**  $R_1=L_1/(k_1A)=0.10/(0.50\cdot10)=0.020\un{K/W}$; $R_2=0.08/(0.040\cdot10)=0.200\un{K/W}$.

**Power.**  $\dot Q=20/(0.220)\approx90.9\un{W}$.
:::

::: esercizio Convection from a surface [base]
A surface of area $1.5\un{m^2}$ is at $45\,{}^\circ\mathrm{C}$ in air at $20\,{}^\circ\mathrm{C}$. With $h=8\un{W/(m^2\,K)}$, estimate the convective power.

![](fig/physics-19-12.svg "213x140")
>>> soluzione
**Model.**  $\dot Q=hA(T_s-T_\infty)$.

**Calculation.**  $\dot Q=8(1.5)(25)=300\un{W}$.
:::

::: esercizio Net radiation [base]
A grey surface of area $0.50\un{m^2}$ is at $500\un{K}$ in radiative surroundings at $300\un{K}$. With $\varepsilon=0.90$, calculate the net radiative power.

![](fig/physics-19-13.svg "199x114")
>>> soluzione
**Law.**  $P=\varepsilon\sigma A(T^4-T_a^4)$.

**Calculation.**  $P=0.90(5.670\times10^{-8})(0.50)(500^4-300^4)\approx1.39\un{kW}$.
:::

::: esercizio Newton’s law of cooling [base]
The difference in temperature between a body and its surroundings follows $\Delta T(t)=\Delta T_0e^{-t/\tau}$ with $\tau=15\un{min}$. How long does it take for the difference to fall from 100% to 20%?

![](fig/physics-19-14.svg "271x178")
>>> soluzione
**Equation.**  $0.20=e^{-t/\tau}$.

**Calculation.**  $t=-\tau\ln0.20=(15)(1.609)\approx24.1\un{min}$.
:::

::: esercizio Heat balance of the human body [medio]
A person produces metabolic power $140\un{W}$ and does external mechanical work of $25\un{W}$ on average. In steady conditions, what power must be given up to the surroundings?

![](fig/physics-19-15.svg "275x121")
>>> soluzione
**Steady state.**  The average internal energy does not change.

**Balance.**  $P_{amb}=P_{met}-P_{lavoro}=140-25=115\un{W}$. This power is shared among convection, radiation, evaporation and conduction.
:::

::: esercizio Adiabatic cooling of a mass of air [medio]
A sample of ideal diatomic air expands adiabatically and reversibly until its volume doubles. If $T_i=300\un{K}$ and $\gamma=1.40$, find $T_f$.

![](fig/physics-19-16.svg "282x114")
>>> soluzione
**Relation.**  $TV^{\gamma-1}$ is constant.

**Calculation.**  $T_f=300(1/2)^{0.40}\approx227\un{K}$. The value describes an ideal, closed and reversible model, while the real atmosphere is more complex.
:::

### Summary problems: thermodynamics {#problemi-di-sintesi-termodinamica}

::: esercizio Mixing water [avanzato]
$0.30\un{kg}$ of water at $80\,{}^\circ\mathrm{C}$ is mixed with $0.50\un{kg}$ at $20\,{}^\circ\mathrm{C}$ in an insulated container. Calculate the final temperature.
>>> soluzione
**Heat balance.**  Since the specific heat is the same,

$$m_1(T_1-T_f)=m_2(T_f-T_2).$$

**Result.**  $T_f=42.5\,{}^\circ\mathrm{C}$.
:::

::: esercizio Ice turned into lukewarm water [avanzato]
How much energy is needed to bring $0.12\un{kg}$ of ice from $-10\,{}^\circ\mathrm{C}$ to water at $15\,{}^\circ\mathrm{C}$? Use $c_i=2100\,\mathrm{J/(kg\,K)}$, $L_f=334\,\mathrm{kJ/kg}$.
>>> soluzione
**Three contributions.**

$$Q=mc_i(10)+mL_f+mc_w(15)=5.01\times10^{4}\un{J}=50.1\un{kJ}.$$
:::

::: esercizio Heat flow in an insulating wall [medio]
A wall has conductivity $0.8\un{W/(m\,K)}$, area $0.6\un{m^2}$, thickness $0.12\un{m}$ and a difference in temperature of $25\un{K}$. Calculate the power conducted in steady state.
>>> soluzione
**Fourier.**

$$P=kA\frac{\Delta T}{L}=100\un{W}.$$
:::

::: esercizio Radiative equilibrium of a surface [avanzato]
A surface of area $0.8\un{m^2}$ and emissivity $\varepsilon=0.9$ absorbs a net $120\un{W}$ from a source and exchanges radiation with surroundings at $295\un{K}$. Neglecting convection, estimate the equilibrium temperature.
>>> soluzione
**Balance.**

$$P_{ass}=\varepsilon\sigma A(T^4-T_a^4).$$

**Temperature.**  $T=[P_{ass}/(\varepsilon\sigma A)+T_a^4]^{1/4}=320\un{K}$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 6.4-6.5, 6.11 and materials from sections 6.12), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. J. C. Maxwell, “Illustrations of the Dynamical Theory of Gases”, *The London, Edinburgh, and Dublin Philosophical Magazine and Journal of Science*, 4th series, vol. 19, 1860, pp. 19–32; vol. 20, 1860, pp. 21–37.
2. L. Boltzmann, “Weitere Studien über das Wärmegleichgewicht unter Gasmolekülen”, *Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften in Wien*, part II, vol. 66, 1872, pp. 275–370.
3. L. Boltzmann, “Über die Beziehung zwischen dem zweiten Hauptsatze der mechanischen Wärmetheorie und der Wahrscheinlichkeitsrechnung”, *Wiener Berichte*, vol. 76, 1877, pp. 373–435.
4. J. W. Gibbs, *Elementary Principles in Statistical Mechanics: Developed with Especial Reference to the Rational Foundation of Thermodynamics*, Charles Scribner's Sons, New York, 1902.
5. P.-L. Dulong and A.-T. Petit, “Recherches sur quelques points importants de la théorie de la chaleur”, *Annales de chimie et de physique*, vol. 10, 1819, pp. 395–413.
6. P. Debye, “Zur Theorie der spezifischen Wärmen”, *Annalen der Physik*, vol. 39, 1912, pp. 789–839.
