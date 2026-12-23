---
id: m01
titolo: The current of the village
sottotitolo: Field chapter in the command node, where the instruments show the energy arriving from the reactor and from the solar fields, on electric current and current density, on the very slow drift velocity of electrons, on Ohm’s law, on resistivity and its dependence on temperature, on power and on the Joule effect
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: electric current and current density; drift velocity; Ohm's law and resistance; resistivity and its dependence on temperature; power and Joule effect
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Current and the local conservation of charge”, “Resistance and resistivity” and “Power and the Joule effect”
c-rc: 1.68*(1+0.0039*(Tc-20))
c-rp: 100*(1-rc/1.68)
---
## The command node {#nodo}

The command node of {{colonia}} is a circular room beneath the regolith, its walls covered with screens. One of them shows the diagram of the grid: on the left the reactor, among the rock chimneys a few kilometres from the village, and the solar fields spread over the plain; on the right the living modules, the greenhouses, the regolith plant. Along the lines that connect them run numbers that change all the time. Aigerim Nurlanova, the grid operator, reads them as a doctor reads a pulse, and on Pietro Sartori’s first day at the node she asks him to guess what they measure.

Pietro already knows voltage, the potential difference that pushes charges. The columns next to the voltages are marked with the letter A, ampere, and measure another quantity: how much charge crosses each line in one second.

## Current {#corrente}

The electric current through a surface, for example the cross-section of a wire, is the quantity of charge that crosses it per unit time:

$$I = \frac{\Delta Q}{\Delta t}.$$

It is measured in amperes: one ampere is one coulomb per second. The main line of the village, which at that moment is carrying 40 amperes, sees 40 coulombs pass every second, that is about $2.5 \times 10^{20}$ electrons. By convention the direction of the current is that in which positive charges would move. In metals it is the electrons, negative, that move, the opposite way; for almost all calculations the result is the same, and the convention, born before the discovery of the electron, has remained.

A current requires a closed circuit. Charge is conserved, and the charge that leaves one terminal of a generator must come back in at the other after travelling round the circuit; where the circuit is broken, the current stops.

## Current density {#densita}

The same current can pass through a thin wire or a thick bar. To describe how the current is distributed in the material we use the current density $\vec J$, a vector directed like the motion of the positive charges and with a magnitude equal to the current per unit of perpendicular area. In a uniform wire $J = I/A$. A wire of one square millimetre carrying one ampere has a current density of a million amperes per square metre.

Current density is linked to the motion of the charges. If in a material there are $n$ carriers of charge $q$ per unit volume, and they move on average with velocity $\vec v_d$, then

$$\vec J = nq\,\vec v_d.$$

## The slowness of electrons {#deriva}

The velocity $\vec v_d$ is called the drift velocity. In copper each atom gives up about one free electron, and the conduction electrons are about $8.5 \times 10^{28}$ per cubic metre. For the wire of one square millimetre with one ampere,

$$v_d = \frac{J}{ne} = \frac{10^6}{8.5 \times 10^{28} \cdot 1.602 \times 10^{-19}}\ \text{m/s} \approx 7 \times 10^{-5}\ \text{m/s},$$

less than a tenth of a millimetre per second. Pietro is incredulous: when he switches on a light, the lamp shines at once. The explanation is that the wire is already full of electrons from one end to the other. When the circuit is closed, the electric field is set up along the whole wire almost at the speed of light, and all the electrons begin to drift together, like the water of a pipe that is already full, which comes out of the tap as soon as the valve is opened. Each electron, meanwhile, darts about in all directions at enormous speeds, and the drift is only a small average displacement superimposed on that disordered motion.

## Ohm’s law {#ohm}

For many materials, at constant temperature, the current is proportional to the potential difference applied. The ratio between the two is the resistance:

$$R = \frac{V}{I}, \qquad V = RI.$$

Resistance is measured in ohms, one volt per ampere. A conductor for which $R$ stays the same as the voltage changes is called ohmic, and the proportionality between voltage and current is Ohm’s law. It is a law of materials, valid for metals and many other conductors in ordinary conditions; an incandescent bulb, a diode or a gas tube break it, each in its own way.

In local form Ohm’s law links the current density to the electric field in the material, $\vec J = \sigma\vec E$, where $\sigma$ is the conductivity.

## Resistivity {#resistivita}

The resistance of a wire depends on the material and on the shape. A wire twice as long offers twice the resistance, because it is like two wires in a row; a wire with twice the cross-section offers half the resistance, because it is like two wires side by side. For a uniform wire of length $L$ and cross-section $A$

$$R = \rho\,\frac{L}{A},$$

where the [resistivity](unit:physics-23#g-resistivita) $\rho = 1/\sigma$ characterises the material. Copper, at 20 degrees, has $\rho \approx 1.68 \times 10^{-8}$ Ω·m, aluminium about $2.65 \times 10^{-8}$ Ω·m, glass and plastics values billions of billions of times greater. A copper wire ten metres long with a cross-section of 1.5 mm² has a resistance of about a tenth of an ohm.

In metals the resistivity grows with temperature, because the lattice of atoms vibrates more and hinders the motion of the electrons more. Over a moderate range

$$\rho(T) \approx \rho_0\,[1 + \alpha\,(T - T_0)],$$

with $\alpha \approx 0.0039$ per degree for copper. At the mean temperature of the planet, {{Tc|0}} degrees, the resistivity of copper goes down to about {{rc|2}} × 10⁻⁸ Ω·m, {{rp|0}}% less than at 20 degrees. The cold of the planet, hostile in almost everything, at least helps the outdoor cables.

## Ammeters and voltmeters {#strumenti}

Aigerim shows Pietro how the two quantities are measured on the test bench of the node. To measure the current in a branch it has to pass through the instrument: the ammeter is inserted in series, by opening the circuit and closing it again through its terminals. For the measurement to disturb little, its internal resistance must be very small, and an ammeter connected by mistake straight across a generator short-circuits it, with a current that blows the fuse of the instrument. To measure a voltage, on the other hand, the voltmeter is connected to the two points whose potential difference is wanted, without opening the circuit: it is in parallel with the component. Its internal resistance must be very large, so that it takes a negligible current from the circuit.

Pietro checks Ohm’s law on a resistor of the bench: with 6.0 V across it the ammeter reads 0.25 A, with 12.0 V 0.50 A, with 18.0 V 0.75 A. The ratio between voltage and current stays 24 Ω in all three measurements, and the resistor is ohmic. When he repeats the test with the bulb of an old torch, the ratio grows noticeably with the voltage: the filament heats up, and its resistance increases.

::: esercizio The wrong instrument [base]
Why does a voltmeter inserted by mistake in series in a circuit almost put out the bulb that is in it?
>>> soluzione
Its internal resistance, which is very large, is added to that of the circuit and reduces the current to minute values; the voltmeter then measures almost the whole voltage of the generator.
:::

## Power and the Joule effect {#joule}

A charge $\Delta Q$ that passes through a component with the voltage $V$ across it gives up to it the energy $V\,\Delta Q$. Dividing by the time we obtain the power:

$$P = VI.$$

In the command node the main line carries 40 A at 400 V: the village is receiving 16 kilowatts. In a resistor all the energy given up by the charges becomes internal energy of the material, which heats up. This is the Joule effect, and with Ohm’s law the power can also be written

$$P = RI^2 = \frac{V^2}{R}.$$

In heaters, in kettles and in the wires that warm the pressurised suits the Joule effect is the purpose; in cables it is a loss, which grows with the square of the current. This is why Aigerim keeps an eye on the column of currents more than on that of voltages: a line that carries twice the current heats up four times as much.

## The heated suits {#tute}

Pietro asks how much the heating of a suit consumes. The circuit of a suit is fed at 24 V by a battery on the back, and the heating wires sewn into the padding have a total resistance of 12 Ω. The current is $24/12 = 2$ A, the power $24 \cdot 2 = 48$ W. In a shift of six hours the suit consumes about 1 MJ, a little less than 0.3 kWh: an energy that the battery must contain in addition to that for the ventilation and the radio. At {{Tc|0}} degrees, with thin air that carries away little heat by convection, those 48 watts are enough to keep hands and feet warm, which are the most exposed points.

## Summary {#riassunto}

Current is the charge that crosses a section per unit time and is measured in amperes; current density is the current per unit area and is $nqv_d$. The electrons in a wire drift at minute speeds, fractions of a millimetre per second, while the signal propagates almost at the speed of light. For ohmic conductors the voltage is proportional to the current, $V = RI$, and the resistance of a wire is $\rho L/A$; the resistivity of metals grows with temperature. The power given up to a component is $VI$, and in a resistor it becomes heat with the power $RI^2$.

## Check questions {#controllo}

::: esercizio The charge of one hour [base]
How much charge passes in one hour in a wire that carries 2.5 A?
>>> soluzione
$Q = It = 2.5 \cdot 3600 = 9000$ C.
:::

::: esercizio The longer wire [base]
A wire has a resistance of 4 Ω. What is the resistance of a wire of the same material three times as long and with twice the cross-section?
>>> soluzione
$R = 4 \cdot 3/2 = 6$ Ω.
:::

::: esercizio The drift in the thick wire [medio]
With the same current of one ampere, what drift velocity do the electrons have in a copper wire of 4 mm²?
>>> soluzione
The current density is a quarter, and so is the drift velocity: about $1.8 \times 10^{-5}$ m/s.
:::

::: esercizio The heater at half voltage [medio]
A 2000 W heater for 230 V is fed, by mistake, at 115 V. What power does it develop, assuming a constant resistance?
>>> soluzione
$P = V^2/R$: halving the voltage reduces the power to a quarter, 500 W.
:::
