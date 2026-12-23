---
id: m18
titolo: Photon and quantum problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the photon of the amber lamp to the estimate of the hydrogen atom with the uncertainty principle, by way of the photons of the scanner, the Balmer line, the threshold of sodium, the ground that glows in the infrared, the stopping voltage, the electron of the microscope, the packet, the box, the photons of the star, the backward collision, the tunnel, the molecule that vibrates and the sail pushed by light
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: black-body radiation and Planck's hypothesis; photoelectric effect; energy and momentum of the photon; Compton effect; atomic spectra and energy levels; Bohr model; de Broglie matter waves; uncertainty principle; potential well and quantisation; tunnel effect; quantum harmonic oscillator; hydrogen atom and quantum numbers
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraph “Exercises”; original problems written for this planet
c-lw: 2.898e-3/T*1e6
c-nf: flux*1361/(6.626e-34*3e8/500e-9)/1e21
c-sf: 2*flux*1361*100/3e8*1e4
c-xh: 0.358/(8.617e-5*T)
c-fp: 100*flux
---
## The data {#dati}

The problems use $h = 6.626 \times 10^{-34}$ J·s, $\hbar = 1.055 \times 10^{-34}$ J·s, $c = 3.00 \times 10^8$ m/s, $e = 1.602 \times 10^{-19}$ C, $m_e = 9.11 \times 10^{-31}$ kg, $k_B = 8.617 \times 10^{-5}$ eV/K and $hc \approx 1240$ eV·nm. On {{pianeta}} the mean temperature of the ground is about {{T|0}} K, and the light of the star arrives outside the atmosphere with an intensity equal to about {{fp|0}}% of what Earth receives from the Sun, which is 1361 W/m².

## How to check a result {#verifica}

Three checks unmask almost all the errors in these problems. Go over to electronvolts as soon as possible: with the rule of 1240 eV·nm the energies of visible photons fall between 1.7 and 3.1 eV, and a result of thousands of electronvolts for a coloured light points to a wrong exponent. Compare every energy with the threshold that counts, the work function, the band gap or the difference between two levels, before deciding whether a process happens. Check the scales: atoms measure tenths of a nanometre, electrons in atoms have energies of electronvolts and speeds much lower than that of light, and an electron that turns out faster than light calls for the relativistic formula or for the calculation to be done again.

## Basic level {#base}

::: esercizio The photon of the amber lamp [base]
How much energy, in electronvolts and in joules, does a photon of 590 nm carry?
>>> soluzione
$E = 1240/590 \approx 2.10$ eV $\approx 3.37 \times 10^{-19}$ J.
:::

::: esercizio The photons of the scanner [base]
How many photons per second does a 1.0 mW laser at 1550 nm emit?
>>> soluzione
$E = 1240/1550 = 0.80$ eV $= 1.28 \times 10^{-19}$ J, and $N = 10^{-3}/1.28 \times 10^{-19} \approx 7.8 \times 10^{15}$ per second.
:::

::: esercizio The light-blue Balmer line [base]
Calculate the wavelength of the photon emitted by hydrogen in the jump from $n = 4$ to $n = 2$.
>>> soluzione
$\Delta E = 13.6 \times (1/4 - 1/16) = 2.55$ eV, and $\lambda = 1240/2.55 \approx 486$ nm.
:::

::: esercizio The threshold of sodium [base]
Sodium has a work function of 2.28 eV. What is the threshold wavelength?
>>> soluzione
$\lambda_0 = 1240/2.28 \approx 544$ nm, in the green.
:::

::: esercizio The ground that glows [base]
At what wavelength does the ground of the planet emit most strongly?
>>> soluzione
$\lambda_{\max} = 2.898 \times 10^{-3}/T \approx$ {{lw|1}} µm, in the thermal infrared.
:::

## Intermediate level {#medio}

::: esercizio The stopping voltage [medio]
Light of 254 nm falls on sodium. What stopping voltage is measured?
>>> soluzione
$h\nu = 1240/254 \approx 4.88$ eV, $K_{\max} = 4.88 - 2.28 = 2.60$ eV, so $V_s = 2.60$ V.
:::

::: esercizio The electron of the microscope [medio]
What is the wavelength of an electron accelerated by 10 kV, neglecting relativistic effects?
>>> soluzione
$p = \sqrt{2meV} = \sqrt{2 \times 9.11 \times 10^{-31} \times 1.602 \times 10^{-15}} \approx 5.40 \times 10^{-23}$ kg·m/s, and $\lambda = h/p \approx 1.23 \times 10^{-11}$ m, that is 12.3 pm. The relativistic correction reduces it by about 0.5%.
:::

::: esercizio The packet [medio]
An electron is localised to within 1.0 nm. What is the minimum uncertainty in its velocity?
>>> soluzione
$\Delta v = \hbar/(2m\Delta x) = 1.055 \times 10^{-34}/(2 \times 9.11 \times 10^{-31} \times 10^{-9}) \approx 5.8 \times 10^{4}$ m/s.
:::

::: esercizio The two-nanometre box [medio]
An electron is shut in an infinite well 2.0 nm wide. Calculate the energy of the ground state and the wavelength of the photon emitted in the jump from the second to the first level.
>>> soluzione
$E_1 = h^2/(8mL^2) = (6.626 \times 10^{-34})^2/(8 \times 9.11 \times 10^{-31} \times 4.0 \times 10^{-18}) \approx 1.51 \times 10^{-20}$ J $\approx 0.094$ eV. The jump is $3E_1 \approx 0.28$ eV, and $\lambda \approx 1240/0.28 \approx 4.4$ µm.
:::

::: esercizio The photons of the star [medio]
Supposing that all the light of the star arrives at 500 nm, how many photons per second does one square metre receive outside the atmosphere of the planet?
>>> soluzione
A photon of 500 nm carries $3.98 \times 10^{-19}$ J; dividing the intensity by this energy we obtain about {{nf|1}} × $10^{21}$ photons per second.
:::

## Advanced level {#avanzato}

::: esercizio The backward collision [avanzato]
An X-ray photon of 50.0 pm is scattered at 180 degrees by a free electron. Calculate the new wavelength and the energy given up to the electron.
>>> soluzione
$\Delta\lambda = 2h/mc = 4.86$ pm, so $\lambda' = 54.9$ pm. The energies are $1240/0.0500 = 24.8$ keV and $1240/0.0549 \approx 22.6$ keV: the electron receives about 2.2 keV.
:::

::: esercizio The tip of the tunnelling microscope [avanzato]
An electron tunnels through a barrier 4.0 eV higher than its energy. By what factor does the probability of crossing, $T \approx e^{-2\kappa a}$, change if the thickness grows by 0.10 nm?
>>> soluzione
$\kappa = \sqrt{2m \times 4.0\ \text{eV}}/\hbar = \sqrt{2 \times 9.11 \times 10^{-31} \times 6.41 \times 10^{-19}}/1.055 \times 10^{-34} \approx 1.02 \times 10^{10}$ m⁻¹. The factor is $e^{-2 \times 1.02 \times 10^{10} \times 10^{-10}} = e^{-2.05} \approx 1/7.7$: the current decreases by a factor of almost eight for every tenth of a nanometre.
:::

::: esercizio The molecule that vibrates [avanzato]
The vibration of the hydrogen chloride molecule has a quantum of 0.358 eV. What fraction of the molecules is in the first excited state at the mean temperature of the planet?
>>> soluzione
$\Delta E/kT \approx$ {{xh|1}}, and $e^{-18.5} \approx 10^{-8}$: in practice all the molecules are in the ground state, and vibrate only with the zero-point energy.
:::

::: esercizio The sail pushed by light [avanzato]
A perfectly reflecting sail of 100 m² is turned towards the star, in the orbit of the planet. What force does light exert on it?
>>> soluzione
On reflection the momentum of light is reversed, and the pressure is $2I/c$. The force is $F = 2IA/c \approx$ {{sf|1}} × $10^{-4}$ N, comparable to the weight of a couple of grains of rice on Earth.
:::

::: esercizio The estimated atom [avanzato]
An electron confined within a distance $r$ of the proton has a momentum of the order of $\hbar/r$. Write the total energy as a function of $r$, find the radius that makes it smallest and the minimum value.
>>> soluzione
$E(r) = \hbar^2/(2mr^2) - ke^2/r$. Setting the derivative to zero, $r = \hbar^2/(mke^2) = a_0 \approx 0.053$ nm, and $E_{\min} = -ke^2/(2a_0) \approx -13.6$ eV: the estimate gives back exactly the ground state of hydrogen.
:::
