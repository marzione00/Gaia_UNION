---
id: m20
titolo: Problems
sottotitolo: Seventeen problems on three levels, from the names of the passages to heating curves, from vapour pressure to the Clausius–Clapeyron equation, from mixtures of ice and water to phase diagrams, from carbon dioxide frost to Trouton’s rule, with the numbers of {{pianeta}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: states of matter and degree of order; evaporation and vapour pressure; Clausius-Clapeyron equation; boiling and external pressure; latent heat; heating and cooling curves; sublimation and deposition; state diagram of water; phase diagram of carbon dioxide; critical point and supercritical fluids; humidity and frost point; orders of magnitude
fonti: original problems written for this planet; data from W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535, and from D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004; Book of the galaxy, chapter “States of matter and transitions”, exercises
c-pmb: pBar*1000
---
## The data {#dati}

Gas constant $R = 8.314$ joules per mole per kelvin. Water: heat capacity of ice 2.05 kilojoules per kilogram per degree, of liquid water 4.18; latent heat of fusion 334 kilojoules per kilogram; of vaporisation 2257 at a hundred degrees; enthalpy of vaporisation 40.7 kilojoules per mole at a hundred degrees; enthalpy of sublimation of ice 51.1 kilojoules per mole. Vapour pressure of water: 2.34 kilopascals at 20 degrees, 2.63 at 22, 4.25 at 30. Carbon dioxide: enthalpy of sublimation 573 kilojoules per kilogram, density of dry ice 1560 kilograms per cubic metre, vapour pressure of the liquid at 25 degrees 64.3 bars, triple point $-56.6$ degrees and 5.18 bars, critical point 31.0 degrees and 73.8 bars. Air of {{pianeta}}: about {{pmb|0}} millibars and {{Tc|0}} degrees.

## How to tackle them {#metodo}

In problems about heat it is best to draw the heating curve first, marking the inclined stretches and the flat ones, and to calculate the heat of each stretch separately: heat capacity times mass times temperature jump in the inclined stretches, latent heat times mass in the flat ones. In mixing problems the heat given up by the hot body is equal to that absorbed by the cold one; it is best to check first whether all the ice melts, comparing the heat available with that needed for the melting.

In problems with the Clausius–Clapeyron equation the temperatures go in kelvins, and the enthalpy in joules per mole if $R$ is 8.314. The ratio of the pressures can be written in any unit, as long as it is the same above and below. A useful check: if the temperature rises, the vapour pressure must grow, and by a lot; if the result grows by little or decreases, a sign is wrong. In problems about phase diagrams it is best to place the given point with respect to the triple point and the critical point, before looking for the nearest line.

A last warning concerns the open air of {{pianeta}}. The diagrams describe pure substances at equilibrium, while in the open water is in contact with extremely dry air: a problem that asks whether water “can be liquid” asks you to read the diagram, one that asks how long it “stays liquid” asks you instead to compare the vapour pressure with the partial pressure of the vapour in the air.

## Basic level {#base}

::: esercizio The names of the passages [base]
Give the name of the change of state: ice becomes water; water vapour becomes frost; solid carbon dioxide becomes a gas; water becomes ice.
>>> soluzione
Melting; deposition; sublimation; freezing.
:::

::: esercizio Melting a bucket [base]
How much heat does it take to melt 2.5 kilograms of ice at zero degrees?
>>> soluzione
$2.5 \times 334 = 835$ kilojoules.
:::

::: esercizio From the ground to water [base]
How much heat does it take to turn a kilogram of ice at $-48$ degrees into water at zero degrees?
>>> soluzione
$1 \times 2.05 \times 48 \approx 98$ kilojoules to warm it, plus 334 to melt it: about 432 kilojoules.
:::

::: esercizio The volume of the bottle [base]
A closed bottle contains water and its vapour in equilibrium at 30 degrees. What is the pressure of the vapour? And if a bottle of twice the volume were used, with a little liquid water still at the bottom?
>>> soluzione
4.25 kilopascals in both cases: the vapour pressure depends only on the temperature.
:::

::: esercizio Boiling in the laboratory [base]
Why in the colony’s laboratory, at one bar, does water boil at about a hundred degrees, while in the open on {{pianeta}} it would boil at about nineteen?
>>> soluzione
A liquid boils when its vapour pressure equals the external pressure. The vapour pressure of water is one bar at about a hundred degrees and about {{pmb|0}} millibars at about nineteen.
:::

## Intermediate level {#medio}

::: esercizio The vapour pressure at 50 degrees [medio]
Starting from 2.34 kilopascals at 20 degrees, with an enthalpy of vaporisation of 43.0 kilojoules per mole, estimate the vapour pressure of water at 50 degrees.
>>> soluzione
$\ln(P_2/2.34) = (43{,}000/8.314)(1/293.15 - 1/323.15) \approx 1.638$: $P_2 \approx 2.34 \times 5.14 \approx 12.0$ kilopascals. The tabulated value is 12.35.
:::

::: esercizio The enthalpy of ethanol [medio]
Ethanol has a vapour pressure of 5.95 kilopascals at 20 degrees and boils at 78.3 degrees at 101.3 kilopascals. Calculate the average enthalpy of vaporisation.
>>> soluzione
$\Delta H = 8.314 \ln(101.3/5.95)/(1/293.15 - 1/351.45) \approx 8.314 \times 2.835/5.659\cdot10^{-4} \approx 41.6$ kilojoules per mole.
:::

::: esercizio The summit of Everest [medio]
On the summit of Everest the pressure is about 0.337 bars. At what temperature does water boil?
>>> soluzione
$1/T = 1/373.15 - (8.314/40{,}700)\ln(0.337/1.013) \approx 0.0029048$: $T \approx 344.3$ kelvins, about 71 degrees.
:::

::: esercizio From ice to vapour [medio]
How much heat does it take to turn 0.50 kilograms of ice at $-20$ degrees into vapour at a hundred degrees, at one atmosphere? What fraction serves for the vaporisation alone?
>>> soluzione
Ice from $-20$ to zero: 20.5 kilojoules; melting: 167; water from zero to a hundred: 209; vaporisation: 1128.5. In all about 1525 kilojoules, of which 74 per cent for the vaporisation.
:::

::: esercizio The ice in the glass [medio]
Fifty grams of ice at zero degrees are put into 300 grams of water at 25 degrees, in an insulated container. Does all the ice melt? What is the final temperature?
>>> soluzione
Cooling the water to zero would release $0.300 \times 4.18 \times 25 \approx 31.4$ kilojoules, more than the 16.7 needed for the melting: all the ice melts. From the balance $0.300 \times 4.18\,(25 - T) = 16.7 + 0.050 \times 4.18\,T$ one obtains $T \approx 10$ degrees.
:::

::: esercizio The humidity of the cabin [medio]
In the cabin of a vehicle, at 22 degrees, the partial pressure of the water vapour is 1.32 kilopascals. What is the relative humidity? At what temperature will a window begin to mist over?
>>> soluzione
$1.32/2.63 \approx 0.50$: 50 per cent. The window mists over below the dew point, the temperature at which the vapour pressure is 1.32 kilopascals: about 11 degrees.
:::

::: esercizio Three points on the diagram [medio]
What state is carbon dioxide in at 25 degrees and 70 bars, at 25 degrees and 50 bars, at 40 degrees and 100 bars?
>>> soluzione
At 25 degrees the vapour pressure of the liquid is 64.3 bars: at 70 bars it is liquid, at 50 bars gaseous. At 40 degrees and 100 bars, beyond the critical point, it is a supercritical fluid.
:::

## Advanced level {#avanzato}

::: esercizio Melting ice with pressure [avanzato]
The melting curve of ice has a slope of about $-135$ bars per degree. What pressure is needed to melt ice at $-1$ degree? And at $-48$?
>>> soluzione
At $-1$ degree about 135 bars. At $-48$ the constant slope would give about 6500 bars, but the straight line stops holding much earlier. Common ice turns into other crystalline phases first, and the minimum of its melting temperature is about $-22$ degrees at about 2100 bars. At $-48$ degrees pressure alone does not melt it.
:::

::: esercizio The frost of the polar winter [avanzato]
In the polar night the ground loses 30 watts per square metre by radiation, balanced by the deposition of carbon dioxide. How many kilograms are deposited every terrestrial day on a square metre, and by how many millimetres does the slab grow?
>>> soluzione
$30 \times 86{,}400/573{,}000 \approx 4.5$ kilograms; with a density of 1560, about 2.9 millimetres a day.
:::

::: esercizio The frost point [avanzato]
Ice has a vapour pressure of 5.03 pascals at $-48$ degrees. With an enthalpy of sublimation of 51.1 kilojoules per mole, calculate the vapour pressure at $-70$ degrees, the typical frost point of the air of {{pianeta}}.
>>> soluzione
$\ln(P_2/5.03) = -(51{,}100/8.314)(1/203.15 - 1/225.15) \approx -2.96$: $P_2 \approx 5.03 \times 0.052 \approx 0.26$ pascals.
:::

::: esercizio Trouton’s rule [avanzato]
Chloroform boils at 61.2 degrees at one atmosphere. Estimate its enthalpy of vaporisation with Trouton’s rule, with an entropy of vaporisation of 87 joules per mole per kelvin.
>>> soluzione
$\Delta H \approx 87 \times 334.35 \approx 29.1$ kilojoules per mole. The measured value is 29.2.
:::

::: esercizio Subliming or melting [avanzato]
Compare the energy needed to obtain a kilogram of water from ice at $-48$ degrees in two ways: warming it and melting it to water at zero degrees, or warming it to $-10$ degrees and subliming it, with an enthalpy of sublimation of 2834 kilojoules per kilogram.
>>> soluzione
First way: $2.05 \times 48 + 334 \approx 432$ kilojoules. Second way: $2.05 \times 38 + 2834 \approx 2912$ kilojoules. Sublimation costs almost seven times as much.
:::
