---
id: m15
titolo: The capacitor of the cell
sottotitolo: Bridge between electric potential and biology, told in the abandoned greenhouses where a botanist measured the potentials of leaves, on the membrane of every cell as an extremely thin capacitor, on the few ions that are enough to charge it, on the enormous field that crosses it and on the defibrillator that discharges a capacitor through the heart
tipo: ponte
livello: approfondisci
minuti: 40
luogo: sito:serre-abbandonate
concetti: capacity; parallel-plate capacitor; potential and potential difference; dielectrics and dielectric constant; energy of the capacitor; field as the gradient of the potential
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraphs “Potential, conductors, capacitance and dielectrics” and “Energy stored in a capacitor”; for the values of membrane potentials and of the energy of defibrillators, current reviews of physiology and emergency cardiology
---
## The botanist’s bench {#botanico}

The Lopa greenhouses were abandoned when the colony built larger ones near the city. Among the empty beds there remains the laboratory of a botanist of the first generation, with an amplifier for microelectrodes, a glass pipette drawn out to a tip of fractions of a micrometre and a notebook of measurements on the leaves of the Earth plants grown at the time. Leena Virtanen, the colony’s doctor, takes Elisa Lombardi there to recover the amplifier, which she will need in the infirmary. In front of the notebook, she explains to her that every living cell carries a charged capacitor.

## The membrane as a capacitor {#membrana}

Every cell is enclosed by a membrane made of a double layer of lipids, molecules with a head that loves water and two oily tails that avoid it. The tails face each other and form an insulating film a few nanometres thick, with a relative permittivity of about 2, like an oil. Inside and outside there is salt water, a conductor. The membrane is therefore a parallel-plate capacitor: two conducting plates, the cytoplasm and the external liquid, separated by an extremely thin dielectric.

With a dielectric about two and a half nanometres thick and a relative permittivity of 2.1, the formula of the parallel-plate capacitor gives

$$\frac{C}{A} = \frac{\varepsilon_r\varepsilon_0}{d} \approx \frac{2.1 \cdot 8.85 \times 10^{-12}}{2.5 \times 10^{-9}}\ \text{F/m}^2 \approx 7 \times 10^{-3}\ \text{F/m}^2,$$

that is, about 0.7 microfarads per square centimetre. Measurements on the most varied cells, from squid neurons to muscle cells, give a value very close to one microfarad per square centimetre. For such a thin capacitor it is an enormous capacitance: one square centimetre of membrane is worth as much as two plates of one square metre held in a vacuum less than nine micrometres apart.

## The resting potential {#riposo}

A nerve cell at rest has its inside at a potential about 70 millivolts lower than the outside. The difference comes from ions: molecular pumps push sodium ions out and potassium ions in, and the membrane lets potassium leak through more easily, which tends to leave and carries away positive charge. In plant cells the main mechanism is a proton pump, and the potential is more negative, often between $-120$ and $-200$ millivolts.

Seventy millivolts seem very little, but the membrane is extremely thin. Over a thickness of about five nanometres, counting the heads of the lipids too, the field is

$$E \approx \frac{0.07\ \text{V}}{5 \times 10^{-9}\ \text{m}} \approx 1.4 \times 10^7\ \text{V/m},$$

more than four times the field that makes sparks jump in the air of Earth. Many proteins of the membrane, the ion channels, have charged parts that feel this field and change shape when the potential changes, opening or closing a passage for the ions.

## How many ions are needed {#ioni}

To charge a capacitor to a voltage $V$ the charge $Q = CV$ is needed. For one square metre of membrane at 70 mV,

$$\frac{Q}{A} = 10^{-2}\ \text{F/m}^2 \cdot 0.07\ \text{V} = 7 \times 10^{-4}\ \text{C/m}^2,$$

that is about 4400 monovalent ions for every square micrometre. A spherical cell twenty micrometres in diameter has a surface of about 1300 square micrometres, and a little more than five million excess ions on one side of the membrane are enough to bring it to 70 mV. They seem many, but the same cell contains about $3.5 \times 10^{11}$ potassium ions. The charge that sets up the resting potential therefore corresponds to less than two hundred-thousandths of the ions present: the cytoplasm stays neutral at every point, apart from a very thin layer against the membrane.

The same smallness explains the speed of nerve signals. During an action potential the potential of the membrane goes in less than a millisecond from $-70$ to about $+30$ millivolts, and for this it is enough that a minute fraction of the external sodium ions crosses the membrane. The concentration of the ions hardly changes, and the cell can repeat the signal hundreds of times before the pumps have to catch up.

## The energy of a cell {#energia}

The cell of twenty micrometres has a capacitance $C \approx 10^{-2}\ \text{F/m}^2 \cdot 1.3 \times 10^{-9}\ \text{m}^2 \approx 1.3 \times 10^{-11}$ F, and at 70 mV it would store an energy

$$U = \tfrac12 CV^2 \approx 3 \times 10^{-14}\ \text{J}.$$

It is a minute energy, and yet the membrane potential governs the transport of nutrients, the contraction of muscles and the working of every nerve. The pumps that maintain it consume a considerable part of the energy of an organism, in the human brain a significant fraction of its total consumption.

## The defibrillator {#defibrillatore}

In the infirmary of {{colonia}} Leena keeps a defibrillator. When the heart goes into ventricular fibrillation, its cells contract in a disordered way and the blood stops circulating. The defibrillator applies a discharge that brings a large part of the cells of the heart to the excited state at the same time; after the discharge the cells start again together, and the heart’s natural pacemaker can take back control.

The core of the device is a capacitor. A modern defibrillator charges it to about 2000 volts and releases, with a waveform in two phases, an energy between 120 and 200 joules, up to 360 in models that increase the energy at each discharge. With 200 J at 2000 V the capacitance needed is

$$C = \frac{2U}{V^2} = \frac{400}{4 \times 10^6}\ \text{F} = 100\ \mu\text{F}.$$

The body, between the two pads, has a resistance of a few tens of ohms, and the peak current is of the order of twenty amperes for about ten milliseconds. Leena insists on one point: the energy written on the dial is that of the capacitor, and the part that reaches the heart depends on the resistance of the chest, on the contact of the pads and on the path of the current.

## Measuring a cell {#misura}

The amplifier that Leena recovers from the botanist’s bench is used precisely to measure these potentials. The glass pipette, filled with a saline solution, is pushed through the membrane of a cell, and a second electrode stays in the external liquid: the voltmeter measures the potential difference between inside and outside. The problem is that the cell is a minute capacitor, and an ordinary voltmeter, in order to measure, lets through a small current that would discharge it. For this reason the amplifier has an input resistance of billions of ohms, which draws a current of picoamperes.

The pipette too is a capacitor: the solution inside it and the external liquid are separated by the thin glass wall of the tip. That capacitance, a few picofarads, adds to that of the cell and slows down the measurement of rapid changes in the potential. Amplifiers for microelectrodes have a circuit that compensates for the capacitance of the pipette, and the botanist’s notebook gives, beside each measurement, the setting of that circuit.

::: esercizio The current of the voltmeter [medio]
A voltmeter with an input resistance of 10 MΩ measures a cell of 13 pF. In how long would it discharge it?
>>> soluzione
The characteristic time is $RC = 10^7 \cdot 1.3 \times 10^{-11} \approx 1.3 \times 10^{-4}$ s, a fraction of a millisecond: the measurement would be distorted. With $10^{9}$ Ω or more the time rises to tens of milliseconds and beyond, while the pumps of the cell keep restoring the potential.
:::

## Summary {#riassunto}

The membrane of every cell is a parallel-plate capacitor with a lipid dielectric a few nanometres thick and a capacitance of about one microfarad per square centimetre. The resting potential, about $-70$ mV in neurons and often between $-120$ and $-200$ mV in plants, produces in the membrane a field of more than ten million volts per metre. To charge the membrane a minute fraction of the ions of the cell is enough, and the potential can change rapidly without altering the concentrations. The defibrillator discharges through the chest a capacitor of about one hundred microfarads charged to two thousand volts, with energies between 120 and 200 joules.

## Check questions {#controllo}

::: esercizio The smaller cell [base]
How many monovalent ions are needed to charge a cell 10 µm in diameter to 70 mV?
>>> soluzione
The surface is a quarter of that of the 20 µm cell, about 310 µm²; with 4400 ions per µm², about $1.4 \times 10^6$ ions are needed.
:::

::: esercizio The field in the plant membrane [base]
What field crosses a membrane of 5 nm with a potential of $-180$ mV?
>>> soluzione
$E = 0.18/5 \times 10^{-9} = 3.6 \times 10^7$ V/m.
:::

::: esercizio The capacitor of the defibrillator [medio]
A defibrillator stores 150 J in a capacitor of 120 µF. To what voltage is it charged, and what charge does it carry?
>>> soluzione
$V = \sqrt{2U/C} = \sqrt{300/1.2 \times 10^{-4}} \approx 1600$ V; $Q = CV \approx 0.19$ C.
:::
