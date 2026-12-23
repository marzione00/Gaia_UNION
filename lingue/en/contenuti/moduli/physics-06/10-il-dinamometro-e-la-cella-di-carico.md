---
id: m10
titolo: The dynamometer and the load cell
sottotitolo: How a force is measured, from Hooke’s spring to strain gauges glued to steel, with the instruments found in a workshop crate
tipo: strumento
livello: applica
minuti: 30
luogo: minore:attrezzatura
concetti: elastic force and Hooke's law; weight and mass; force as a vector and resultant; inertial mass
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraph “The forces you will meet most often”; R. Hooke, Lectures de Potentia Restitutiva, or of Spring (1678); history of the Salter company of Bilston and West Bromwich; E. E. Simmons and A. C. Ruge, patents on the bonded wire strain gauge (1938-1940); K. Hoffmann, An Introduction to Stress Analysis and Transducer Design using Strain Gauges, HBM
c-kd: 50/0.10
c-f2: 2*g
c-x2: 2*g/500*100
c-let: gRel
c-dr: 350*2*5e-4
c-vb: 10*2*5e-4/4*1000
---
## The crate of instruments {#cassa}

At the back of the workshop store of {{colonia}}, during an inventory, Yusuf Demir opened a crate of equipment that had arrived with the first settlers and had never been used. Inside there were two instruments for measuring forces, very different from each other: a spring dynamometer, a brass cylinder with a hook and a graduated scale, and a load cell, a small steel block with four electric wires coming out of one side. The first is read by eye, the second needs a circuit. Both measure the same quantity, and the comparison between the two tells three centuries of the history of measurement.

## The spring and Hooke’s law {#hooke}

The spring dynamometer is based on a law published by Robert Hooke in 1678, in his lectures on springs: the extension of a spring is proportional to the force that stretches it. In symbols, $F = k\,x$, where $x$ is the extension and $k$ the spring constant, measured in newtons per metre. Hooke had already announced the result two years earlier, hidden in a Latin anagram, according to a custom of the time for claiming priority without revealing the content.

The proportionality makes the instrument simple to build: the graduated scale has equally spaced marks, and it is enough to calibrate it at two points, zero and full scale. The dynamometer in the crate has a full scale of 50 N and a travel of 10 cm, so its spring has a constant of about {{kd|0}} N/m. When a mass of 2 kg is hung from the hook, the spring stretches until it balances the weight of the mass, about {{f2|1}} N on {{pianeta}}, and the extension is about {{x2|2}} cm.

Hooke’s law holds within a range. Beyond a certain extension the spring is permanently deformed and no longer returns to its initial length, and for this reason every dynamometer has a full scale that must not be exceeded. Even within the range, a spring used for a long time loses a little of its stiffness, and the calibration has to be repeated.

## The spring balance and the wrong planet {#pianeta}

The first spring balances made in Great Britain came from the shop of Richard Salter, a spring maker in Bilston, towards the end of the 1760s. Salter called them pocket steelyards, and the family firm, later moved to West Bromwich, made them for more than two centuries.

A spring balance measures a force, the weight, and shows a mass: the scale is calibrated by dividing the weight by the gravitational acceleration of the place of calibration. If the balance is calibrated on Earth and used on {{pianeta}}, where the gravitational acceleration is about {{gRel|3}} times that of the Earth, a mass of 1 kg stretches the spring like a mass of about {{let|3}} kg on Earth, and the balance shows that value. The error is of a few per cent, enough to matter in a laboratory. An equal-arm balance, which compares two masses in the same gravitational field, would instead give the correct reading on any planet. The dynamometer in the crate is graduated in newtons, and measures forces correctly everywhere; its indications in kilograms, printed on a second scale, are valid only on Earth.

## The strain gauge {#estensimetro}

The load cell works on a different principle. In 1856 William Thomson, the future Lord Kelvin, observed that the electrical resistance of a metal wire changes when the wire is stretched. Eighty years later, Edward Simmons at the California Institute of Technology, in 1936, and Arthur Ruge at the Massachusetts Institute of Technology, in 1938, had the idea of gluing a very thin wire to the surface of a piece of steel: when the steel deforms under a load, the wire deforms with it, and its resistance changes. This was the birth of the bonded wire strain gauge, which since the end of the 1950s has been almost completely replaced by an etched grid of metal foil.

The relation between strain and resistance is linear: $\Delta R / R = K\,\varepsilon$, where $\varepsilon$ is the relative deformation of the steel and $K$, the gauge factor, is about 2 for the most common metal alloys. The strains involved are tiny. With a 350-ohm gauge and a strain of five parts in ten thousand, the variation of resistance is about {{dr|2}} ohms, a tenth of a percentage point.

To measure such a small variation a Wheatstone bridge is used, a circuit of four resistances supplied by a constant voltage. At rest the bridge is balanced and its output is zero. When one of the resistances changes, a small voltage appears, proportional to the variation. With a supply of 10 volts and a single active gauge, the strain of the example produces about {{vb|1}} millivolts. In the load cell of the crate there are four gauges, glued at points where the steel lengthens and shortens, and the output is four times greater.

## The comparison {#confronto}

The spring dynamometer is robust, is read without a power supply and costs little, but its precision is limited to the reading of the scale, typically a hundredth of the full scale. The spring, moreover, stretches by several centimetres, and to measure a force the instrument has to move.

The load cell deforms by a fraction of a millimetre, and measures the force almost without moving: for this reason it is suited to weighing very large loads, from lorries to cranes, and to recording forces that change quickly, thousands of times a second. The force plates of biomechanics laboratories, which Hanna Kowalczyk uses to study the walk of her patients, are platforms mounted on load cells: they record the force that the foot exerts on the ground, instant by instant, and, by the third law, the force that the ground exerts on the foot.

## Exercises {#esercizi}

::: esercizio The calibration of the dynamometer [base]
The dynamometer in the crate has a constant of {{kd|0}} N/m. How much does the spring stretch with a load of 30 N? What mass, hung from it on {{pianeta}}, produces that extension?
>>> soluzione
$x = 30/500 = 0.06$ m, that is 6 cm. The mass is $30/{{g|2}} \approx 3.28$ kg.
:::

::: esercizio The smallest signal [medio]
The electronics connected to a bridge with a single active gauge, supplied at 10 V, distinguishes variations of 1 microvolt. What is the smallest measurable strain, with a gauge factor of 2?
>>> soluzione
The output is $V K \varepsilon / 4$. From $10 \times 2 \times \varepsilon / 4 = 10^{-6}$ we obtain $\varepsilon = 2 \times 10^{-7}$, two parts in ten million.
:::

::: esercizio Two dynamometers in series [medio]
Two identical dynamometers are hooked one below the other, and a mass of 2 kg is hung from the second. What do the two instruments show, neglecting their masses? And if they are hung side by side, holding the mass together?
>>> soluzione
In series, the tension is the same along the chain, and each one shows the whole weight, about {{f2|1}} N. In parallel, the two share the load, and each one shows about half of it.
:::
