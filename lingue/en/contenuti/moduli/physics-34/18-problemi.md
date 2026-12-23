---
id: m18
titolo: Problems of induction and circuits on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the flux through a frame to the energy that oscillates in a circuit, by way of the average electromotive force, the sliding bar, the time constant, the radio, the energy of a coil, the transformer, the impedance at 50 hertz, the loop of the grid, the band of a receiver, the torque of the alternator, the depth of the sounding, the image frequency and the cable in space
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: Faraday's law; Lenz's law; induced electric fields; motional electromotive force; inductance and RL circuits; energy of the magnetic field; mutual inductance and transformers; LC oscillations; resonance and quality factor; alternating current and impedance; radio receivers; induction sounding
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraph “Exercises”; original problems written for this planet
---
## The data {#dati}

The problems use the permeability of vacuum $\mu_0 = 4\pi\times10^{-7}$ T·m/A. The electricity grid of {{colonia}} works at 50 Hz, with 230 V effective in the houses and 3000 V in the long cables to the stations. The planet, with a radius of {{R|0}} km, has no global magnetic field; what reaches the ground is the field of the stellar wind, a few tens of nanotesla, constantly changing. A layer of salty water with a conductivity of about 2 S/m lies between 20 and 30 km below the Nemo outpost.

## How to check a result {#verifica}

In induction problems it is best to check first of all that something changes: if flux, area and orientation stay constant, the electromotive force must come out as zero, and a result different from zero signals an error in the setting-up. Then the direction, with Lenz’s law: the induced current must oppose the variation, and whoever moves a magnet or a loop must do work. In alternating-current circuits the most useful check concerns the reactances: that of the coil grows with the frequency, that of the capacitor falls, and at resonance they must be equal. Finally the energy: in a circuit without resistance the sum of the energies of the capacitor and the coil stays constant, and the average power dissipated must coincide with $RI_{\rm eff}^2$.

One last check concerns the units. One henry times one ampere per second gives one volt; one henry divided by one ohm gives one second; the square root of one henry times one farad gives one second. If a time constant comes out in ohms or a frequency in henries, some step has lost a quantity.

## Basic level {#base}

::: esercizio The flux of the frame [base]
A square frame 30 cm on a side is perpendicular to a uniform field of 0.50 T. What is the flux?
>>> soluzione
$\Phi_B = BA = 0.50\times0.090 = 0.045$ Wb.
:::

::: esercizio The average electromotive force [base]
A coil of 500 turns is crossed by a flux of $2.0\times10^{-3}$ Wb per turn, which drops to zero in 40 ms. What is, on average, the induced electromotive force?
>>> soluzione
$|\mathcal E| = N\,\Delta\Phi/\Delta t = 500\times2.0\times10^{-3}/0.040 = 25$ V.
:::

::: esercizio The fast bar [base]
A bar 0.50 m long slides at 4.0 m/s perpendicular to a field of 0.20 T. What electromotive force appears between its ends?
>>> soluzione
$\mathcal E = B\ell v = 0.20\times0.50\times4.0 = 0.40$ V.
:::

::: esercizio The coil of the valve [base]
A coil of 0.12 H with 6.0 Ω is connected to 12 V. What is the time constant and what current does it reach in the steady state?
>>> soluzione
$\tau = L/R = 0.12/6.0 = 0.020$ s and $I = 12/6.0 = 2.0$ A.
:::

::: esercizio The school radio [base]
To what frequency does a circuit with 50 µH and 200 pF tune?
>>> soluzione
$f_0 = 1/(2\pi\sqrt{5\times10^{-5}\times2\times10^{-10}}) = 1/(2\pi\times10^{-7}) \approx 1.6$ MHz.
:::

## Intermediate level {#medio}

::: esercizio The energy of the field [medio]
Inside a solenoid the field is 0.10 T in a volume of $2.0\times10^{-3}$ m³. How much energy does the field contain?
>>> soluzione
$u = B^2/(2\mu_0) = 0.010/(2\times1.257\times10^{-6}) \approx 4.0\times10^{3}$ J/m³, and $U = 4.0\times10^{3}\times2.0\times10^{-3} \approx 8.0$ J.
:::

::: esercizio The power supply [medio]
A transformer brings the 230 V of the grid to 12 V, with 1150 turns on the primary. How many turns does the secondary have? If the secondary supplies 5.0 A, what current does the primary draw?
>>> soluzione
$N_2 = 1150\times12/230 = 60$ turns. Power is conserved: $I_1 = 5.0\times12/230 \approx 0.26$ A.
:::

::: esercizio The impedance at 50 hertz [medio]
A series circuit has 40 Ω, 0.10 H and 50 µF and is connected to 230 V effective at 50 Hz. Work out the reactances, the impedance, the effective current, the power factor and the average power.
>>> soluzione
$X_L = 2\pi\times50\times0.10 \approx 31.4$ Ω, $X_C = 1/(2\pi\times50\times5\times10^{-5}) \approx 63.7$ Ω, $Z = \sqrt{40^2 + 32.3^2} \approx 51.4$ Ω. $I = 230/51.4 \approx 4.47$ A, $\cos\phi = 40/51.4 \approx 0.78$, $P = 230\times4.47\times0.78 \approx 800$ W, equal to $RI^2$.
:::

::: esercizio The loop of the grid [medio]
A ring of the colony’s cables encloses an area of 4.0 km². During a gust of the stellar wind the field perpendicular to the ground changes by 40 nT in 20 s. What average electromotive force is induced in the ring?
>>> soluzione
$\mathcal E = A\,\Delta B/\Delta t = 4.0\times10^{6}\times4.0\times10^{-8}/20 = 8.0\times10^{-3}$ V, about 8 mV.
:::

::: esercizio The band of the receiver [medio]
A circuit has 100 µH, 250 pF and 4.0 Ω. Work out the resonance frequency, the quality factor and the bandwidth.
>>> soluzione
$f_0 = 1/(2\pi\sqrt{2.5\times10^{-14}}) \approx 1.01$ MHz; $Q = \sqrt{10^{-4}/2.5\times10^{-10}}/4.0 \approx 632/4.0 \approx 158$; band $f_0/Q \approx 6.4$ kHz.
:::

## Advanced level {#avanzato}

::: esercizio The torque of the alternator [avanzato]
The standby alternator supplies 5.0 kW turning at 3000 revolutions per minute. What torque must be applied by the engine that drives it, neglecting losses? Why does the engine speed up when the load is disconnected?
>>> soluzione
$\omega = 3000\times2\pi/60 \approx 314$ rad/s and $\tau = P/\omega \approx 16$ N·m. Without a load no current flows in the coils, the Lenz force that brakes the rotor disappears and the engine, which is still pushing, speeds up.
:::

::: esercizio The depth of the sounding [avanzato]
In the salty water under Nemo, with 2.0 S/m, how far does an oscillation of the field with a period of 100 s penetrate? What period would be needed to penetrate 25 km in the same material?
>>> soluzione
$\omega = 2\pi/100 \approx 0.0628$ rad/s, $\delta = \sqrt{2/(4\pi\times10^{-7}\times2.0\times0.0628)} \approx 3.6$ km. For $\delta = 25$ km one needs $\omega = 2/(\mu_0\sigma\delta^2) \approx 1.27\times10^{-3}$ rad/s, that is a period of about 4900 s, almost an hour and a half.
:::

::: esercizio The image frequency [avanzato]
A superheterodyne with an intermediate frequency of 455 kHz tunes to 7.200 MHz with the local oscillator above the signal. What is the frequency of the oscillator? Which other frequency gives the same difference, and how is it kept out?
>>> soluzione
The oscillator works at 7.655 MHz. A signal at $7.655 + 0.455 = 8.110$ MHz also gives a difference of 455 kHz: it is the image frequency, and it is kept out with a resonant input circuit tuned to the signal, selective enough to weaken 8.11 MHz.
:::

::: esercizio The cable in space [avanzato]
A satellite in orbit around the Earth at 7.5 km/s trails a conducting cable 20 km long, perpendicular to the motion and to the Earth’s field of 30 µT. What electromotive force appears between the ends? Why would a similar cable around {{pianeta}} give almost nothing?
>>> soluzione
$\mathcal E = B\ell v = 3.0\times10^{-5}\times2.0\times10^{4}\times7.5\times10^{3} = 4.5\times10^{3}$ V. {{pianeta}} has no global field, and with the few tens of nanotesla of the stellar wind the electromotive force would be a thousand times smaller, a few volts.
:::

::: esercizio The oscillating energy [avanzato]
A 1.0 nF capacitor charged to 10 V is connected to a 100 µH coil with 2.0 Ω. What is the greatest current in the first oscillations? In how long does the energy fall to $1/e$, and how many oscillations does the circuit make in that time?
>>> soluzione
From $\tfrac12CV^2 = \tfrac12LI^2$ one has $I = V\sqrt{C/L} = 10\times\sqrt{10^{-5}} \approx 32$ mA. The energy falls as $e^{-Rt/L}$, with $L/R = 50$ µs. The frequency is about 503 kHz, and in 50 µs the circuit makes about 25 oscillations.
:::
