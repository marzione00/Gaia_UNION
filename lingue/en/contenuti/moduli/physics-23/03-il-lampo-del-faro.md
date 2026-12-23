---
id: m03
titolo: The flash of the lighthouse
sottotitolo: Field chapter at the ruined lighthouse on the crest of the dunes, where the circuit that made the lantern flash is put back into service as a signal for the landing pads, on the capacitor that charges through a resistance, on the coil that opposes changes of current, on the local conservation of charge and on the RLC circuit with its impedance and its resonance
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:faro
concetti: RC transients; RL transients; RLC circuit, impedance and resonance; continuity equation; electric current and current density; Kirchhoff's laws
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraph “Current and the local conservation of charge”, with the sections on RC and RL transients and on the series RLC circuit
---
## The lantern on the dunes {#lanterna}

The Topa lighthouse was built by the first expedition on a crest of dunes, to guide the rovers returning to camp on moonless nights. It has been dark for years. Aigerim Nurlanova wants to put it back into service as a signal for the shuttles of {{colonia}} coming down onto the landing pads, and she takes Pietro Sartori with her to study the circuit of the lantern. It is a simple circuit, and for that reason an instructive one: a 400 V supply, a 100 kΩ resistor, a 22 µF capacitor and a gas discharge lamp, which stays dark until the voltage across it reaches 300 V, then suddenly lights up, discharges the capacitor in a flash and goes out again.

## The capacitor that charges {#carica}

When the circuit is switched on the capacitor is discharged. Applying the loop rule to the circuit formed by the supply, the resistor and the capacitor, the voltage $V$ of the supply must at every instant equal the sum of the drop across the resistor, $Ri$, and the voltage of the capacitor, $q/C$. With $i = \mathrm{d}q/\mathrm{d}t$:

$$V - R\frac{\mathrm{d}q}{\mathrm{d}t} - \frac{q}{C} = 0.$$

It is a differential equation: the rate at which the charge grows depends on the charge already there. At the beginning the capacitor is empty, all the voltage falls across the resistor and the current is at its greatest, $V/R$. As the charge grows, the voltage of the capacitor opposes that of the supply, the current falls and the charge grows more and more slowly. The solution is

$$q(t) = CV\left(1 - e^{-t/RC}\right), \qquad i(t) = \frac{V}{R}\,e^{-t/RC}.$$

The product $\tau = RC$ has the dimensions of a time and is called the time constant. After a time $\tau$ the capacitor has reached about 63% of its final charge, after $3\tau$ 95%, after $5\tau$ more than 99%; in theory it never quite gets there.

## The rhythm of the flash {#ritmo}

In the lighthouse $\tau = 10^5\ \Omega \cdot 2.2 \times 10^{-5}$ F $= 2.2$ s. The voltage of the capacitor grows as $V_C = V(1 - e^{-t/\tau})$, and the lamp lights when $V_C$ reaches 300 V, three quarters of the 400 V of the supply. We only have to solve for $t$:

$$1 - e^{-t/\tau} = \frac34 \quad\Longrightarrow\quad t = \tau \ln 4 \approx 3.0\ \text{s}.$$

After the flash the lamp goes out when the voltage has fallen to about 50 V, and charging starts again from there; the real rhythm is therefore a little faster, $\tau\ln(350/100) \approx 2.8$ s between one flash and the next. At each flash the capacitor releases into the lamp the energy $\frac12C(300^2 - 50^2) \approx 1$ J in a few microseconds, with an instantaneous power of hundreds of kilowatts. To change the rhythm Aigerim can change the resistance: if it is doubled, the lighthouse flashes half as often.

## Half the energy {#meta}

Aigerim puts to Pietro a question that seems simple: how much energy does the supply provide to charge the capacitor, and where does it end up? The supply pushes the final charge $Q = CV$ at the constant voltage $V$, and so it provides the energy $QV = CV^2$. In the charged capacitor there remains $\frac12CV^2$. The other half has been dissipated in the resistor by the Joule effect.

The result can be checked with the integral of the dissipated power, $Ri^2$, over the duration of the charging:

$$\int_0^\infty R\left(\frac{V}{R}\right)^2 e^{-2t/RC}\,\mathrm{d}t = \frac{V^2}{R}\cdot\frac{RC}{2} = \frac12 CV^2.$$

The resistance has disappeared from the result. A large resistor lets a small current through for a long time, a small one a large current for a short time, and the energy dissipated is always the same: charging a capacitor from a constant-voltage source through a resistor always costs half the energy. To reduce the loss, circuits that have to charge large capacitors, like those of supercapacitor banks, raise the voltage of the source little by little, following that of the capacitor.

When the capacitor discharges through a resistor, with no supply, the charge falls as $q(t) = Q_0\,e^{-t/RC}$ and all the stored energy ends up in the resistor. In the lighthouse the discharge takes place in the lamp, in a few microseconds, because the lit gas has a very small resistance.

::: esercizio The energy of the supply [medio]
How much energy does the supply of the lighthouse provide to bring the 22 µF capacitor from zero to 300 V, and how much of it is dissipated in the resistor?
>>> soluzione
The final charge is $Q = 22 \times 10^{-6} \cdot 300 = 6.6$ mC, brought to 400 V: the supply provides $6.6 \times 10^{-3} \cdot 400 \approx 2.6$ J. In the capacitor there remain $\frac12 \cdot 22 \times 10^{-6} \cdot 300^2 \approx 1.0$ J, and in the resistor about 1.6 J are dissipated.
:::

## The voltage that does not jump {#continuita}

Pietro notices something: the current of the circuit jumps from zero to $V/R$ at the instant of switching on, while the voltage of the capacitor starts from zero and grows gradually. It is a general property. The voltage of a capacitor is $q/C$, and the charge can change only if a current arrives: an instantaneous change would require an infinite current. The voltage of a capacitor, then, varies continuously.

Behind this there is the conservation of charge at every point. The charge contained in a volume can change only if a current crosses the surface that encloses it, and in local form the rule is the [continuity equation](unit:physics-23#s-7-4):

$$\frac{\partial\rho}{\partial t} + \nabla \cdot \vec J = 0.$$

A closed surface wrapped around one plate of the capacitor is crossed by the current of the wire, while in the empty space between the plates no charge passes, and the charge of the plate grows in proportion to the incoming current. James Clerk Maxwell understood that, to keep the laws of the field consistent with this equation, there had to be something between the plates that behaved like a current, linked to the growing electric field. The path will come back to it with induction and waves.

## The coil {#bobina}

The lamp of the lighthouse is connected to the capacitor by a relay, a switch operated by an electromagnet. The coil of the relay is an inductor: a wire wound in many turns, which opposes changes in the current passing through it with a voltage

$$V_L = L\,\frac{\mathrm{d}i}{\mathrm{d}t},$$

where $L$ is the inductance, measured in henries. The physical reason, the magnetic field of the coil that changes and induces a voltage in its own turns, will be the subject of [induction](unit:physics-24). Here the rule is enough.

When the coil, with resistance $R$, is connected to a voltage $V$, the loop rule gives $L\,\mathrm{d}i/\mathrm{d}t + Ri = V$, and the current grows as

$$i(t) = \frac{V}{R}\left(1 - e^{-tR/L}\right),$$

with a time constant $\tau = L/R$. For the coil of the relay, with $L = 0.5$ H and $R = 100$ Ω, $\tau = 5$ ms. The roles of the two components are reversed: in the capacitor it is the voltage that cannot jump, in the coil the current. If the circuit of a coil carrying a current is opened abruptly, the current tries to go on, and across the opening switch there appears a very high voltage that can strike a spark. For this reason the relay of the lighthouse has a diode in parallel with the coil, which offers the current a gradual way out.

## The RLC circuit {#rlc}

The lighthouse also has a radio transmitter that announces its position to the shuttles. At the heart of its tuning circuit there are a resistor, a coil and a capacitor in series, fed by an alternating voltage of angular frequency $\omega$. With alternating current the coil and the capacitor oppose the current to a degree that depends on the frequency: the coil with a reactance $\omega L$, which grows with frequency, the capacitor with a reactance $1/\omega C$, which falls. The two reactances have opposite effects, and the overall opposition of the circuit, the impedance, is

$$Z = \sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2}.$$

The amplitude of the current is $V/Z$. At the frequency at which the two reactances are equal,

$$\omega_0 = \frac{1}{\sqrt{LC}},$$

the impedance is reduced to the resistance alone and the current is greatest: this is resonance. A circuit with $L = 0.1$ H, $C = 10$ µF and $R = 10$ Ω resonates at $\omega_0 = 1000$ rad/s, about 159 Hz; at 50 Hz its impedance is almost 290 Ω. The smaller the resistance, the narrower the resonance, and the ratio $Q = \omega_0L/R$, called the quality factor, measures how narrow. At resonance the energy passes back and forth between the electric field of the capacitor and the magnetic field of the coil, as the energy of a pendulum passes between height and speed, and the resistor takes a small part of it away at each cycle. A circuit with a high quality factor oscillates for a long time after an impulse, like a pendulum with little friction, and responds strongly only to voltages whose frequency is close to its own: it is the principle by which a radio picks out one station among a thousand.

To tune the transmitter to the frequency of 120 MHz used for communications with the shuttles, with a coil of 0.1 µH, a capacitor of about 18 pF is needed.

## Summary {#riassunto}

A capacitor that charges through a resistor follows an exponential with time constant $RC$, and its voltage varies continuously; the rule comes from the continuity equation, which expresses the local conservation of charge. A coil opposes changes of current with the voltage $L\,\mathrm{d}i/\mathrm{d}t$, and in an RL circuit the current grows with time constant $L/R$; in the coil it is the current that varies continuously. In an RLC circuit fed with alternating current the impedance depends on the frequency, and at the frequency $1/\sqrt{LC}$ it is reduced to the resistance: this is resonance, the narrower the smaller the resistance.

## Check questions {#controllo}

::: esercizio The time constant [base]
What is the time constant of a circuit with a 47 kΩ resistor and a 10 µF capacitor, and after how long is the capacitor charged to 95%?
>>> soluzione
$\tau = 0.47$ s; 95% is reached after about $3\tau \approx 1.4$ s.
:::

::: esercizio The slower flash [medio]
What resistance is needed in the lighthouse for the first flash to come after 6.0 s, with the same capacitor and the same threshold?
>>> soluzione
$t = RC\ln 4$, so $R = 6.0/(22 \times 10^{-6} \cdot 1.386) \approx 197$ kΩ, about double.
:::

::: esercizio Resonance [medio]
An RLC circuit has $L = 25$ mH and $C = 1.0$ µF. At what frequency does it resonate?
>>> soluzione
$\omega_0 = 1/\sqrt{2.5 \times 10^{-8}} \approx 6.3 \times 10^3$ rad/s, that is about 1.0 kHz.
:::

::: esercizio The current of the coil [avanzato]
A coil with $L = 2.0$ H and $R = 40$ Ω is connected to 12 V. What is the current after 50 ms?
>>> soluzione
$\tau = L/R = 50$ ms, and $i = (12/40)(1 - e^{-1}) \approx 0.30 \cdot 0.63 \approx 0.19$ A.
:::
