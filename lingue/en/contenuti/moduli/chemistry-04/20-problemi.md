---
id: m20
titolo: Problems
sottotitolo: Fifteen problems on three levels, from conversions between wavelength and energy to the levels of hydrogen, from matter waves to the Beer-Lambert law
tipo: problemi
livello: applica
minuti: 85
luogo: base
concetti: wavelength, frequency and wavenumber; photons and Planck's energy; energy of a mole of photons; black-body radiation and Wien's law; photoelectric effect; Rydberg formula and series of hydrogen; Bohr model; energy levels and transitions; ionisation energy; de Broglie wavelength; uncertainty principle; particle in a box; absorption spectroscopy and Beer–Lambert law; orders of magnitude
fonti: original problems written for this planet; constants from E. Tiesinga et al., CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; Book of the galaxy, chapter “Atomic levels and spectra”, exercises
---
## The data {#dati}

Planck constant $h = 6.626\cdot10^{-34}\un{J\,s}$, $\hbar = 1.055\cdot10^{-34}\un{J\,s}$; speed of light $c = 2.998\cdot10^{8}\un{m/s}$; Avogadro constant $6.022\cdot10^{23}$ per mole; electronvolt $1.602\cdot10^{-19}$ joules; mass of the electron $9.109\cdot10^{-31}$ kilograms, of the proton $1.673\cdot10^{-27}$ kilograms. Useful combinations: $hc = 1239.84$ electronvolt nanometres; one electronvolt per particle is 96.485 kilojoules per mole. Rydberg constant of hydrogen $1.0968\cdot10^{7}$ per metre; levels of hydrogen $E_n = -13.6\un{eV}/n^2$; for a particle in a one-nanometre box, the electron has $h^2/(8m_eL^2) \simeq 0.376$ electronvolts.

## How to work {#metodo}

Almost all the problems on this planet are solved by moving between three descriptions of the same light: the wavelength, the frequency and the energy of the photon, per particle or per mole. It is worth choosing at once the unit to reason in: electronvolts and nanometres for single atoms, kilojoules per mole for the comparison with chemical bonds, joules and metres when masses and speeds come in. In problems on levels it is worth drawing a diagram of the levels with arrows for the jumps before calculating; in problems on absorption, writing down what is proportional to what.

Two checks almost always hold. The first: a visible photon carries between 1.6 and 3.3 electronvolts, that is, between about 160 and 320 kilojoules per mole; a result very far from this signals a mistake in the units, or else a light outside the visible. The second: for hydrogen no photon emitted by a bound atom can exceed 13.6 electronvolts, that is, have a wavelength below about 91 nanometres.

## Basic level {#base}

::: esercizio The red line [base]
Calculate the frequency and the wavenumber of the hydrogen line measured at 656.28 nanometres.
>>> soluzione
$\nu = c/\lambda \approx 4.57\cdot10^{14}$ hertz; $\tilde\nu = 1/(6.5628\cdot10^{-5}\un{cm}) \approx 15{,}240$ per centimetre.
:::

::: esercizio The diode of the telescopes [base]
Calculate the energy of a 405-nanometre photon in joules, in electronvolts and per mole.
>>> soluzione
$E = hc/\lambda \approx 4.90\cdot10^{-19}$ joules, that is, 3.06 electronvolts and about 295 kilojoules per mole.
:::

::: esercizio A red star [base]
A red dwarf has a surface at 3500 kelvins. Where does the maximum of its emission fall?
>>> soluzione
$\lambda_\mathrm{max} = 2.898\cdot10^{-3}/3500 \approx 828$ nanometres, in the near infrared.
:::

::: esercizio A slow electron [base]
Calculate the de Broglie wavelength of an electron moving at one million metres per second.
>>> soluzione
$\lambda = h/(m_ev) = 6.626\cdot10^{-34}/(9.109\cdot10^{-31} \times 10^{6}) \approx 0.727$ nanometres.
:::

::: esercizio How many lines [base]
A hydrogen gas is excited to the fourth level. How many different lines can it emit? Which belong to the Balmer series?
>>> soluzione
$4 \times 3/2 = 6$ lines. The jumps from 3 to 2 and from 4 to 2 belong to the Balmer series.
:::

## Intermediate level {#medio}

::: esercizio The first Paschen line [medio]
Calculate the wavelength of the transition from $n = 4$ to $n = 3$ of hydrogen. In which region of the spectrum does it fall?
>>> soluzione
$1/\lambda = 1.0968\cdot10^{7}\,(1/9 - 1/16)$, hence $\lambda \approx 1876$ nanometres, in the infrared.
:::

::: esercizio Zinc and sodium [medio]
Ultraviolet light of 300 nanometres strikes a zinc plate, with a work function of 4.3 electronvolts, and a sodium one, with 2.28 electronvolts. From which plate do electrons come out, and with what maximum kinetic energy?
>>> soluzione
The photons carry $1239.84/300 \approx 4.13$ electronvolts: less than the 4.3 of zinc, which does not emit. From sodium electrons come out with a maximum kinetic energy of about 1.85 electronvolts.
:::

::: esercizio The lithium ion [medio]
Calculate the ionisation energy of the ion $\mathrm{Li^{2+}}$ in the ground state, in electronvolts and in kilojoules per mole, and the maximum wavelength of a photon able to ionise it.
>>> soluzione
$13.6 \times 3^2 = 122.4$ electronvolts, about 11,800 kilojoules per mole; $\lambda = 1239.84/122.4 \approx 10.1$ nanometres, in the extreme ultraviolet.
:::

::: esercizio A proton in the nucleus [medio]
A proton is confined in a nucleus about $10^{-14}$ metres wide. Estimate the minimum uncertainty in its speed.
>>> soluzione
$\Delta v \ge \hbar/(2m_p\Delta x) \approx 1.055\cdot10^{-34}/(2 \times 1.673\cdot10^{-27} \times 10^{-14}) \approx 3.2\cdot10^{6}$ metres per second, about one per cent of the speed of light.
:::

::: esercizio A second line [medio]
A reference solution at 2.0 milligrams per litre of a metal gives an absorbance of 0.25. What concentration corresponds to an absorbance of 0.60, if the Beer-Lambert law holds? What fraction of the light passes through that solution?
>>> soluzione
The concentration is proportional to the absorbance: $2.0 \times 0.60/0.25 = 4.8$ milligrams per litre. The transmittance is $10^{-0.60} \approx 0.25$, that is, 25 per cent.
:::

## Advanced level {#avanzato}

::: esercizio Ionising from the second level [avanzato]
What maximum wavelength must a photon have to ionise a hydrogen atom that is in the second level? How much energy is needed for a mole of these atoms?
>>> soluzione
It takes $13.6/4 = 3.40$ electronvolts, that is, $\lambda \le 1239.84/3.40 \approx 365$ nanometres, the limit of the Balmer series. For a mole, about 328 kilojoules.
:::

::: esercizio A molecule in the box [avanzato]
An electron moves along a molecule, treated as a box of 0.80 nanometres. Calculate the wavelength of the transition from the second to the third level.
>>> soluzione
$\Delta E = (9 - 4) \times 0.376/0.80^2 \approx 2.94$ electronvolts, that is, about 422 nanometres, in the violet.
:::

::: esercizio The greenhouse lamp [avanzato]
A fixture with red diodes emits 100 watts of light at 660 nanometres. How many micromoles of photons does it emit per second? How many square metres can it light with 208 micromoles per square metre per second?
>>> soluzione
Each photon carries $3.01\cdot10^{-19}$ joules: $100/3.01\cdot10^{-19} \approx 3.32\cdot10^{20}$ photons a second, that is, about 552 micromoles. They are enough for about 2.7 square metres.
:::

::: esercizio Far from the nucleus [avanzato]
For the $1s$ orbital the probability of finding the electron within a distance $R$ is $1 - e^{-2x}(1 + 2x + 2x^2)$, with $x = R/a_0$. Calculate the probability within $2a_0$ and within half a Bohr radius.
>>> soluzione
For $x = 2$ about 0.76; for $x = 0.5$ about 0.080. Three quarters of the measurements find the electron within two Bohr radii, fewer than one in ten within half a radius.
:::

::: esercizio Lines that get confused [avanzato]
Show that the jump from $n = 6$ to $n = 4$ of the ion $\mathrm{He^+}$ has almost the same energy as the red line of hydrogen. Why did spectroscopists in the early twentieth century attribute some lines of ionised helium to hydrogen?
>>> soluzione
$54.4\,(1/16 - 1/36) \approx 1.889$ electronvolts, equal to $13.6\,(1/4 - 1/9)$. For every jump of hydrogen from $n_2$ to $n_1$ there is a jump of the helium ion from $2n_2$ to $2n_1$ with the same energy, apart from a very small correction due to the mass of the nucleus; in hot stars the two families of lines overlapped.
:::
