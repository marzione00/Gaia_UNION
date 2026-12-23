---
id: m02
titolo: The tuned circuit of the Riis lighthouse
sottotitolo: A chapter on the circuit with a resistor, an inductor and a capacitor, starting from the coil and the capacitor recovered from the rubble of the old radio lighthouse; the equation of the charge and the correspondence with the mechanical oscillator, the energy balance, phasors and impedance, the resonance of the current, the width of the peak and the quality factor
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:faro
concetti: RLC circuit and energy balance; impedance and phasors; peak width and quality factor
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Le grandezze elettriche e il bilancio di energia”, “L’impedenza e la risonanza della corrente” and “La larghezza del massimo”; the components of the lighthouse and their values are invented
---
## A coil under the rubble {#bobina}

The Riis lighthouse guided the ships of the first expedition towards the place where the colony {{colonia}} would arise. Since the colony switched on a lighthouse of its own nobody has repaired it any more, and the tower has collapsed. Among the fallen panels Giacinta Pittaluga, the communications technician, has found the heart of the transmitter: a large coil wound on a ceramic support, a capacitor and a resistor that limited the current. She has connected them again on the measuring bench, in series with a generator of sinusoidal voltage whose frequency can be varied, and has invited the class to watch. When the frequency of the generator approaches 252 kilohertz the current grows sharply, and beyond that frequency it falls back.

Clementina Bertolini recognises at once the behaviour of the platform that rocks in the harbour, and asks the class to translate every electrical quantity into its mechanical companion. The circuit thus becomes the second example of the same model, with one advantage: its parameters are measured precisely, and can be changed by turning a knob.

## The quantities of the circuit {#grandezze}

In the series circuit the same current $I$ passes through the three components, and the charge $q$ on the plates of the capacitor satisfies $\dot q=I$. Across the resistor the voltage is $RI$, across the inductor $L\dot I$, across the capacitor $q/C$. The loop law requires their sum to equal the voltage of the generator:
$$L\ddot q+R\dot q+\frac qC=V(t).$$
It is the equation of the damped and forced oscillator. The charge corresponds to the displacement, the current to the velocity, the inductance to the mass, the resistance to the friction coefficient, the inverse of the capacitance to the spring constant, the voltage of the generator to the external force. The natural angular frequency follows at once
$$\omega_0=\frac1{\sqrt{LC}}.$$
The components of the lighthouse have $L=1.0$ millihenry, $C=400$ picofarads and $R=25$ ohms. The natural angular frequency is about $1.58\cdot10^6$ radians per second, that is a frequency of 251.6 kilohertz, the value that the generator revealed.

Without a generator the circuit oscillates by itself if $R<2\sqrt{L/C}$. The quantity $\sqrt{L/C}$, which has the dimensions of a resistance, is here about 1580 ohms, and 25 ohms are much less than double that: the circuit is strongly underdamped, and its free angular frequency coincides with the natural one to within a few ten-thousandths.

## The energy balance {#bilancio}

In the circuit the energy is stored in two forms: in the magnetic field of the inductor and in the electric field of the capacitor,
$$W=\tfrac12LI^2+\frac{q^2}{2C}.$$
Multiplying the equation of the charge by $I=\dot q$ we obtain the balance
$$\frac{dW}{dt}=V(t)\,I-RI^2.$$
The first term is the power that the generator supplies, and it can have either sign, because at certain instants the circuit gives energy back to the source. The second is the power dissipated in the resistor, always positive or zero. Without a generator only the dissipation remains, and the energy of the free circuit decays with the factor $e^{-Rt/L}$. For the lighthouse $L/R$ is 40 microseconds: in that time the circuit completes about ten oscillations, and its energy is reduced by a factor $e$.

Giacinta observes that the balance makes the dissipation visible without having to follow every single oscillation. The exchange between the two stored energies takes place twice per period, with the energy passing from the charged capacitor to the inductor carrying the maximum current and back, while the resistor keeps a small part of it at every passage.

## Phasors and impedance {#fasori}

For the forced response it is best to use complex numbers. If the voltage of the generator is $V_0\cos\omega t$, we write it as the real part of $V_0e^{i\omega t}$, and look for a current of the form $\operatorname{Re}(\hat I e^{i\omega t})$, where $\hat I$ is a constant complex number, the phasor of the current: its modulus gives the amplitude, its argument the phase shift. Differentiating with respect to time is equivalent to multiplying by $i\omega$, and every component becomes a simple multiplication:
$$\hat V_R=R\hat I,\qquad \hat V_L=i\omega L\,\hat I,\qquad \hat V_C=\frac{\hat I}{i\omega C}.$$
Adding, we obtain the generalised Ohm’s law $V_0=Z\hat I$, with the impedance
$$Z=R+i\left(\omega L-\frac1{\omega C}\right),\qquad |Z|=\sqrt{R^2+\left(\omega L-\frac1{\omega C}\right)^2},\qquad \tan\varphi=\frac{\omega L-1/(\omega C)}{R}.$$
The real part is the resistance, the imaginary part is called reactance. Below the natural frequency the capacitor prevails, the reactance is negative and the current leads the voltage; above it the inductor prevails and the current lags.

Giacinta records some values with a peak voltage of 2 volts.

| frequency (kHz) | reactance (ohms) | modulus of Z (ohms) | phase shift (degrees) | peak current (mA) |
|---|---|---|---|---|
| 240.0 | −149.9 | 152.0 | −80.5 | 13.2 |
| 248.0 | −46.2 | 52.5 | −61.6 | 38.1 |
| 250.0 | −20.8 | 32.5 | −39.7 | 61.6 |
| 251.6 | −0.6 | 25.0 | −1.3 | 80.0 |
| 255.0 | 41.9 | 48.8 | 59.2 | 41.0 |
| 260.0 | 103.3 | 106.3 | 76.4 | 18.8 |

A deviation of four kilohertz, less than two per cent of the frequency, is enough to halve the current.

## The resonance of the current {#risonanza}

With $R$, $L$, $C$ constant and positive the modulus of the impedance has its minimum when the reactance vanishes, that is precisely for $\omega=\omega_0$. There $|Z|=R$, the current is in phase with the voltage and has amplitude $V_0/R$: for the lighthouse 80 milliamperes. The current is the analogue of the mechanical velocity, and like the velocity of the platform it has its maximum exactly at the natural angular frequency.

At resonance, however, something happens that surprises the class. The voltage across the capacitor has amplitude $I_0/(\omega_0C)$, and the one across the inductor $I_0\omega_0L$: the two are equal and opposite, they cancel in the sum, and each is about 126 volts. With a 2-volt generator the capacitor has to withstand a voltage sixty-three times as large. Giacinta recalls that in transmitters this factor decides the choice of the components, because a capacitor suited to the volts of the generator may fail at resonance.

## The width of the peak {#larghezza}

The mean power dissipated is $\langle P\rangle=\tfrac12R|\hat I|^2$, and at resonance it is 80 milliwatts. The half-power angular frequencies are those at which $|\hat I|^2$ falls to half of the maximum, that is $|Z|^2=2R^2$, or
$$\omega L-\frac1{\omega C}=\pm R.$$
These are two quadratic equations, and their positive roots are
$$\omega_\pm=\pm\frac R{2L}+\sqrt{\frac{R^2}{4L^2}+\frac1{LC}},\qquad \omega_+-\omega_-=\frac RL.$$
The difference is the width of the peak, and the ratio between the natural angular frequency and the width defines the quality factor:
$$Q=\frac{\omega_0}{\omega_+-\omega_-}=\frac1R\sqrt{\frac LC}.$$
For the lighthouse the half-power frequencies are 249.7 and 253.6 kilohertz, the width is about 4 kilohertz and $Q\approx63$. The same number is the ratio between the voltage of the capacitor at resonance and that of the generator.

The quality factor also has a reading in terms of energy. At resonance the energy stored is $\tfrac12LI_0^2$, about 3.2 microjoules, and in one period the resistor dissipates $\langle P\rangle\cdot2\pi/\omega_0$ of it. The ratio between the first and the second, multiplied by $2\pi$, gives 63 again. A circuit with a large $Q$ keeps a great deal of energy compared with what it loses in every cycle, and for this reason it responds only to a narrow interval of frequencies. For the same inductance and capacitance, a smaller resistance makes the maximum higher and narrower.

::: figura calcolo-math-p12
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,280,552,280],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,284,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,314],"s":"frequency (kHz)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"current (mA)","c":"ax","size":13,"a":"start"},{"t":"line","p":[112.75,280,112.75,285],"c":"ax"},{"t":"text","p":[112.75,299],"s":"240","c":"muted","size":12,"a":"middle"},{"t":"line","p":[188.69,280,188.69,285],"c":"ax"},{"t":"text","p":[188.69,299],"s":"245","c":"muted","size":12,"a":"middle"},{"t":"line","p":[264.62,280,264.62,285],"c":"ax"},{"t":"text","p":[264.62,299],"s":"250","c":"muted","size":12,"a":"middle"},{"t":"line","p":[340.56,280,340.56,285],"c":"ax"},{"t":"text","p":[340.56,299],"s":"255","c":"muted","size":12,"a":"middle"},{"t":"line","p":[416.5,280,416.5,285],"c":"ax"},{"t":"text","p":[416.5,299],"s":"260","c":"muted","size":12,"a":"middle"},{"t":"line","p":[492.44,280,492.44,285],"c":"ax"},{"t":"text","p":[492.44,299],"s":"265","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,226.38,52,226.38],"c":"ax"},{"t":"text","p":[43,230.38],"s":"20","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,172.77,52,172.77],"c":"ax"},{"t":"text","p":[43,176.77],"s":"40","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,119.15,52,119.15],"c":"ax"},{"t":"text","p":[43,123.15],"s":"60","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,65.53,52,65.53],"c":"ax"},{"t":"text","p":[43,69.53],"s":"80","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52,253.8],[53.91,253.59],[55.83,253.37],[57.74,253.14],[59.65,252.91],[61.57,252.68],[63.48,252.45],[65.4,252.21],[67.31,251.97],[69.22,251.72],[71.14,251.47],[73.05,251.21],[74.96,250.95],[76.88,250.69],[78.79,250.42],[80.7,250.15],[82.62,249.87],[84.53,249.59],[86.45,249.3],[88.36,249],[90.27,248.7],[92.19,248.4],[94.1,248.09],[96.01,247.77],[97.93,247.45],[99.84,247.12],[101.75,246.78],[103.67,246.44],[105.58,246.09],[107.5,245.73],[109.41,245.37],[111.32,245],[113.24,244.62],[115.15,244.24],[117.06,243.84],[118.98,243.44],[120.89,243.02],[122.8,242.6],[124.72,242.17],[126.63,241.73],[128.54,241.28],[130.46,240.82],[132.37,240.35],[134.29,239.87],[136.2,239.38],[138.11,238.87],[140.03,238.36],[141.94,237.83],[143.85,237.28],[145.77,236.73],[147.68,236.16],[149.59,235.57],[151.51,234.97],[153.42,234.36],[155.34,233.72],[157.25,233.08],[159.16,232.41],[161.08,231.72],[162.99,231.02],[164.9,230.3],[166.82,229.55],[168.73,228.79],[170.64,228],[172.56,227.19],[174.47,226.35],[176.39,225.49],[178.3,224.6],[180.21,223.68],[182.13,222.74],[184.04,221.76],[185.95,220.75],[187.87,219.71],[189.78,218.63],[191.69,217.52],[193.61,216.37],[195.52,215.18],[197.44,213.94],[199.35,212.66],[201.26,211.34],[203.18,209.96],[205.09,208.53],[207,207.05],[208.92,205.51],[210.83,203.91],[212.74,202.24],[214.66,200.51],[216.57,198.71],[218.49,196.83],[220.4,194.87],[222.31,192.82],[224.23,190.69],[226.14,188.46],[228.05,186.14],[229.97,183.71],[231.88,181.16],[233.79,178.5],[235.71,175.72],[237.62,172.81],[239.54,169.76],[241.45,166.57],[243.36,163.23],[245.28,159.73],[247.19,156.07],[249.1,152.24],[251.02,148.24],[252.93,144.06],[254.84,139.72],[256.76,135.19],[258.67,130.5],[260.59,125.65],[262.5,120.66],[264.41,115.55],[266.33,110.36],[268.24,105.11],[270.15,99.86],[272.07,94.68],[273.98,89.63],[275.89,84.81],[277.81,80.31],[279.72,76.23],[281.64,72.67],[283.55,69.75],[285.46,67.54],[287.38,66.12],[289.29,65.55],[291.2,65.82],[293.12,66.95],[295.03,68.88],[296.94,71.55],[298.86,74.87],[300.77,78.75],[302.68,83.08],[304.6,87.76],[306.51,92.69],[308.43,97.78],[310.34,102.96],[312.25,108.16],[314.17,113.32],[316.08,118.4],[317.99,123.38],[319.91,128.22],[321.82,132.91],[323.73,137.44],[325.65,141.8],[327.56,145.99],[329.48,150],[331.39,153.84],[333.3,157.52],[335.22,161.04],[337.13,164.4],[339.04,167.61],[340.96,170.67],[342.87,173.6],[344.78,176.4],[346.7,179.08],[348.61,181.63],[350.53,184.08],[352.44,186.42],[354.35,188.66],[356.27,190.81],[358.18,192.86],[360.09,194.83],[362.01,196.73],[363.92,198.54],[365.83,200.28],[367.75,201.96],[369.66,203.57],[371.58,205.12],[373.49,206.61],[375.4,208.04],[377.32,209.43],[379.23,210.76],[381.14,212.05],[383.06,213.29],[384.97,214.49],[386.88,215.65],[388.8,216.76],[390.71,217.85],[392.63,218.89],[394.54,219.91],[396.45,220.89],[398.37,221.84],[400.28,222.76],[402.19,223.65],[404.11,224.52],[406.02,225.36],[407.93,226.17],[409.85,226.97],[411.76,227.73],[413.68,228.48],[415.59,229.21],[417.5,229.92],[419.42,230.6],[421.33,231.27],[423.24,231.93],[425.16,232.56],[427.07,233.18],[428.98,233.78],[430.9,234.37],[432.81,234.94],[434.72,235.5],[436.64,236.04],[438.55,236.58],[440.47,237.09],[442.38,237.6],[444.29,238.1],[446.21,238.58],[448.12,239.05],[450.03,239.51],[451.95,239.97],[453.86,240.41],[455.77,240.84],[457.69,241.26],[459.6,241.67],[461.52,242.08],[463.43,242.48],[465.34,242.86],[467.26,243.24],[469.17,243.62],[471.08,243.98],[473,244.34],[474.91,244.69],[476.82,245.03],[478.74,245.37],[480.65,245.7],[482.57,246.02],[484.48,246.34],[486.39,246.65],[488.31,246.96],[490.22,247.26],[492.13,247.55],[494.05,247.84],[495.96,248.13],[497.87,248.41],[499.79,248.68],[501.7,248.95],[503.62,249.22],[505.53,249.48],[507.44,249.73],[509.36,249.98],[511.27,250.23],[513.18,250.47],[515.1,250.71],[517.01,250.95],[518.92,251.18],[520.84,251.41],[522.75,251.63],[524.67,251.85],[526.58,252.07],[528.49,252.28],[530.41,252.49]],"c":"force2","w":2.4},{"t":"poly","pts":[[259.53,128.35],[319.96,128.35]],"c":"force","w":2.4},{"t":"poly","pts":[[259.53,280],[259.53,128.35]],"c":"force","w":1.6,"dash":1},{"t":"circle","p":[259.53,128.35,4.5],"c":"force"},{"t":"poly","pts":[[319.96,280],[319.96,128.35]],"c":"force","w":1.6,"dash":1},{"t":"circle","p":[319.96,128.35,4.5],"c":"force"},{"t":"text","p":[249.53,132.35],"s":"249.7","c":"force","size":13,"a":"end"},{"t":"text","p":[329.96,132.35],"s":"253.6","c":"force","size":13,"a":"start"},{"t":"text","p":[364.86,159.36],"s":"width R/L","c":"force","size":13,"a":"start"}]}
---
The amplitude of the lighthouse current as a function of frequency. The maximum is 80 milliamperes; between the two half-power frequencies, 249.7 and 253.6 kilohertz, the current exceeds the maximum divided by $\sqrt2$.
:::

## When the generator is switched off {#spegnimento}

Giacinta connects an oscilloscope across the capacitor and switches off the generator while the circuit is in resonance. On the screen the voltage goes on oscillating at the same frequency, with an amplitude that falls slowly: the circuit gives the energy accumulated back to the resistor. The amplitude follows the factor $e^{-Rt/(2L)}$, half the exponent of the energy, because the energy is proportional to the square of the amplitude. For the lighthouse the characteristic time of the amplitude is 80 microseconds, and in that time the circuit completes about twenty oscillations.

The link between the two numbers is precise. The time $2L/R$ multiplied by the frequency $\omega_0/(2\pi)$ gives $Q/\pi$, so the quality factor can also be read by counting the free oscillations: a system with a high $Q$ rings for a long time after the force has ceased. Clementina lines up the values met so far. The harbour platform has a factor of about 4.5 and stops after a few swings, the lighthouse circuit reaches 63, and the quartz clock of the observatory, which will be met in another module, exceeds tens of thousands. The same quantity describes three very different objects, because all three obey the same equation.

Rosolino observes a detail on the screen: after the generator is switched off the frequency of the oscillation is the natural one, whatever the frequency of the generator was an instant before. The forced response follows the source, the free one belongs to the circuit.

## Tuning the lighthouse {#accordo}

To move the resonance to 300 kilohertz it is enough to change the capacitor. From $C=1/(\omega^2L)$ we obtain about 281 picofarads. The width in angular frequency, $R/L$, stays the same, so the peak is still about 4 kilohertz wide, while the quality factor rises to about 75 because the same width is compared with a higher frequency. Rosolino Landolfi asks what is the use of knowing all this for a lighthouse that only transmits. Giacinta answers that a ship’s receiver uses an identical tuned circuit: a nearby station, a few kilohertz away, arrives attenuated according to the same curve as in the table, and the selectivity depends on $Q$.

Clementina closes with a warning. The quality factor is a parameter of the linear model with constant components, and stops having this meaning when the resistance depends on the current or when the losses change with frequency; in those cases the width of the peak has to be measured instead of calculated.

::: esercizio Another circuit [base]
A series circuit has $L=2.0$ millihenries, $C=500$ picofarads and $R=40$ ohms. Find the natural frequency, the quality factor and the width of the peak in frequency.
>>> soluzione
$\omega_0=1/\sqrt{10^{-12}}=10^6$ radians per second, $f_0\approx159$ kilohertz. $Q=\sqrt{4\cdot10^6}/40=50$. The width is $R/L=2\cdot10^4$ radians per second, that is about 3.2 kilohertz, and in fact $10^6/(2\cdot10^4)=50$.
:::

::: esercizio Below resonance [base]
For the lighthouse circuit at 250 kilohertz the reactance is about $-20.8$ ohms. Work out the modulus of the impedance, the phase shift and the peak current with 2 volts, and establish whether the current leads or lags.
>>> soluzione
$|Z|=\sqrt{625+432}\approx32.5$ ohms, $\varphi=\arctan(-20.8/25)\approx-39.7$ degrees, peak current $2/32.5\approx61.5$ milliamperes. The reactance is negative, the capacitor prevails and the current leads the voltage.
:::

::: esercizio The geometric mean [medio]
Show that the two half-power angular frequencies satisfy $\omega_+\omega_-=\omega_0^2$, and check it with the values of the lighthouse.
>>> soluzione
With $a=R/(2L)$ and $s=\sqrt{a^2+\omega_0^2}$ we have $\omega_\pm=s\pm a$, so $\omega_+\omega_-=s^2-a^2=\omega_0^2$. Numerically $1.5937\cdot10^6\cdot1.5687\cdot10^6\approx2.500\cdot10^{12}$, which is the square of $1.581\cdot10^6$.
:::
