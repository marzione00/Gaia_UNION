---
id: m14
titolo: Where the ideal capacitor stops
sottotitolo: Limits of the model, discussed in the abandoned mine in front of the switchboard of an old winch, on the fields at the edges of the plates, on dielectrics that stop being linear, on the relative permittivity that changes with frequency, on the discharge that comes by chance, on the potential that loses its meaning when fields vary and on capacitors so small that they feel one electron at a time
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: parallel-plate capacitor; dielectrics and dielectric constant; polarisation and displacement field; dielectric strength and discharge in gases; work of the field and conservative force; capacity
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraph “Potential, conductors, capacitance and dielectrics”
---
## The switchboard of the winch {#quadro}

The Arar mine was abandoned when the vein of ore ran out, and its main winch has stood still ever since, with its switchboard open. Nkechi Eze takes Elisa Lombardi there to recover some components, and shows her a board of ceramic capacitors, small sand-coloured blocks. Many have a measured capacitance very different from the one printed on the casing. None is faulty. The formula $C = \varepsilon_r\varepsilon_0 A/d$ describes an ideal capacitor, and real capacitors depart from it in many ways, each with its own domain of validity.

## The edges of the plates {#bordi}

The formula of the parallel-plate capacitor assumes that the field is uniform between the plates and zero outside. Near the edges, though, the field lines bend outwards, and part of the field occupies the space beyond the plates. If the distance between the plates is much smaller than their size, the effect is small; if it is comparable, the real capacitance exceeds the calculated one, because the fringe field adds a contribution.

For precision measurements William Thomson, later Lord Kelvin, invented the guard ring in the nineteenth century: a plate surrounded by a conducting ring separated from it by a thin gap and kept at the same potential. The field bends beneath the ring, while over the central part it stays uniform. By measuring only the charge of the central part we obtain a capacitor that obeys the ideal formula with great precision.

## Dielectrics that lose linearity {#linearita}

The relation $\vec D = \varepsilon_r\varepsilon_0\vec E$ assumes that the polarisation is proportional to the field. For air, glass and many plastics it is an excellent approximation up to fields close to breakdown. The ceramic capacitors of the winch use instead materials such as barium titanate, which have relative permittivities of thousands because their internal dipoles line up spontaneously in small regions of the crystal, and an external field can reorient whole regions. In such materials the polarisation follows the field in a way that is far from proportional: it grows rapidly with weak fields, then saturates, and it also depends on the history of the material, with a hysteresis loop.

Two practical consequences follow. The capacitance of a ceramic capacitor of this type falls when a direct voltage is applied to it, sometimes by more than half, because the dipoles already aligned by the field cannot contribute any further. And it changes a lot with temperature: barium titanate loses its special properties above a critical temperature a little over one hundred degrees. On a planet where the outside air is at {{Tc|0}} degrees, an exposed switchboard already works close to that limit, and the capacitances Elisa has measured bear the marks of it.

## The relative permittivity depends on frequency {#frequenza}

Water molecules have a permanent dipole and orient themselves in the field, and this explains the relative permittivity of about 80 at room temperature. Orienting themselves takes time, however: the molecules must turn among their neighbours. If the field reverses billions of times a second, as in microwaves, the molecules manage to follow it only in part, and the relative permittivity falls; the delay dissipates energy, and this is the principle of the microwave oven. At the frequencies of visible light, hundreds of thousands of billions of oscillations a second, only the electrons contribute, and the relative permittivity of water goes down to about 1.8, the square of its refractive index. A single number, $\varepsilon_r$, describes a material well only for slow fields.

## Discharge is a random event {#caso}

Dielectric strength looks like a sharp threshold: below a certain field the insulator holds, above it is punctured. In reality discharge requires a first free electron to be in the right place at the right moment, and its appearance is random. Repeating the same test many times gives a distribution of discharge voltages, and the voltage that an insulator withstands for a second is greater than the one it withstands for a year. Other things count too: the area of the electrodes, richer in defects the larger it is, the form of the voltage, direct, alternating or impulsive, and the age of the material. The notebook of the first expedition in fact gave medians of ten discharges, and the colony’s designers apply wide margins.

## Potential loses its meaning {#induzione}

The whole path on potential rests on one fact: the work of the electric field along a closed path is zero, because the field is produced by charges at rest. When fields change with time this fact no longer holds. A varying magnetic field produces an electric field whose lines close on themselves, and along a closed path its work differs from zero: this is the principle of generators and transformers, which the path will meet with [electromagnetic induction](unit:physics-24). In that situation the electrostatic potential is no longer enough: the voltage between two points depends on the path of the wire that connects them, and a voltmeter may show different values depending on how its cables are laid out. Potential becomes useful again, with some corrections, when the variations are slow compared with the time light takes to cross the circuit.

## One electron at a time {#elettrone}

Capacitance treats charge as a continuous quantity. For a microscopic capacitor the granular nature of charge becomes visible. A metal island of a few tens of nanometres can have a capacitance of the order of an attofarad, $10^{-18}$ F. Adding a single electron changes its potential by

$$\Delta V = \frac{e}{C} \approx \frac{1.6 \times 10^{-19}}{10^{-18}}\ \text{V} \approx 0.16\ \text{V},$$

and requires an energy $e^2/2C$ of about 80 meV, more than the typical thermal energy at room temperature, about 26 meV. Electrons enter the island one at a time, each only when the applied voltage is enough to pay for its entry. Single-electron transistors exploit this blockade, which at room temperature requires minute islands and becomes easier to observe in the cold. Below this scale the classical description of the capacitor gives way to quantum mechanics.

## Summary {#riassunto}

The formula of the parallel-plate capacitor neglects the fringe fields, which Kelvin’s guard ring makes it possible to eliminate. The linear relation between $\vec D$ and $\vec E$ fails in ferroelectric materials, whose capacitance depends on voltage, temperature and history. The relative permittivity depends on frequency, and that of water goes down from 80 to less than 2 in passing from slow fields to light. Discharge is a random event that depends on time, area and the form of the voltage. The electrostatic potential holds only for fields that do not change with time, or change slowly. For capacitors of one attofarad granular charge becomes visible, and the entry of an electron requires more than the thermal energy.

## Check questions {#controllo}

::: esercizio The larger island [medio]
A metal island has a capacitance of $10^{-16}$ F. By how much does its potential change when an electron enters, and is the blockade observed at room temperature?
>>> soluzione
$\Delta V = 1.6 \times 10^{-19}/10^{-16} = 1.6$ mV, and $e^2/2C \approx 0.8$ meV, much less than the 26 meV of thermal energy: at room temperature the blockade disappears, and strong cooling is needed.
:::

::: esercizio The guard ring [medio]
Why does a guard ring work only if it is kept at the same potential as the plate it surrounds?
>>> soluzione
If the potential were different, there would be a field between ring and plate, and the field above the central plate would be distorted near the gap; at the same potential the two surfaces form a single flat equipotential surface.
:::

::: esercizio The biased capacitor [avanzato]
A ceramic capacitor of 10 µF loses 60% of its capacitance under a direct voltage of 25 V. How much energy does it store at that voltage, and how much would it store if it stayed ideal?
>>> soluzione
Approximating with the effective capacitance of 4 µF, $\frac12 \cdot 4 \times 10^{-6} \cdot 625 \approx 1.3$ mJ; with 10 µF it would be 3.1 mJ. For a dielectric of this type the exact calculation requires the integral of $V\,\mathrm{d}Q$; the order of magnitude stays the one found.
:::
