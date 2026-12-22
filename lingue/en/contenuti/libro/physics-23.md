---
unit: physics-23
titolo: Circuits and Ohm’s law
sottotitolo: Current, resistance and the response of solids
volume: Physics volume
fonte: Dispensa di fisica, sections 7.4, 7.10 and materials from sections 7.11
origine: dispensa
---
## Before you start {#apertura}

A resistor is connected to different voltages and the control room wants to know whether the current grows in proportion. For an ohmic resistor at constant temperature the ratio between voltage and current stays the same, and that ratio is the resistance.

The chapter deals with current and the local conservation of charge, circuits in steady state and in transients, and the electromagnetic response of solids with the Drude and Sommerfeld models. The sections added for the site develop resistors in series and in parallel, Kirchhoff’s laws, power and the Joule effect. The chapter assumes [potential](unit:physics-22) and prepares for [induction](unit:physics-24).

## Current and the local conservation of charge {#s-7-4}

If carriers of number density $n$, charge $q$ and average drift velocity $\vect v_d$ cross a material, the current density is

$$\vect J=nq\vect v_d.$$

The current through an oriented surface is

$$I=\int_S\vect J\cdot\dd\vect A.$$

To derive the local conservation law, consider the charge contained in a fixed volume:

$$Q_V(t)=\int_V\rho(\vect r,t)\dd V.$$

Its rate of change is the opposite of the net outgoing current:

$$\frac{\dd Q_V}{\dd t}=-\oiint_{\partial V}\vect J\cdot\dd\vect A.$$

Using the divergence theorem,

$$\int_V\frac{\partial\rho}{\partial t}\dd V
=-\int_V\nabla\cdot\vect J\dd V.$$

Since the volume is arbitrary,

::: legge Continuity equation
$$\frac{\partial\rho}{\partial t}+\nabla\cdot\vect J=0.$$
:::

This equation is a fundamental constraint: any field theory compatible with electric charge must respect it.

In a linear, isotropic ohmic medium,

$$\vect J=\sigma\vect E.$$

For a uniform wire of length $L$ and area $A$, with an almost uniform field $E=V/L$,

$$I=JA=\sigma\frac{V}{L}A,
\qquad
V=IR,
\qquad
R=\frac{L}{\sigma A}=\varrho\frac{L}{A}.$$

The power transferred by the field to matter per unit of volume is

$$p=\vect J\cdot\vect E.$$

For an ohmic resistor we recover $P=VI=I^2R=V^2/R$. Ohm’s law is a relation of the material, valid in a suitable range of temperature, frequency and intensity; it does not have the status of a universal law of the field.

::: nota When the lumped circuit is legitimate
The circuit model assumes that the propagation time along the device is negligible compared with the times over which the signal changes. If the size $L$ is comparable with the wavelength $\lambda$, voltage and current are no longer uniform along the connection: a description with distributed parameters, or directly by means of Maxwell, is needed.
:::

### RC and RL transients: the time scale of the circuit {#transitori-rc-e-rl-la-scala-temporale-del-circuito}

Kirchhoff’s laws produce differential equations when capacitors and inductors store energy. In an RC circuit being charged,

$$V-R\frac{\dd q}{\dd t}-\frac{q}{C}=0.$$

The solution with the capacitor initially uncharged is

$$q(t)=CV\left(1-e^{-t/RC}\right),
\qquad
i(t)=\frac{V}{R}e^{-t/RC}.$$

The time constant $\tau=RC$ differs from the time of complete charging, which in the exponential model is infinite: after $\tau$ the capacitor has reached about $63.2\%$ of its final value.

For an RL circuit,

$$L\frac{\dd i}{\dd t}+Ri=V,
\qquad
i(t)=\frac{V}{R}\left(1-e^{-tR/L}\right),$$

with $\tau=L/R$.

::: approfondimento Proof: why the voltage of a capacitor cannot jump
**Assumptions.** Ideal capacitor of finite capacitance $C$ and finite current.

**Steps.** Since $i=\dd q/\dd t$ and $V_C=q/C$,

$$\Delta V_C=\frac1C\int_{t^-}^{t^+}i(t)\,\dd t.$$

Over a time interval that tends to zero, the integral tends to zero if the current stays finite.

**Physical meaning.** The voltage of the capacitor is continuous. In the same way, the current in an ideal inductor is continuous because a jump would require an infinite impulsive voltage.

**Limits of validity.** Real switches, parasitic capacitances and inductances and electric arcs can produce very fast transients; the energy principle behind the continuity still holds.
:::

![Growth and decay share the same exponential scale; the parameter $\tau$ fixes the speed of the transient.](fig/physics-23-01.svg "398x227")

## Electromagnetic response of solids: Drude and Sommerfeld {#s-7-10}

### Drude in direct current {#drude-in-corrente-continua}

The Drude model considers almost free electrons of density $n$ and effective mass $m^*$, accelerated by the field and subject to collisions that relax their average velocity in a time $\tau$. The average equation is

$$m^*\frac{\dd\vect v}{\dd t}=-e\vect E-\frac{m^*}{\tau}\vect v.$$

In a direct-current steady state, $\dd\vect v/\dd t=0$, so

$$\vect v_d=-\frac{e\tau}{m^*}\vect E.$$

The density of the electron current is $\vect J=-ne\vect v_d$:

::: legge Drude conductivity in direct current
$$\vect J=\sigma_0\vect E,
\qquad
\sigma_0=\frac{ne^2\tau}{m^*}.$$
:::

### Harmonic response and complex conductivity {#risposta-armonica-e-conducibilita-complessa}

For a field $\vect E(t)=\Re\{\vect E_0e^{-i\omega t}\}$ we look for $\vect v(t)=\Re\{\vect v_0e^{-i\omega t}\}$. The equation of motion gives

$$(-i\omega m^*+m^*/\tau)\vect v_0=-e\vect E_0.$$

Therefore

$$\vect J_0=-ne\vect v_0
=\frac{ne^2\tau/m^*}{1-i\omega\tau}\vect E_0.$$

::: legge Complex Drude conductivity
$$\sigma(\omega)=\frac{\sigma_0}{1-i\omega\tau}.$$
:::

### Dielectric function and plasma frequency {#funzione-dielettrica-e-frequenza-di-plasma}

The conduction current can be incorporated into a complex permittivity. In the frequency domain,

$$\vect J=\sigma(\omega)\vect E=-i\omega\vect P_{\mathrm{cond}}.$$

Hence

$$\vect D=\varepsilon_0\varepsilon_\infty\vect E+\vect P_{\mathrm{cond}}
=\varepsilon_0\varepsilon(\omega)\vect E,$$

with

::: legge Drude dielectric function
$$\varepsilon(\omega)=\varepsilon_\infty-
\frac{\omega_p^2}{\omega^2+i\gamma\omega},
\qquad
\gamma=\frac1\tau,
\qquad
\omega_p=\sqrt{\frac{ne^2}{\varepsilon_0m^*}}.$$
:::

### Skin depth {#profondita-di-pelle}

In a good conductor at a frequency that is not too high, $\sigma\gg\omega\varepsilon$. From the dispersion relation

$$k^2=\mu\varepsilon\omega^2+i\mu\sigma\omega$$

it follows approximately that

$$k\simeq(1+i)\sqrt{\frac{\mu\sigma\omega}{2}}.$$

The field varies as $e^{ikz}=e^{-z/\delta}e^{iz/\delta}$, with

::: legge Skin depth
$$\delta=\sqrt{\frac{2}{\mu\sigma\omega}}.$$
:::

### Hall effect {#effetto-hall}

A conducting strip of thickness $t$, carrying a current $I$, is placed in a magnetic field $B$ perpendicular to the strip. On every charge carrier that moves with drift velocity $v_d$ there acts the Lorentz force $q v_d B$, which pushes the carriers towards one edge. Charge accumulates there, and a transverse field arises that grows until its force balances the magnetic one. The potential difference between the two edges is the Hall voltage.

With $n$ carriers per unit of volume, of charge $e$, the current is $I=n e v_d\,w t$, where $w$ is the width of the strip; from the equilibrium $eE=e v_d B$ and from $V_H=E w$ we obtain

::: legge Hall voltage
$$V_H=\frac{IB}{n e t}.$$
:::

The sign of $V_H$ tells whether the carriers are negative or positive, and its value gives their density $n$. In metals $n$ is large and $V_H$ is a fraction of a microvolt; in semiconductors it is much larger, and this is what the magnetic field sensors of telephones and cars work on.

### Sommerfeld: the Fermi gas {#sommerfeld-il-gas-di-fermi}

In the Sommerfeld model the free electrons of a metal are a gas that obeys the Pauli exclusion principle: two electrons cannot occupy the same state. At zero temperature the electrons fill the states starting from the lowest energy, and the energy of the last occupied state is called the Fermi energy. For $n$ electrons per unit of volume, of mass $m$,

::: legge Fermi energy
$$E_F=\frac{\hbar^2}{2m}\left(3\pi^2n\right)^{2/3}.$$
:::

For copper, with $n\approx8.5\times10^{28}\un{m^{-3}}$, $E_F\approx7\un{eV}$: an energy much greater than the thermal energy $kT\approx0.025\un{eV}$ at room temperature. For this reason only the electrons close to the Fermi energy take part in conduction and in the specific heat, which in metals turns out much smaller than the classical prediction.

### Limits of quasi-free models {#limiti-dei-modelli-quasi-liberi}

Drude and Sommerfeld do not automatically describe band gaps, semiconductors, insulators, interband transitions, localisation, strong correlations or topological effects. In a crystal, the periodic potential produces bands $E_n(\vect k)$; velocity and effective mass derive from the curvature of the band. The plasma frequency and the optical response become tensors or complex functions with multiple contributions. The simple models remain valuable because they isolate the dominant mechanisms and give orders of magnitude that can be checked.

## Resistance and resistivity {#g-resistivita}

The resistance of a conductor depends on the material and on the geometry. For a wire of uniform length $L$ and cross-section $A$,

$$R=\rho\,\frac{L}{A},$$

where the **resistivity** $\rho$ characterises the material. Copper at $20\,{}^\circ\mathrm{C}$ has $\rho\simeq1.68\times10^{-8}\un{\Omega\,m}$: a wire $10\un{m}$ long with a cross-section of $1.5\un{mm^2}$, a common size in domestic wiring, has resistance $1.68\times10^{-8}\cdot10/1.5\times10^{-6}\un{\Omega}\simeq0.11\un{\Omega}$.

In metals the resistivity grows with temperature; over a moderate range the linear approximation $\rho(T)\simeq\rho_0[1+\alpha(T-T_0)]$ holds, with $\alpha\simeq0.0039\un{K^{-1}}$ for copper. Ohm’s law $V=RI$ with constant $R$ describes a metallic resistor at constant temperature well. Other components behave differently: the resistance of the filament of a light bulb grows a lot as it warms up, and a diode conducts in one direction and hardly at all in the other.

## Resistors in series and in parallel {#g-serie-parallelo}

Two resistors are **in series** if the same current crosses them one after the other. The potential differences add up, $V=R_1I+R_2I=(R_1+R_2)I$, so the equivalent resistance is the sum:

$$R_s=R_1+R_2+\dots$$

Two resistors are **in parallel** if they are connected to the same two nodes and have the same potential difference. By the conservation of charge the current that enters the node divides, $I=I_1+I_2=V/R_1+V/R_2$, so

$$\frac1{R_p}=\frac1{R_1}+\frac1{R_2}+\dots$$

With $R_1=100\un{\Omega}$ and $R_2=300\un{\Omega}$ we obtain $R_s=400\un{\Omega}$ and $R_p=75\un{\Omega}$. The resistance of a parallel combination is always smaller than the smallest resistance present: adding a branch offers the current one more path.

Two resistors in series form a **voltage divider**: the voltage divides in proportion to the resistances, $V_1=V\,R_1/(R_1+R_2)$. This is the principle of potentiometers and of many measuring circuits.

## Kirchhoff’s laws {#g-kirchhoff}

Circuits with several loops are solved with two laws, direct consequences of two conservation principles.

::: legge Kirchhoff’s laws
**Junction rule.** At every node the sum of the currents entering equals the sum of the currents leaving, by the conservation of charge.

**Loop rule.** Along a closed path the algebraic sum of the potential differences is zero, because the electrostatic field is conservative.
:::

A real generator has an internal resistance $r$. A battery with electromotive force $12\un{V}$ and $r=0.50\un{\Omega}$, connected to a load of $5.5\un{\Omega}$, delivers $I=12/(5.5+0.50)\un{A}=2.0\un{A}$, and $12-2.0\cdot0.50=11\un{V}$ are measured at its terminals.

::: figura due-maglie
{"w":560,"h":300,"items":[{"t":"line","p":[60,60,110,60],"c":"ax","w":2},{"t":"rect","p":[110,48,70,24],"c":"body","s":"R₁"},{"t":"line","p":[180,60,340,60],"c":"ax","w":2},{"t":"rect","p":[340,48,70,24],"c":"body","s":"R₂"},{"t":"line","p":[410,60,460,60],"c":"ax","w":2},{"t":"line","p":[60,60,60,163],"c":"ax","w":2},{"t":"line","p":[38,163,82,163],"c":"force","w":3},{"t":"line","p":[48,177,72,177],"c":"force","w":3},{"t":"line","p":[60,177,60,240],"c":"ax","w":2},{"t":"text","p":[30,174],"s":"E","sub":"1","c":"force","size":15,"a":"end","i":true},{"t":"text","p":[92,160],"s":"+","c":"force","size":14},{"t":"line","p":[460,60,460,163],"c":"ax","w":2},{"t":"line","p":[438,163,482,163],"c":"force","w":3},{"t":"line","p":[448,177,472,177],"c":"force","w":3},{"t":"line","p":[460,177,460,240],"c":"ax","w":2},{"t":"text","p":[492,174],"s":"E","sub":"2","c":"force","size":15,"a":"start","i":true},{"t":"text","p":[428,160],"s":"+","c":"force","size":14},{"t":"line","p":[260,60,260,115],"c":"ax","w":2},{"t":"rect","p":[248,115,24,70],"c":"body"},{"t":"text","p":[284,156],"s":"R₃","c":"ax","size":14,"a":"start","i":true},{"t":"line","p":[260,185,260,240],"c":"ax","w":2},{"t":"line","p":[60,240,460,240],"c":"ax","w":2},{"t":"circle","p":[260,60,5],"c":"ax"},{"t":"circle","p":[260,240,5],"c":"ax"},{"t":"text","p":[260,40],"s":"A","c":"ax","size":15,"i":true},{"t":"text","p":[260,268],"s":"B","c":"ax","size":15,"i":true},{"t":"arrow","p":[195,80,240,80],"c":"force3","w":2,"s":"I","sub":"1","off":[-22,22]},{"t":"arrow","p":[325,80,280,80],"c":"force3","w":2,"s":"I","sub":"2","off":[22,22]},{"t":"arrow","p":[290,195,290,235],"c":"force3","w":2,"s":"I","sub":"3","off":[18,-10]}]}
---
Circuit with two loops: $\mathcal E_1=12\un{V}$, $\mathcal E_2=6.0\un{V}$, $R_1=4.0\un{\Omega}$, $R_2=2.0\un{\Omega}$, $R_3=6.0\un{\Omega}$. The arrows indicate the directions chosen for the currents; the sign of the solutions tells whether the real direction coincides.
:::

::: esempio A circuit with two loops
For the circuit in the figure the potential of node $B$ is taken as the reference and the potential of node $A$ is called $V$. The currents in the three branches are
$$I_1=\frac{\mathcal E_1-V}{R_1},\qquad I_2=\frac{\mathcal E_2-V}{R_2},\qquad I_3=\frac{V}{R_3}.$$
The junction rule at $A$, $I_1+I_2=I_3$, becomes
$$\frac{12-V}{4.0}+\frac{6.0-V}{2.0}=\frac{V}{6.0}\qquad\Longrightarrow\qquad V=\frac{72}{11}\un{V}\simeq6.55\un{V}.$$
It follows that $I_1\simeq1.36\un{A}$, $I_2\simeq-0.27\un{A}$ and $I_3\simeq1.09\un{A}$. The negative sign of $I_2$ indicates that the current in the right-hand branch flows in the direction opposite to the one chosen: the stronger generator charges the weaker one. Check: $1.36-0.27=1.09$.
:::

## Power and the Joule effect {#g-joule}

A charge $\dd q$ that crosses a component with potential difference $V$ gives up the energy $V\,\dd q$; dividing by the time we obtain the power

$$P=VI.$$

In a resistor the energy given up becomes internal energy and heat, by the Joule effect; with Ohm’s law $P=RI^2=V^2/R$. A kettle of $2000\un{W}$ supplied at $230\un{V}$ draws $I=2000/230\un{A}\simeq8.7\un{A}$ and has a resistance of about $26\un{\Omega}$. In three minutes it uses $2000\cdot180\un{J}=3.6\times10^{5}\un{J}$, that is, $0.10\un{kWh}$.

In cables the Joule effect is a loss: for the same power transmitted the current is inversely proportional to the voltage, and the power dissipated in the cables grows as the square of the current. For this reason electric energy travels over long distances at high voltage. Fuses and circuit breakers protect installations by interrupting the circuit when the current exceeds the value for which the cables are sized.

::: esercizio Extension lead [base]
An extension lead has two copper conductors $15\un{m}$ long each, with a cross-section of $1.0\un{mm^2}$. Calculate the total resistance of the two conductors and the power dissipated when it feeds a heater that draws $8.0\un{A}$.
>>> soluzione
The current travels through $30\un{m}$ of copper: $R=1.68\times10^{-8}\cdot30/1.0\times10^{-6}\un{\Omega}\simeq0.50\un{\Omega}$. The power dissipated in the cables is $RI^2=0.50\cdot64\un{W}\simeq32\un{W}$.
:::

::: esercizio Series and parallel [base]
Three resistors of $60\un{\Omega}$, $30\un{\Omega}$ and $20\un{\Omega}$ are connected in parallel to an ideal battery of $12\un{V}$. Calculate the equivalent resistance, the total current and the current in each resistor.
>>> soluzione
$1/R_p=1/60+1/30+1/20=6/60$, so $R_p=10\un{\Omega}$ and $I=1.2\un{A}$. Every resistor has $12\un{V}$ across its ends: the currents are $0.20$, $0.40$ and $0.60\un{A}$, whose sum is $1.2\un{A}$.
:::

::: esercizio Battery with internal resistance [medio]
At the terminals of a battery $9.0\un{V}$ are measured in open circuit and $8.4\un{V}$ when it delivers $1.5\un{A}$. Calculate the internal resistance and the resistance of the load.
>>> soluzione
In open circuit the voltage measured coincides with the electromotive force, $9.0\un{V}$. Under load the internal drop is $0.6\un{V}$, so $r=0.6/1.5\un{\Omega}=0.40\un{\Omega}$. The load has $R=8.4/1.5\un{\Omega}=5.6\un{\Omega}$.
:::

## Case studies and experimental activities {#casi}

### Experimental activity: reflectance of materials and plasma frequency {#attivita-sperimentale-riflettanza-di-materiali-e-frequenza-d}

**Aim.**  to compare qualitatively the optical response of metals, glasses and semiconductors without deducing microscopic parameters that the data do not support.

**Materials or data.**  a reflectance spectrum supplied by the teacher or a teaching spectrometer, samples and a controlled source.

**Procedure.**

1. normalise the signal with respect to a reference;
2. identify regions of high reflectance and spectral edges;
3. compare the behaviour with the qualitative shape of the Drude $\varepsilon_r(\omega)$;
4. discuss why interband transitions and roughness prevent the edge from being automatically identified with $\omega_p$.

**Check and discussion.**  distinguish the unscreened plasma frequency, the effective frequency and the reflectance minimum.

**Safety.**  use optical sources and instruments according to the specifications of the laboratory; do not expose samples or people to unscreened ultraviolet radiation.

## Glossary {#glossario}

- **Plasma frequency**: Collective angular frequency $\omega_p=\sqrt{n_e e^2/(\varepsilon_0m^*)}$ of the free electron gas in the Drude model.
- **Drude model**: Classical model of the carriers in metals with electric acceleration and relaxation characterised by an average time $\tau$.
- **Sommerfeld model**: Quantum extension of the model of quasi-free electrons based on Fermi-Dirac statistics and on the Fermi surface.
- **Skin depth**: Decay scale of electromagnetic fields inside a good conductor in the harmonic regime.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Drude, Sommerfeld and the optical response of solids {#drude-sommerfeld-e-risposta-ottica-dei-solidi}

::: esercizio Drude conductivity [avanzato]
A metal has electron density $n_e=8.5\times10^{28}\un{m^{-3}}$ and relaxation time $\tau=2.5\times10^{-14}\un{s}$. Assuming $m^*=m_e$, calculate the direct-current conductivity.

![](fig/physics-23-02.svg "214x122")
>>> soluzione
**Drude.**  $\sigma_0=n_ee^2\tau/m_e$.

**Calculation.**  $\sigma_0\simeq8.5\times10^{28}(1.602\times10^{-19})^2(2.5\times10^{-14})/(9.109\times10^{-31})\simeq5.99\times10^{7}\un{S/m}$.
:::

::: esercizio Mobility and mean free path [avanzato]
For the same metal, calculate the mobility $\mu_e=e\tau/m_e$ and the mean free path assuming $v_F=1.6\times10^{6}\un{m/s}$.

![](fig/physics-23-03.svg "198x90")
>>> soluzione
**Mobility.**  $\mu_e=e\tau/m_e\simeq4.40\times10^{-3}\un{m^2/(V\,s)}$.

**Mean free path.**  $\ell\simeq v_F\tau=(1.6\times10^6)(2.5\times10^{-14})=40\un{nm}$.
:::

::: esercizio Plasma frequency [avanzato]
For $n_e=5.9\times10^{28}\un{m^{-3}}$ and $m^*=m_e$, calculate $\omega_p$, the ordinary frequency $f_p$ and the associated wavelength in a vacuum.

![](fig/physics-23-04.svg "306x126")
>>> soluzione
**Angular frequency.**  $\omega_p=\sqrt{n_ee^2/(\varepsilon_0m_e)}\simeq1.37\times10^{16}\un{rad/s}$.

**Frequency.**  $f_p=\omega_p/(2\pi)\simeq2.18\times10^{15}\un{Hz}$.

**Optical scale.**  $\lambda_p=2\pi c/\omega_p\simeq137\un{nm}$. The real optical edge can be shifted by $\varepsilon_\infty$, by losses and by interband transitions.
:::

::: esercizio Complex conductivity at $\omega\tau=1$ [medio]
In the Drude model, express the real part, the imaginary part, the modulus and the phase of $\sigma(\omega)$ when $\omega\tau=1$ and the convention $e^{-i\omega t}$ is used.

![](fig/physics-23-05.svg "228x179")
>>> soluzione
**Algebra.**  $\sigma=\sigma_0/(1-i)=\sigma_0(1+i)/2$.

**Components.**  $\Re\sigma=\Im\sigma=\sigma_0/2$.

**Modulus and phase.**  $|\sigma|=\sigma_0/\sqrt2$ and the phase is $+45^\circ$ in the convention chosen.
:::

::: esercizio Skin depth in copper [avanzato]
For copper with $\sigma=5.8\times10^{7}\un{S/m}$ at $f=1.0\un{MHz}$, estimate the skin depth assuming $\mu=\mu_0$.

![](fig/physics-23-06.svg "149x148")
>>> soluzione
**Good conductor.**  $\delta=\sqrt{2/(\mu_0\sigma\omega)}$ with $\omega=2\pi f$.

**Calculation.**  $\delta\simeq\sqrt{2/[4\pi\times10^{-7}(5.8\times10^7)(2\pi\times10^6)]}\simeq66\un{\mu m}$.
:::

::: esercizio Fermi energy and temperature [medio]
For $n_e=8.5\times10^{28}\un{m^{-3}}$ and $m^*=m_e$, calculate $E_F$ and $T_F=E_F/k_{\mathrm B}$. Compare $k_{\mathrm B}T$ with $E_F$ at $300\un{K}$.

![](fig/physics-23-07.svg "235x138")
>>> soluzione
**Fermi.**  $E_F=\hbar^2(3\pi^2n_e)^{2/3}/(2m_e)\simeq7.05\un{eV}$.

**Temperature.**  $T_F=E_F/k_B\simeq8.18\times10^{4}\un{K}$.

**Comparison.**  At $300\un{K}$, $k_BT/E_F\simeq3.67\times10^{-3}$: only a small fraction of the electrons close to the Fermi surface can change its thermal occupation.
:::

::: esercizio Hall voltage [medio]
A metal strip of thickness $t=1.0\un{mm}$ carries a current $I=5.0\un{A}$ in a field $B=0.80\un{T}$. With $n_e=8.5\times10^{28}\un{m^{-3}}$ and electron carriers, estimate the magnitude of the Hall voltage and indicate its conventional sign.

![](fig/physics-23-08.svg "261x127")
>>> soluzione
**Magnitude.**  $|V_H|=IB/(n_ee t)=5.0(0.80)/[8.5\times10^{28}(1.602\times10^{-19})(10^{-3})]\simeq0.294\un{\mu V}$.

**Sign.**  $R_H=1/(nq)$ is negative for electrons. The side that accumulates negative charge depends on the orientation of $\vect I$ and $\vect B$ shown.
:::

### Summary problems: electromagnetism and optics {#problemi-di-sintesi-elettromagnetismo-e-ottica}

::: esercizio RC charging time [avanzato]
A circuit has $R=1.0\times10^{6}\un{\Omega}$ and $C=4.7\un{\mu F}$. Calculate the time constant and the time to reach 95% of the final voltage.
>>> soluzione
**Constant.**  $\tau=RC=4.70\un{s}$.

**95%.**  $1-e^{-t/\tau}=0.95$, so $t=-\tau\ln0.05=14.1\un{s}$.
:::

::: esercizio Two resistors in parallel [avanzato]
Two resistors of $6\un{\Omega}$ and $4\un{\Omega}$ are connected in parallel to $12\un{V}$. Calculate the currents, the total current and the equivalent resistance.
>>> soluzione
**Branches.**  $I_1=V/R_1=2.00\un{A}$, $I_2=3.00\un{A}$.

**Total.**  $I=5.00\un{A}$ and $R_{eq}=V/I=2.40\un{\Omega}$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 7.4, 7.10 and materials from sections 7.11), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.
