---
id: m05
titolo: Two sheets of aluminium
sottotitolo: Experiment on the bench of the greenhouses, where two sheets of kitchen foil and a pile of transparent films become a parallel-plate capacitor, to check that the capacitance grows with the area and falls with the distance and to measure the relative permittivity of the plastic
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre
concetti: parallel-plate capacitor; capacity; dielectrics and dielectric constant; polarisation and displacement field; capacitors in series and in parallel
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraph “Potential, conductors, capacitance and dielectrics”; the measured values are invented
---
## The bench in the greenhouses {#bancone}

The Isse greenhouses are sealed sheds where the colony’s crops grow under lamps, at one bar and at a controlled temperature. On the tool bench, among pots and sacks of growing medium, Elisa Lombardi has laid out two sheets of kitchen foil, each 20 by 30 centimetres, a pile of transparent polyester films a tenth of a millimetre thick, a heavy glass plate and a multimeter that has the measurement of capacitance among its functions. She wants to check the formula of the parallel-plate capacitor with materials that anyone in the colony can obtain.

## The set-up {#montaggio}

Elisa lays one sheet of foil on the bench, covers it with a film, places the second sheet on top, shifted by a few centimetres so that the protruding flaps serve as contacts, and presses everything with the glass plate. The facing plates occupy an area of 20 by 30 centimetres, that is $A = 0.060$ m². With the probes of the multimeter on the two flaps she reads the capacitance. Then she adds a second film, a third, up to five, measuring each time.

The multimeter measures the capacitance by charging the capacitor with a small known current and timing how long the voltage takes to rise by a fixed amount: with $C = Q/V$ and $Q = It$ the sum is immediate. The voltages involved are a few volts, and the experiment is safe.

## The measurements {#misure}

| Films | Thickness (mm) | Capacitance (nF) |
|---|---|---|
| 1 | 0.10 | 15.0 |
| 2 | 0.20 | 7.6 |
| 3 | 0.30 | 5.1 |
| 4 | 0.40 | 3.9 |
| 5 | 0.50 | 3.1 |

At first sight the capacitance is inversely proportional to the thickness: doubling the films halves it, multiplying them by five reduces it to about a fifth. To check this better Elisa plots the capacitance against the inverse of the number of films. The points fall almost on a straight line, with a slope of about 14.8 nF and an intercept of about 0.16 nF.

The intercept is the capacitance that would remain with an infinite thickness: it is the stray capacitance of the probes and of the protruding flaps, which act as a small capacitor too. It is in parallel with that of the plates, and it is added to it in every measurement.

## The relative permittivity {#costante}

For a single film, the formula of the parallel-plate capacitor gives

$$C = \varepsilon_r \varepsilon_0 \frac{A}{d} = \varepsilon_r \cdot \frac{8.854 \times 10^{-12} \cdot 0.060}{1.0 \times 10^{-4}}\ \text{F} = \varepsilon_r \cdot 5.31\ \text{nF}.$$

Comparing it with the slope of the line, 14.8 nF, we obtain

$$\varepsilon_r \approx \frac{14.8}{5.31} \approx 2.8.$$

The tables give polyester a relative permittivity of about 3.2. The measured value is lower, and Elisa looks for the reason. Sheets of kitchen foil are crumpled, and between the metal and the film very thin layers of air remain. Each layer of air is a capacitor in series with the plastic one, with a relative permittivity almost equal to one: the overall capacitance goes down. A total layer of air of about five thousandths of a millimetre, twenty times thinner than the film, would be enough to explain the difference. To check this Elisa repeats the first measurement while pressing on the glass with all her weight: the capacitance rises to 15.9 nF, and the apparent relative permittivity comes close to 3.

## The area {#area}

In the second series of measurements Elisa keeps two films between the plates and slides the upper sheet, reducing the facing part:

| Facing area | Capacitance (nF) |
|---|---|
| whole | 7.6 |
| three quarters | 5.7 |
| half | 3.8 |
| one quarter | 2.0 |

This time the capacitance is proportional to the area, with the same small intercept of about 0.1 nF. The parts of the sheets that do not overlap contribute very little, because the field between the plates is concentrated where they face each other.

## What the plastic does {#plastica}

Elisa finally tries replacing the film with a sheet of paper of the same thickness and then with a sheet of paper that has been wetted and wrung out. The dry paper gives a capacitance similar to that of the plastic; the damp one a much higher, unstable capacitance, which falls as the paper dries under the lamps. Water has a relative permittivity of about 80 at room temperature, and its molecules, which have a permanent dipole, orient themselves in the field and reduce it a great deal. Damp paper, however, also lets a little current through, and the multimeter partly mistakes it for capacitance: an insulator that conducts is a poor dielectric.

## A Leyden jar in a tub {#barattolo}

Before putting the sheets away, Elisa tries to build a Leyden jar like those of the eighteenth century. She takes a plastic tub with walls two millimetres thick, four centimetres in radius, and lines it inside and outside with foil up to a height of ten centimetres, bottom included. The two linings are the plates, the wall the dielectric. The facing area is about that of the cylinder plus the bottom, $2\pi rh + \pi r^2 \approx 0.030$ m², and with the relative permittivity of polypropylene, about 2.3, the formula of the parallel-plate capacitor gives

$$C \approx \frac{2.3 \cdot 8.85 \times 10^{-12} \cdot 0.030}{0.0020}\ \text{F} \approx 0.31\ \text{nF}.$$

The multimeter reads 0.29 nF. The flat formula works because the thickness of the wall is much smaller than the radius of the tub, and the curvature counts for little. Charged to ten thousand volts with a small friction generator, the jar would carry about three microcoulombs and about fifteen millijoules: enough for a sharp shock, like those that frightened Kleist and Musschenbroek, and too little to do serious harm.

::: esercizio The thinner wall [base]
If Elisa used an identical tub with walls of 1 mm, how would the capacitance and the energy at the same voltage change?
>>> soluzione
The capacitance doubles, to about 0.6 nF, and the energy $\frac12CV^2$ doubles as well; the thinner wall, however, would withstand only half the maximum voltage.
:::

## Summary {#riassunto}

Two sheets of foil separated by plastic films form a parallel-plate capacitor whose capacitance, measured with a multimeter, turns out inversely proportional to the thickness and proportional to the facing area, apart from a small stray capacitance in parallel. The slope of the line of capacitance against the inverse of the thickness gives the relative permittivity of the plastic, a little lower than the value in the tables because of the layers of air in series between metal and film.

## Check questions {#controllo}

::: esercizio Six films [base]
What capacitance do we expect with six films, using the slope and the intercept found?
>>> soluzione
$C \approx 14.8/6 + 0.16 \approx 2.6$ nF.
:::

::: esercizio The layer of air [medio]
With a film of 0.10 mm of permittivity 3.2 and a total layer of air of 0.005 mm, what apparent relative permittivity do we obtain if we use the thickness of the film alone in the formula?
>>> soluzione
The two layers are capacitors in series, and the equivalent thickness of vacuum is $0.10/3.2 + 0.005 \approx 0.036$ mm. The apparent permittivity is $0.10/0.036 \approx 2.8$, the value measured by Elisa.
:::

::: esercizio The stray capacitance [medio]
Why is the stray capacitance of the probes added to that of the plates, instead of combining by the series rule?
>>> soluzione
The probes and the flaps are connected to the same two terminals as the plates and are at the same voltage: they are a capacitor in parallel, and capacitances in parallel add up.
:::
