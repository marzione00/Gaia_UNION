---
id: m18
titolo: Electric potential and energy problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the accelerated electron to the capacitor of the membrane, by way of the field between two plates, the potential of two charges, capacitors in series and in parallel, the gradient of a potential, the sphere in dense air, the dielectric inserted with and without a generator and the capacitance of the planet
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: work of the field and conservative force; electric potential energy; potential and potential difference; potential of point charges; field as the gradient of the potential; electronvolt; capacity; parallel-plate capacitor; capacitors in series and in parallel; energy of the capacitor; energy density of the electric field; dielectrics and dielectric constant; dielectric strength and discharge in gases
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraph “Exercises”; original problems written for this planet
c-pc: 4*pi*8.854e-12*R*1000*1e3
c-pq: 4*pi*8.854e-12*R*1000*1e6
c-pn: 1e4*g*80/(0.5*3000*2.7^2)
---
## The data {#dati}

The problems use $k = 8.99 \times 10^9$ N·m²/C², $\varepsilon_0 = 8.854 \times 10^{-12}$ F/m, $e = 1.602 \times 10^{-19}$ C and $m_e = 9.109 \times 10^{-31}$ kg. The planet has a radius of {{R|0}} km and a gravity of {{g|2}} m/s²; its air, in a uniform field, breaks down at around 19 MV/m for distances of a few centimetres.

## How to check a result {#verifica}

Every result deserves a check before it is written out in fair copy. The sign: a negative charge that rises in potential loses potential energy. The units: microfarads, nanofarads and kilovolts must be converted before multiplying, and an energy in electronvolts is turned into joules by multiplying by the elementary charge. The inequalities: the capacitance of capacitors in series is smaller than the smallest, that in parallel larger than the largest. The squares: when the voltage of a capacitor doubles its energy quadruples.

## Basic level {#base}

::: esercizio The electron in the tube [base]
An electron starts from rest and crosses a potential difference of 25 kV. What kinetic energy does it acquire, in electronvolts and in joules?
>>> soluzione
25 keV, that is $2.5 \times 10^4 \cdot 1.602 \times 10^{-19} \approx 4.0 \times 10^{-15}$ J.
:::

::: esercizio The field between the plates [base]
Between two parallel plates 3.0 mm apart there is a voltage of 1200 V. What is the field, assumed uniform?
>>> soluzione
$E = 1200/0.0030 = 4.0 \times 10^5$ V/m.
:::

::: esercizio A parallel-plate capacitance [base]
Two plates of 0.020 m² are 0.50 mm apart and separated by a plastic with $\varepsilon_r = 2.2$. What is the capacitance?
>>> soluzione
$C = 2.2 \cdot 8.854 \times 10^{-12} \cdot 0.020/5.0 \times 10^{-4} \approx 7.8 \times 10^{-10}$ F, that is 0.78 nF.
:::

::: esercizio The energy of a capacitor [base]
How much energy does a capacitor of 470 µF charged to 50 V store?
>>> soluzione
$U = \frac12 \cdot 470 \times 10^{-6} \cdot 50^2 \approx 0.59$ J.
:::

::: esercizio Three capacitors in parallel [base]
Capacitors of 2, 3 and 5 µF are connected in parallel at 10 V. What is the equivalent capacitance, and what charge does the set carry?
>>> soluzione
$C = 10$ µF; $Q = CV = 100$ µC, divided into 20, 30 and 50 µC.
:::

## Intermediate level {#medio}

::: esercizio The potential of two charges [medio]
A charge of $+4.0$ nC is at $x = 0$ and one of $-2.0$ nC at $x = 0.30$ m. What is the potential at $x = 0.10$ m?
>>> soluzione
$V = k(4.0 \times 10^{-9}/0.10 - 2.0 \times 10^{-9}/0.20) = 8.99 \times 10^9 \cdot 3.0 \times 10^{-8} \approx 270$ V.
:::

::: esercizio The work to bring it there [medio]
What work is needed to bring a charge of 1.0 µC slowly from infinity to the point of the previous problem?
>>> soluzione
$W = qV = 10^{-6} \cdot 270 = 2.7 \times 10^{-4}$ J.
:::

::: esercizio Two capacitors in series [medio]
Capacitors of 6.0 and 3.0 µF are connected in series at 90 V. Find the equivalent capacitance and the charge, voltage and energy of each.
>>> soluzione
$C = 2.0$ µF and $Q = 180$ µC on both. The voltages are $Q/C$: 30 V on the first and 60 V on the second. The energies $\frac12QV$: 2.7 mJ and 5.4 mJ, in all 8.1 mJ, equal to $\frac12 \cdot 2 \times 10^{-6} \cdot 90^2$.
:::

::: esercizio The sphere in dense air [medio]
What maximum potential can a sphere 10 cm in radius reach in the air of the planet, and what in the air of Earth with 3 MV/m?
>>> soluzione
$V_{\max} = E R$: $1.9 \times 10^7 \cdot 0.10 = 1.9$ MV on the planet, $3 \times 10^5$ V on Earth.
:::

::: esercizio The gradient [medio]
In a region the potential is $V(x, y) = 3x^2 - 2y$ volts, with the coordinates in metres. Find the field at the point $(1, 2)$ and its magnitude.
>>> soluzione
$E_x = -\partial V/\partial x = -6x = -6$ V/m, $E_y = -\partial V/\partial y = +2$ V/m. The magnitude is $\sqrt{36+4} \approx 6.3$ V/m.
:::

## Advanced level {#avanzato}

::: esercizio Energy at the limit [avanzato]
A parallel-plate capacitor with plates of 0.10 m² at 2.0 mm, in the air of the planet, is charged up to a field of 19 MV/m. How much energy does it contain, and what voltage does it have?
>>> soluzione
$u = \frac12\varepsilon_0E^2 \approx 1.6$ kJ/m³; the volume is $2 \times 10^{-4}$ m³, and $U \approx 0.32$ J. The voltage is $Ed = 38$ kV.
:::

::: esercizio The dielectric inserted [avanzato]
A capacitor of 10 nF is charged to 100 V. A dielectric with $\varepsilon_r = 3$ is inserted between the plates. How do the charge, voltage and energy change if the capacitor stays connected to the generator, and if instead it had been disconnected from it?
>>> soluzione
Connected: the voltage stays 100 V, the charge triples from 1 to 3 µC, the energy triples from 50 to 150 µJ, and the generator supplies twice that increase, 200 µJ, because part of the work pulls the dielectric between the plates. Disconnected: the charge stays 1 µC, the voltage goes down to 33 V and the energy to about 17 µJ; the difference is the work done by the field to draw in the dielectric.
:::

::: esercizio The capacitance of the planet [avanzato]
Treating the planet as an isolated conducting sphere of radius {{R|0}} km, what is its capacitance, and what charge would be needed to raise its potential by a million volts?
>>> soluzione
$C = 4\pi\varepsilon_0R \approx$ {{pc|2}} mF; $Q = CV \approx$ {{pq|0}} C.
:::

::: esercizio The cells of the goods lift [avanzato]
How many cells of 3000 F and 2.7 V are needed, on the planet, to store the energy required to raise a 10 t container by 80 m?
>>> soluzione
Each cell contains $\frac12 \cdot 3000 \cdot 2.7^2 \approx 1.09 \times 10^4$ J; the energy is $mgh = 10^4 \cdot g \cdot 80$. About {{pn|0}} cells are needed.
:::

::: esercizio The energy of the membrane [avanzato]
A cell membrane of 5 nm with a relative permittivity of 2.1 is crossed by a potential of 70 mV. What is the energy density of the field in the membrane?
>>> soluzione
$E = 0.07/5 \times 10^{-9} = 1.4 \times 10^7$ V/m; in the dielectric $u = \frac12\varepsilon_r\varepsilon_0E^2 \approx \frac12 \cdot 2.1 \cdot 8.854 \times 10^{-12} \cdot 1.96 \times 10^{14} \approx 1.8$ kJ/m³, close to that of the planet’s air at the limit of breakdown.
:::
