---
unit: physics-18
titolo: Ideal gases
sottotitolo: State, temperature and kinetic theory
volume: Physics volume
fonte: Dispensa di fisica, sections 6.1-6.3, 6.6 and materials from sections 6.12
origine: dispensa
---
## Before you start {#apertura}

In a chamber of the station the volume is changed while the quantity of gas and the temperature are kept constant. The pressure increases when the volume decreases, with a law of inverse proportionality. To predict it an absolute temperature and consistent units are needed.

The chapter opens thermodynamics: the measurement of heat, system, surroundings and state, temperature and the zeroth law, and then the kinetic theory of gases, which links pressure and temperature to the motion of the molecules. [Heat and heat capacity](unit:physics-19) and the [laws of thermodynamics](unit:physics-20) follow in the next chapters.

## From the measurement of heat to thermodynamics {#s-6-1}

Everyday language tends to blur hot, temperature, heat and energy together. Thermodynamics was born when experiments and machines made it necessary to separate them. Thermometers, calorimeters and steam engines showed that a useful description can do without following every molecule: a few macroscopic quantities are enough, provided that the system and the transfers are defined precisely.

::: storia Joseph Black: temperature and specific heat
In the eighteenth century Joseph Black distinguished temperature from the quantity of energy transferred during heating and brought out specific heats and latent heats. Bodies at the same temperature can require very different energies to undergo the same thermal change; during melting, moreover, the energy can increase without a change in temperature. Modern calorimetry translates these observations into quantitative balances  [1](#fonti).
:::

::: storia Carnot and the limit of engines
In 1824 Sadi Carnot studied the work obtainable from an engine that operates between two temperatures. His reasoning came before the modern formulation of the conservation of energy, and yet it identified a decisive point: beyond the skill of the builder there is a limit to efficiency linked to the temperatures of the reservoirs. The later formulation of the reversible cycle turned this intuition into a general result  [2](#fonti).
:::

::: storia Joule, Clausius, Kelvin and Boltzmann
The experiments of James Prescott Joule linked mechanical work and the increase in temperature, contributing to the formulation of the first law. Rudolf Clausius and William Thomson, later Lord Kelvin, clarified the second law and the thermodynamic scale of temperature. Ludwig Boltzmann linked entropy to the number of microscopic configurations compatible with a macroscopic state. Classical thermodynamics remains independent of the molecular description, while statistical mechanics interprets its laws in probabilistic terms  [3, 4, 5, 6](#fonti).
:::

## System, surroundings and state {#s-6-2}

A **thermodynamic system** is the part of the world chosen for the analysis. Everything else makes up the surroundings. The boundary can be real, like the wall of a vessel, or ideal, like an imaginary surface around a mass of air.

::: nota Three types of system
- An **isolated** system exchanges neither matter nor energy with its surroundings in the model adopted.
- A **closed** system exchanges no matter and can exchange energy through work or thermal transfer.
- An **open** system exchanges matter and energy; turbines, compressors, organisms and rivers are typical examples.

The classification depends on the boundary chosen and on the time interval considered. A real thermos flask is only approximately isolated.
:::

The macroscopic state of a simple system can be described by pressure $p$, volume $V$, temperature $T$ and amount of substance $n$. Some of these variables depend on the others: an equation of state imposes a relation between them. This description requires that the quantities be defined with sufficient uniformity or that the system be close to equilibrium. During an explosion or in a strongly turbulent jet, a single pressure or temperature may fail to represent the whole system.

A quantity is a **state function** if its change depends only on the initial and final states. Internal energy, entropy, pressure, volume and temperature are state functions. Heat and work are ways in which energy crosses the boundary during a transformation; neither is a substance or a stored quantity.

::: errore Heat is not a substance contained in a body
Saying that a body “contains heat” confuses a mode of transfer with a property of the state. A system possesses internal energy; it receives or gives up energy by thermal transfer when there is a difference in temperature. After the transfer, the energy is part of the internal energy or of other forms included in the system.
:::

## Temperature and the zeroth law {#s-6-3}

Two systems placed in thermal contact can evolve until they no longer show a net transfer of energy due to the difference in temperature. They are then said to be in **thermal equilibrium**.

::: legge Zeroth law of thermodynamics
If system $A$ is in thermal equilibrium with $C$ and system $B$ is in thermal equilibrium with $C$, then $A$ and $B$ are in thermal equilibrium with each other.
:::

The zeroth law makes thermometry possible: the system $C$ can be a thermometer. A measurable property, such as volume, electrical resistance or voltage, is calibrated with respect to reference states.

Differences in temperature have the same numerical size in kelvins and in degrees Celsius:

$$T\,[\mathrm{K}]=\vartheta\,[\mathrm{°C}]+273.15.$$

The zero of the Kelvin scale is the lower limit of thermodynamic temperature, and its position has nothing arbitrary about it. The kelvin is defined in the International System by fixing the value of the Boltzmann constant.

::: errore Kelvin without the degree symbol
We write $300\un{K}$, without the word “degrees”. A Celsius temperature can be negative; the thermodynamic temperature in kelvins takes no negative values in the ordinary equilibrium systems dealt with here.
:::

::: quotidiano Why metal and wood seem to have different temperatures
After a long time in the same room, a metal handle and a wooden table can have the same temperature. The metal seems colder because it conducts energy away from the hand more quickly. The sensation depends on the heat flux and on the properties of the materials, as well as on the initial temperature.
:::

### Thermal expansion and the response of instruments {#dilatazione-termica-e-risposta-degli-strumenti}

Over a limited temperature range, many materials can be described by a linear law:

::: legge Linear and volume expansion
$$\Delta L=\alpha L_0\Delta T,
\qquad
\Delta V=\beta V_0\Delta T.$$

For an isotropic solid, in the linear model $\beta\simeq3\alpha$ holds approximately.
:::

The coefficients $\alpha$ and $\beta$ depend on the material and on the temperature. The formulas leave out large thermal changes, changes of phase and mechanical constraints: if the expansion is prevented, stresses can appear instead of a free change in length.

A real thermometer has a heat capacity and a response time. When it is placed in contact with a small sample, it absorbs or gives up energy and can change the temperature that it is meant to measure. A good measurement therefore requires sufficient equilibrium, controlled contact and an instrumental disturbance that is small compared with the system observed.

## The gas laws {#leggi-gas}

Before the theory of molecules, the properties of gases were found by measurement. For a fixed quantity of gas three laws hold, each with one quantity kept constant.

::: legge Boyle’s and Gay-Lussac’s laws
At constant temperature (Boyle, 1662): $pV=\text{constant}$.

At constant pressure (Gay-Lussac’s first law): $V=V_0\left(1+\dfrac{t}{273.15\un{°C}}\right)$.

At constant volume (Gay-Lussac’s second law): $p=p_0\left(1+\dfrac{t}{273.15\un{°C}}\right)$.

Here $t$ is the temperature in degrees Celsius and $V_0$, $p_0$ are the volume and pressure at $0\un{°C}$.
:::

In the $p$-$V$ plane Boyle’s law is a hyperbola: when the volume is halved the pressure doubles. In the $V$-$t$ plane Gay-Lussac’s laws are straight lines. Extended towards low temperatures, the lines of all gases meet the temperature axis at the same point, $t=-273.15\un{°C}$, where volume and pressure would vanish. This is absolute zero, the origin of the Kelvin scale: with $T=t+273.15$ the two laws simply become $V/T=\text{constant}$ and $p/T=\text{constant}$. A real gas liquefies before getting there, and the extension remains an extrapolation.

Putting the three laws together, for a fixed quantity of gas $pV/T$ is constant: this is the equation of state that kinetic theory explains in the next section.

::: esempio A closed syringe
A closed syringe contains $40\un{cm^3}$ of air at $1.0\un{bar}$. On pushing the plunger slowly, at constant temperature, to $25\un{cm^3}$, the pressure becomes $p=1.0\times40/25=1.6\un{bar}$.
:::

## Kinetic theory of gases {#s-6-6}

An ideal gas is a model in which the molecules occupy a negligible volume compared with the vessel and interact only during elastic collisions. The equation of state is

::: legge Ideal gas equation
$$pV=nRT=Nk_{\mathrm B}T,$$

where $n$ is the amount of substance, $N$ the number of molecules, $R$ the universal gas constant and $k_{\mathrm B}$ the Boltzmann constant.
:::

### Molecular pressure and equipartition {#pressione-molecolare-ed-equipartizione}

Consider a cubic vessel and a molecule of mass $m$ with component $v_x$. An elastic collision with the wall changes the normal momentum by $2mv_x$. Adding up the collisions and averaging over an isotropic distribution we obtain

::: legge Fundamental equation of kinetic theory
$$p=\frac13\frac{N}{V}m\langle v^2\rangle,
\qquad
pV=\frac23K_{\mathrm{trans}}.$$
:::

### Maxwell-Boltzmann distribution {#distribuzione-di-maxwell-boltzmann}

In classical equilibrium, each Cartesian component has a Gaussian distribution:

$$f(v_x)=\sqrt{\frac{m}{2\pi k_{\mathrm B}T}}\,
\exp\!\left(-\frac{mv_x^2}{2k_{\mathrm B}T}\right).$$

The magnitude $v=|\vect v|$ is always positive and the number of available directions grows as the surface of a sphere in velocity space. The result is

::: legge Maxwell-Boltzmann distribution of speeds
$$f(v)=4\pi\left(\frac{m}{2\pi k_{\mathrm B}T}\right)^{3/2}
v^2e^{-mv^2/(2k_{\mathrm B}T)},
\qquad v\geq0,$$

$$\int_0^\infty f(v)\,\dd v=1.$$
:::

::: nota Three characteristic speeds
![](fig/physics-18-01.svg "391x165")

$$v_{\mathrm{mp}}=\sqrt{\frac{2k_{\mathrm B}T}{m}},
\qquad
\overline v=\sqrt{\frac{8k_{\mathrm B}T}{\pi m}},
\qquad
v_{\mathrm{rms}}=\sqrt{\frac{3k_{\mathrm B}T}{m}}.$$

The most probable speed, the average speed and the root mean square speed are different. As $T$ increases, the distribution widens and its maximum moves towards higher speeds.
:::

::: errore The tail does not represent “hotter” molecules
In equilibrium all the molecules belong to the same thermal system and have different instantaneous speeds. Collisions continually redistribute the energy. Temperature and distribution are collective properties; no thermodynamic temperature is assigned to a single isolated molecule.
:::

### Mean free path, diffusion and validity of the model {#cammino-libero-medio-diffusione-e-validita-del-modello}

For rigid spheres of effective diameter $d$ and number density $n_N=N/V$, an estimate of the mean free path is

::: legge Mean free path
$$\lambda=\frac{1}{\sqrt2\,\pi d^2n_N}
=\frac{k_{\mathrm B}T}{\sqrt2\,\pi d^2p}.$$
:::

### Barometric distribution and external potential {#distribuzione-barometrica-e-potenziale-esterno}

In a dilute ideal gas, isothermal and in equilibrium in a uniform gravitational field, the energy of a molecule at height $z$ contains the term $mgz$. The Boltzmann factor gives

::: legge Isothermal barometric distribution
$$n_N(z)=n_N(0)e^{-mgz/(k_{\mathrm B}T)}
=n_N(0)e^{-z/H},
\qquad
H=\frac{k_{\mathrm B}T}{mg}=\frac{RT}{Mg}.$$
:::

### Partition function of the classical ideal gas {#funzione-di-partizione-del-gas-ideale-classico}

The translational partition function of a free particle in a volume $V$ is

$$z_1=\frac{V}{\lambda_T^3},
\qquad
\lambda_T=\frac{h}{\sqrt{2\pi mk_{\mathrm B}T}},$$

where $\lambda_T$ is the thermal de Broglie wavelength. For $N$ identical particles in the classical limit,

::: legge Partition function of the ideal gas
$$Z_N=\frac{1}{N!}\left(\frac{V}{\lambda_T^3}\right)^N.$$
:::

The factor $1/N!$ prevents permutations of identical particles from being counted as different and resolves the Gibbs paradox in the correct classical description. The Maxwell-Boltzmann regime requires $n_N\lambda_T^3\ll1$; when this parameter is not small, quantum statistics are needed.

## Case studies and experimental activities {#casi}

### Experimental activity: gas law at almost constant volume {#attivita-sperimentale-legge-dei-gas-a-volume-quasi-costante}

**Aim.**  to check the proportionality between absolute pressure and absolute temperature for a fixed quantity of gas.

**Materials or data.**  a rigid vessel designed for low overpressures, a pressure sensor, a temperature sensor and water baths.

**Procedure.**

1. Bring the vessel to several temperatures within a safe range.
2. Wait for thermal equilibrium at every point and record the absolute pressure and the temperature.
3. Plot $p$ as a function of $T$ in kelvins.
4. Estimate slope, intercept and uncertainties; check for any drift of the sensor.

**Check and discussion.**  distinguish absolute and relative pressure; discuss leaks, the volume of the tubes and lack of equilibrium.

**Safety.**  use only certified devices, do not heat improvised or sealed vessels and do not exceed the limits of the sensors.

## Glossary {#glossario}

- **Mean free path**: Average distance travelled by a particle between two successive collisions in a dilute kinetic model.
- **Maxwell-Boltzmann distribution**: Classical distribution of the speeds in an ideal gas at equilibrium; it depends on mass and temperature and differs from a single speed of the gas.
- **Equipartition**: Classical result according to which every independent quadratic term in the energy contributes $\tfrac12k_BT$ on average; it fails when quantisation freezes some degrees of freedom.
- **Thermal wavelength**: Scale $\lambda_T=h/\sqrt{2\pi mk_BT}$ that compares the thermal wave extension with the average distance between particles; the classical limit requires $n\lambda_T^3\ll1$.
- **Thermal equilibrium**: Condition in which no net thermal transfer takes place between systems placed in contact.
- **Ideal gas**: Model of a gas described by $pV=nRT$, with point particles and negligible interactions apart from elastic collisions.
- **Temperature**: State variable that determines thermal equilibrium and the spontaneous direction of thermal transfer.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Temperature, equilibrium and expansion {#temperatura-equilibrio-e-dilatazione}

::: esercizio From the Celsius scale to the Kelvin scale [medio]
A cold store is at $-18\,{}^\circ\mathrm{C}$. Express the temperature in kelvins and find the change needed to reach $4\,{}^\circ\mathrm{C}$.

![](fig/physics-18-02.svg "241x137")
>>> soluzione
**Conversion.**  $T_i=-18+273.15=255.15\un{K}$ and $T_f=4+273.15=277.15\un{K}$.

**Change.**  $\Delta T=22\un{K}$, numerically equal to $22\,{}^\circ\mathrm{C}$.
:::

::: esercizio Comparing two temperature scales [base]
The outside temperature is $95\,^{\circ}\mathrm F$. Convert it to degrees Celsius and to kelvins using $\vartheta_C=(\vartheta_F-32)5/9$.

![](fig/physics-18-03.svg "293x70")
>>> soluzione
**Celsius.**  $\vartheta_C=(95-32)5/9=35\,{}^\circ\mathrm{C}$.

**Kelvin.**  $T=35+273.15=308.15\un{K}$.
:::

::: esercizio Calibrating a resistance thermometer [base]
A sensor follows $R=R_0[1+\alpha(\vartheta-\vartheta_0)]$, with $R_0=100\un{\Omega}$ at $0\,{}^\circ\mathrm{C}$ and $\alpha=3.85\times10^{-3}\un{K^{-1}}$. What temperature corresponds to $R=119.25\un{\Omega}$?

![](fig/physics-18-04.svg "257x152")
>>> soluzione
**Inversion.**  $\vartheta=(R/R_0-1)/\alpha$.

**Calculation.**  $\vartheta=(1.1925-1)/(3.85\times10^{-3})=50.0\,{}^\circ\mathrm{C}$.
:::

::: esercizio Expansion of a rail [base]
A steel rail $12.0\un{m}$ long undergoes an increase in temperature of $45\un{K}$. With $\alpha=12\times10^{-6}\un{K^{-1}}$, estimate the elongation.

![](fig/physics-18-05.svg "216x108")
>>> soluzione
**Model.**  $\Delta L=\alpha L_0\Delta T$.

**Calculation.**  $\Delta L=(12\times10^{-6})(12.0)(45)=6.48\un{mm}$.
:::

::: esercizio Volume expansion of a liquid [base]
A tank contains $40.0\un{L}$ of a liquid with volume coefficient $\beta=9.5\times10^{-4}\un{K^{-1}}$. If the temperature increases by $30\un{K}$, what increase in volume does the linear model predict?

![](fig/physics-18-06.svg "232x114")
>>> soluzione
**Relation.**  $\Delta V=\beta V_0\Delta T$.

**Calculation.**  $\Delta V=(9.5\times10^{-4})(40.0)(30)=1.14\un{L}$.
:::

::: esercizio A thermometer that disturbs the measurement [medio]
A small thermometer at $20\,{}^\circ\mathrm{C}$ with heat capacity $12\un{J/K}$ is immersed in $0.100\un{kg}$ of water at $60\,{}^\circ\mathrm{C}$. Neglecting losses and using $c_{\mathrm{water}}=4180\un{J/(kg\,K)}$, find the final temperature.

![](fig/physics-18-07.svg "160x127")
>>> soluzione
**Balance.**  $m c(60-T_f)=C_t(T_f-20)$.

**Calculation.**  $T_f=[(0.100)(4180)(60)+12(20)]/[(0.100)(4180)+12]\approx58.9\,{}^\circ\mathrm{C}$. The thermometer slightly changes the system that it measures.
:::

::: esercizio Which pair is in thermal equilibrium? [base]
Three bodies have temperatures $T_A=300\un{K}$, $T_B=26.85\,{}^\circ\mathrm{C}$ and $T_C=310\un{K}$. Establish which are in ideal thermal equilibrium.

![](fig/physics-18-08.svg "261x83")
>>> soluzione
**Conversion.**  $26.85\,{}^\circ\mathrm{C}=26.85+273.15=300.00\un{K}$.

**Comparison.**  $A$ and $B$ are at the same temperature, so they are in thermal equilibrium; $C$ is hotter.
:::

::: esercizio Order of magnitude of an expansion [medio]
A bridge $500\un{m}$ long has an average coefficient $\alpha=11\times10^{-6}\un{K^{-1}}$ and can undergo a seasonal change of $50\un{K}$. Estimate the total change in length and explain why joints are needed.

![](fig/physics-18-09.svg "249x88")
>>> soluzione
**Estimate.**  $\Delta L=\alpha L\Delta T=(11\times10^{-6})(500)(50)=0.275\un{m}$.

**Interpretation.**  A change of about $28\un{cm}$ cannot be prevented without generating large stresses; joints allow relative motion.
:::

### Kinetic theory and statistics of gases {#teoria-cinetica-e-statistica-dei-gas}

::: esercizio Moles in a vessel [base]
A vessel contains an ideal gas at $p=1.20\times10^{5}\un{Pa}$, $V=0.0250\un{m^3}$ and $T=300\un{K}$. Find the amount of substance.

![](fig/physics-18-10.svg "148x134")
>>> soluzione
**Equation of state.**  $n=pV/(RT)$.

**Calculation.**  $n=(1.20\times10^5)(0.0250)/[(8.314)(300)]\approx1.20\un{mol}$.
:::

::: esercizio Three characteristic speeds of nitrogen [medio]
For molecular nitrogen at $T=300\un{K}$, with molar mass $M=0.0280\un{kg/mol}$, calculate the most probable speed, the average speed and the root mean square speed.

![](fig/physics-18-11.svg "251x172")
>>> soluzione
**Formulas.**  $v_{mp}=\sqrt{2RT/M}$, $\bar v=\sqrt{8RT/(\pi M)}$, $v_{rms}=\sqrt{3RT/M}$.

**Calculation.**  We obtain $422\un{m/s}$, $476\un{m/s}$ and $517\un{m/s}$ respectively. The order $v_{mp}<\bar v<v_{rms}$ reflects the asymmetry of the distribution of speeds.
:::

::: esercizio Population ratio between two levels [avanzato]
Two non-degenerate molecular states differ by $\Delta E=0.100\un{eV}$. Calculate the ratio $P_2/P_1$ at $T=300\un{K}$.

![](fig/physics-18-12.svg "149x110")
>>> soluzione
**Boltzmann factor.**  $P_2/P_1=\exp[-\Delta E/(k_BT)]$.

**Conversion.**  $\Delta E=0.100(1.602\times10^{-19})\,\mathrm J$.

**Result.**  $P_2/P_1\approx2.09\times10^{-2}$. The upper level is populated at about $2.1\%$ of the lower one, for equal degeneracy.
:::

::: esercizio Scale height of the isothermal atmosphere [medio]
Treat air as an ideal gas of molar mass $M=0.0290\un{kg/mol}$ at a uniform temperature $T=288\un{K}$. Calculate the scale height $H$ and the ratio $n(5.0\un{km})/n(0)$, using $g=9.81\un{m/s^2}$.

![](fig/physics-18-13.svg "252x152")
>>> soluzione
**Scale height.**  $H=RT/(Mg)$.

**Calculation.**  $H\approx8.42\un{km}$.

**Ratio.**  $n(z)/n(0)=e^{-z/H}=e^{-5.0/8.42}\approx0.552$. The model leaves out the real temperature gradient of the atmosphere.
:::

::: esercizio Equipartition in a diatomic gas [avanzato]
One mole of ideal diatomic gas is at $300\un{K}$. Assuming that the three translational and the two rotational degrees of freedom are active and the vibrational ones are not, find $U$ and the molar heat capacity $C_{V,m}$.

![](fig/physics-18-14.svg "217x89")
>>> soluzione
**Equipartition.**  Five quadratic terms give $U=(5/2)nRT$.

**Calculation.**  $U=(5/2)(8.314)(300)\approx6.24\un{kJ}$.

**Molar heat capacity.**  $C_{V,m}=(5/2)R\approx20.8\un{J/(mol\,K)}$. The answer changes when the vibrational modes become active.
:::

::: esercizio Mean free path of air [avanzato]
Estimate the mean free path at $T=300\un{K}$ and $p=1.013\times10^{5}\un{Pa}$, assuming an effective molecular diameter $d=0.370\un{nm}$.

![](fig/physics-18-15.svg "222x121")
>>> soluzione
**Number density.**  $n_N=p/(k_BT)\approx2.45\times10^{25}\un{m^{-3}}$.

**Formula.**  $\lambda=[\sqrt2\pi d^2n_N]^{-1}$.

**Result.**  $\lambda\approx6.72\times10^{-8}\un{m}=67.2\un{nm}$. It is much larger than the molecular diameter and much smaller than the ordinary dimensions of the vessel.
:::

::: esercizio When is helium gas classical? [avanzato]
For monatomic helium at $T=300\un{K}$ and $p=1.013\times10^{5}\un{Pa}$, use $m=6.65\times10^{-27}\un{kg}$ to estimate the thermal wavelength $\lambda_T$ and the parameter $n_N\lambda_T^3$.

![](fig/physics-18-16.svg "241x137")
>>> soluzione
**Thermal wavelength.**  $\lambda_T=h/\sqrt{2\pi mk_BT}\approx5.04\times10^{-11}\un{m}$.

**Density.**  $n_N=p/(k_BT)\approx2.45\times10^{25}\un{m^{-3}}$.

**Parameter.**  $n_N\lambda_T^3\approx3.13\times10^{-6}\ll1$. The gas is well inside the Maxwell-Boltzmann regime.
:::

::: esercizio A mode of the Einstein solid [base]
For an oscillator with $\Theta_E=\hbar\omega/k_B=300\un{K}$ at the temperature $T=300\un{K}$, calculate the ratio $P_1/P_0$ and the total average energy in units of $k_BT$.

![](fig/physics-18-17.svg "170x109")
>>> soluzione
**Ratio.**  Since $\beta\hbar\omega=\Theta_E/T=1$, $P_1/P_0=e^{-1}\approx0.368$.

**Average energy.**  $U/(k_BT)=\tfrac12+1/(e-1)\approx1.082$. The term $1/2$ is the zero-point energy.
:::

### Summary problems: thermodynamics {#problemi-di-sintesi-termodinamica}

::: esercizio Expansion joint for a rail [medio]
A stainless steel rail $2.5\un{m}$ long has linear coefficient $\alpha=17\times10^{-6}\,\mathrm{K^{-1}}$. Calculate the elongation for an increase of $80\un{K}$.
>>> soluzione
**Linear law.**  $\Delta L=\alpha L\Delta T=0.00340\un{m}=3.40\un{mm}$.
:::

::: esercizio Pressure of an ideal gas [medio]
Two moles of ideal gas occupy $0.05\un{m^3}$ at $320\un{K}$. Calculate the pressure.
>>> soluzione
**Equation of state.**  $p=nRT/V=1.06\times10^{5}\un{Pa}=106\un{kPa}$.
:::

::: esercizio Root mean square speed of oxygen [avanzato]
Calculate the root mean square speed of molecules of $\mathrm{O_2}$ at $300\un{K}$, with molar mass $0.032\un{kg/mol}$.
>>> soluzione
**Kinetic theory.**

$$v_{rms}=\sqrt{\frac{3RT}{M}}=484\un{m/s}.$$
:::

::: esercizio Mean free path in air [avanzato]
Estimate the mean free path at $300\un{K}$ and $101325\un{Pa}$ assuming a molecular diameter $d=3.7\times10^{-10}\un{m}$.
>>> soluzione
**Rigid sphere model.**

$$\lambda=\frac{k_BT}{\sqrt2\pi d^2p}=6.72\times10^{-8}\un{m}=67.2\un{nm}.$$
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 6.1-6.3, 6.6 and materials from sections 6.12), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. J. Black, *Lectures on the Elements of Chemistry*, edited by J. Robison, 2 vols., Edinburgh, 1803; lectures given in the second half of the eighteenth century.
2. S. Carnot, *Réflexions sur la puissance motrice du feu et sur les machines propres à développer cette puissance*, Bachelier, Paris, 1824.
3. J. P. Joule, “On the Mechanical Equivalent of Heat”, *Philosophical Transactions of the Royal Society of London*, vol. 140, 1850, pp. 61–82.
4. R. Clausius, “Ueber verschiedene für die Anwendung bequeme Formen der Hauptgleichungen der mechanischen Wärmetheorie”, *Annalen der Physik und Chemie*, vol. 125, 1865, pp. 353–400.
5. W. Thomson, “On the Dynamical Theory of Heat”, *Transactions of the Royal Society of Edinburgh*, vol. 20, 1851, pp. 261–288.
6. L. Boltzmann, “Über die Beziehung zwischen dem zweiten Hauptsatze der mechanischen Wärmetheorie und der Wahrscheinlichkeitsrechnung”, *Wiener Berichte*, vol. 76, 1877, pp. 373–435.
