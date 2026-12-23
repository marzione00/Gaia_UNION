---
id: m18
titolo: Magnetism, induction and light problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the force on a cable to the displacement current between two discs, by way of the field of a wire, the flux, the transformer, the electron that turns, the solenoid, the generator, the bar on the rails, refraction, the light of the star, the magnet in the tube, the grating and Brewster’s angle
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: magnetic field and Lorentz force; motion of charges in a magnetic field; magnetic forces on currents; sources of the field and Ampère's law; magnetic flux and Faraday's law; Lenz's law and eddy currents; self-inductance and transformers; generators and alternating current; displacement current; electromagnetic waves; energy and Poynting vector; reflection, refraction and Fermat's principle; interference and diffraction; polarisation
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraph “Exercises”; original problems written for this planet
c-qi: flux*1361
c-qe: sqrt(2*flux*1361/(3e8*8.854e-12))
c-qm: 0.015*g*0.20*1000
---
## The data {#dati}

The problems use $\mu_0 = 4\pi \times 10^{-7}$ T·m/A, $\varepsilon_0 = 8.854 \times 10^{-12}$ F/m, $c = 3.00 \times 10^8$ m/s, $e = 1.602 \times 10^{-19}$ C and $m_e = 9.11 \times 10^{-31}$ kg. On {{pianeta}} gravity is {{g|2}} m/s², and the light of the star arrives outside the atmosphere with an intensity of about {{qi|0}} W/m².

## How to check a result {#verifica}

Three habits prevent most of the errors in these problems. Draw the vectors: the magnetic force is perpendicular both to the velocity and to the field, and the right-hand rule decides the direction before any sum. Distinguish the flux from its change: the electromotive force depends on the rate at which the flux changes, and a large, constant flux induces nothing. Check the orders of magnitude: the fields of wires and of the planet are microtesla, those of magnets tenths of a tesla, and visible waves have lengths of a few hundred nanometres.

## Basic level {#base}

::: esercizio The force on the cable [base]
A cable 3.0 m long carries 40 A perpendicular to a field of 0.050 T. What is the force?
>>> soluzione
$F = ILB = 40 \cdot 3.0 \cdot 0.050 = 6.0$ N.
:::

::: esercizio The field of the wire [base]
What field does a wire with 15 A produce 3.0 cm away?
>>> soluzione
$B = 2 \times 10^{-7} \cdot 15/0.030 = 1.0 \times 10^{-4}$ T, that is 100 µT.
:::

::: esercizio The flux [base]
What is the flux of a field of 0.20 T through a loop of 0.30 m² perpendicular to the field?
>>> soluzione
$\Phi = BA = 0.060$ Wb.
:::

::: esercizio The transformer of the lamp [base]
A transformer with 1000 turns on the primary and 50 on the secondary is connected to 230 V. What voltage does the secondary give?
>>> soluzione
$V_2 = 230 \cdot 50/1000 = 11.5$ V.
:::

::: esercizio The wavelength [base]
What wavelength does a 2.4 GHz radio wave have?
>>> soluzione
$\lambda = 3.0 \times 10^8/2.4 \times 10^9 = 0.125$ m.
:::

## Intermediate level {#medio}

::: esercizio The electron that turns [medio]
An electron at $2.0 \times 10^6$ m/s enters perpendicularly a field of 1.0 mT. What is the radius of its path?
>>> soluzione
$r = mv/eB = 9.11 \times 10^{-31} \cdot 2.0 \times 10^6/(1.602 \times 10^{-19} \cdot 10^{-3}) \approx 1.1$ cm.
:::

::: esercizio The solenoid [medio]
A solenoid 25 cm long has 500 turns and carries 3.0 A. What field is there inside it?
>>> soluzione
$n = 2000$ turns/m, and $B = \mu_0 nI \approx 4\pi \times 10^{-7} \cdot 2000 \cdot 3.0 \approx 7.5$ mT.
:::

::: esercizio The generator [medio]
A coil of 50 turns and 0.020 m² rotates at 60 turns per second in a field of 0.40 T. What are the amplitude and the root mean square value of the voltage?
>>> soluzione
$\mathcal{E}_0 = NBA\omega = 50 \cdot 0.40 \cdot 0.020 \cdot 2\pi \cdot 60 \approx 151$ V; the root mean square value is about 107 V.
:::

::: esercizio The bar on the rails [medio]
A bar of 0.40 m slides at 5.0 m/s on rails closed by a 2.0 Ω resistor, in a field of 0.50 T perpendicular to the plane. Find the electromotive force, the current, the braking force and the power dissipated.
>>> soluzione
$\mathcal{E} = BLv = 1.0$ V; $I = 0.50$ A; $F = ILB = 0.10$ N; $P = Fv = \mathcal{E}I = 0.50$ W.
:::

::: esercizio The ray in glass [medio]
A ray of light arrives on a glass of index 1.5 at 40° from the perpendicular. At what angle does it go on in the glass?
>>> soluzione
$\sin\theta_2 = \sin 40°/1.5 \approx 0.43$, and $\theta_2 \approx 25°$.
:::

## Advanced level {#avanzato}

::: esercizio The field of the star’s light [avanzato]
What amplitude does the electric field of the star’s light have outside the atmosphere of the planet, and what amplitude does the magnetic field have?
>>> soluzione
$E_0 = \sqrt{2I/c\varepsilon_0} \approx$ {{qe|0}} V/m, and $B_0 = E_0/c$, a few microtesla.
:::

::: esercizio The magnet in the tube [avanzato]
A magnet of 15 g comes down at a constant speed of 0.20 m/s in a copper tube on the planet. How much power do the eddy currents dissipate in the tube?
>>> soluzione
At constant speed the braking force is equal to the weight, and the power dissipated is the product of the weight and the speed: $mgv \approx$ {{qm|0}} mW.
:::

::: esercizio The grating in the second order [avanzato]
A grating of 500 lines per millimetre is lit with light of 633 nm. At what angle does the second-order line appear?
>>> soluzione
$d = 2.0$ µm and $\sin\theta = 2 \cdot 0.633/2.0 \approx 0.633$: $\theta \approx 39.3°$.
:::

::: esercizio Brewster on glass [avanzato]
What is Brewster’s angle for a glass of index 1.52, and what angle does the refracted ray make with the normal in that condition?
>>> soluzione
$\theta_B = \arctan 1.52 \approx 56.7°$. At Brewster’s angle the reflected ray and the refracted one are perpendicular, and the refracted one makes with the normal $90° - 56.7° \approx 33.3°$.
:::

::: esercizio The current between the discs [avanzato]
Between two circular discs 5.0 cm in radius the electric field grows at the rate of $1.0 \times 10^{12}$ V/(m·s). What is the displacement current, and what magnetic field does it produce at the edge of the discs?
>>> soluzione
$I_s = \varepsilon_0 A\,\mathrm{d}E/\mathrm{d}t = 8.854 \times 10^{-12} \cdot \pi \cdot 0.05^2 \cdot 10^{12} \approx 70$ mA. At the edge, by the Ampère–Maxwell law, $B = \mu_0 I_s/2\pi r \approx 2.8 \times 10^{-7}$ T.
:::
