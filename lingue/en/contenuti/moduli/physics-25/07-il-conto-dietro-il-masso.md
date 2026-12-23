---
id: m07
titolo: The calculation behind the boulder
sottotitolo: Proof written on a slate in the shelter of a large isolated boulder, while the observatory waits for an eclipse, where an astronomer derives from Bohr’s model the radius of the hydrogen atom, its energies, the speed of the electron and the formula for the spectral lines, checks it with the shift of the lines of deuterium and with the correspondence principle and points out what the model leaves unexplained
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:masso
concetti: Bohr model; atomic spectra and energy levels; de Broglie matter waves; hydrogen atom and quantum numbers
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraph “From Bohr’s atom to matter waves”, with the sections “Atomic spectra and empirical quantisation” and “De Broglie relations”, and paragraph “Three dimensions, angular momentum and atoms”, section “Hydrogen atom”
---
## The wait {#attesa}

The Gios boulder is a block of dark rock as large as a house, left by an ancient glacier in the middle of the plain. The astronomers of the observatory use it as shelter from the wind when they are waiting for an eclipse on {{pianeta}}. Mireille Fontaine has a small slate with her, and Ottavia Carrara asks her where the formula $-13.6\ \text{eV}/n^2$ comes from, which appears in every discussion of spectra. Mireille answers that two hypotheses and a page of calculations are enough, and begins to write.

## The two hypotheses {#ipotesi}

The first hypothesis is classical. The electron, of mass $m$ and charge $-e$, travels on a circular orbit of radius $r$ around the proton, and the electric force acts as the centripetal force:

$$\frac{mv^2}{r} = \frac{ke^2}{r^2}.$$

The second hypothesis is quantum. In the form that de Broglie gave it, the electron’s wave has to close on itself along the orbit, like a string closed in a ring, and so the circumference must contain a whole number of wavelengths:

$$2\pi r = n\lambda = n\,\frac{h}{mv}, \qquad n = 1, 2, 3, \dots$$

which is equivalent to saying that the angular momentum is a whole multiple of $\hbar = h/2\pi$:

$$mvr = n\hbar.$$

Bohr, in 1913, had introduced this condition directly, without the image of the wave, which came eleven years later.

## The radius {#raggio}

From the second hypothesis $v = n\hbar/(mr)$. Substituting in the first:

$$\frac{m}{r}\left(\frac{n\hbar}{mr}\right)^2 = \frac{ke^2}{r^2} \quad\Longrightarrow\quad r_n = n^2\,\frac{\hbar^2}{mke^2} = n^2 a_0.$$

The Bohr radius $a_0$ is

$$a_0 = \frac{(1.055 \times 10^{-34})^2}{9.109 \times 10^{-31} \times 8.988 \times 10^{9} \times (1.602 \times 10^{-19})^2} \approx 5.29 \times 10^{-11}\ \text{m}.$$

The permitted orbits grow as $n^2$: the second has a radius four times that of the first, the third nine times.

## The energy {#energia}

The total energy is the sum of the kinetic energy and the electric potential energy. From the first hypothesis $mv^2 = ke^2/r$, so the kinetic energy is $ke^2/(2r)$, half the absolute value of the potential energy $-ke^2/r$. The sum is

$$E_n = -\frac{ke^2}{2r_n} = -\frac{ke^2}{2a_0}\,\frac{1}{n^2} = -\frac{mk^2e^4}{2\hbar^2}\,\frac{1}{n^2}.$$

With the numerical values, $ke^2/(2a_0) \approx 2.18 \times 10^{-18}$ J, that is 13.6 eV. Here is the formula that Ottavia was looking for:

$$E_n = -\frac{13.6\ \text{eV}}{n^2}.$$

The energy is negative because the electron is bound: to free it from the ground state 13.6 eV are needed, the ionisation energy of hydrogen, which coincides with the measured one.

## The speed {#velocita}

From the condition on the angular momentum and from the radius we obtain

$$v_n = \frac{ke^2}{n\hbar} = \frac{\alpha c}{n}, \qquad \alpha = \frac{ke^2}{\hbar c} \approx \frac{1}{137}.$$

In the ground state the electron moves at about $2.19 \times 10^{6}$ metres per second, less than a hundredth of the speed of light. The pure number $\alpha$, the fine-structure constant, measures how strong the electromagnetic interaction is, and its small value justifies the use of non-relativistic mechanics in the hydrogen atom. One turn of the innermost orbit lasts about $1.5 \times 10^{-16}$ seconds.

## The lines {#righe}

When the electron passes from a level $n_i$ to a lower level $n_f$, it emits a photon with an energy equal to the difference:

$$\frac{hc}{\lambda} = E_{n_i} - E_{n_f} \quad\Longrightarrow\quad \frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = \frac{mk^2e^4}{4\pi\hbar^3 c}.$$

The constant that appears in front of the bracket is about $1.097 \times 10^{7}$ per metre, the value that Rydberg had obtained from spectroscopic measurements without knowing its origin. For the red Balmer line, from $n = 3$ to $n = 2$, we obtain $1/\lambda = 1.097 \times 10^{7} \times (1/4 - 1/9)$, that is $\lambda \approx 656$ nm, the line that Mireille sees every night in the spectrum of the star.

## The series {#serie}

The formula for the lines gathers the transitions into families, one for each arrival level. The lines that end in the ground state, $n_f = 1$, form the Lyman series, all in the ultraviolet, between 122 nanometres and the limit of 91 nanometres. Those that end in $n_f = 2$ form the Balmer series, the only one that falls largely in the visible, from the red line at 656 nanometres to the limit of 365. Those that end in $n_f = 3$ form the Paschen series, in the infrared, between 1875 and 820 nanometres. Balmer found his formula in 1885 for the visible lines; the Lyman and Paschen series were observed at the beginning of the twentieth century, in the positions predicted by Rydberg’s general formula.

Mireille explains that in the spectrum of the planet’s star, of type F, the Balmer lines are intense. To absorb them the hydrogen of the stellar atmosphere must have many atoms in the level $n = 2$, ten electronvolts above the ground state, and this happens only in atmospheres that are hot enough: the intensity of the Balmer lines is one of the thermometers with which astronomers classify stars.

## The test of deuterium {#deuterio}

In the calculations the proton has stayed still, as if it had infinite mass. In reality electron and proton rotate around their centre of mass, and in the formulas the mass of the electron has to be replaced with the reduced mass $\mu = mM/(m + M)$, smaller by about one part in 1836. In heavy hydrogen, deuterium, the nucleus has almost twice the mass, the reduced mass is slightly larger and the lines shift a little towards the blue: the red line goes from about 656.28 to about 656.10 nanometres. It was the search for this very shift that allowed Harold Urey and his collaborators to discover deuterium, at the beginning of the 1930s.

## The correspondence principle {#corrispondenza}

A classical electron going round an orbit radiates at the frequency of its motion. For large $n$, the jump between the level $n$ and the level $n - 1$ produces a photon of frequency

$$\nu \approx \frac{1}{h}\,\frac{dE_n}{dn} = \frac{2 \times 13.6\ \text{eV}}{h\,n^3},$$

and the classical orbital frequency $v_n/(2\pi r_n)$ gives, with the expressions found above, exactly the same value. For large orbits the quantum model reproduces classical physics, as Bohr had required.

## Ions with a single electron {#ioni}

If the nucleus has charge $Ze$, it is enough to replace $e^2$ with $Ze^2$ in the force: the radii become $n^2 a_0/Z$ and the energies $-13.6\ Z^2/n^2$ electronvolts. The helium ion with a single electron has a ground state at $-54.4$ eV, and its lines were observed in stars before they were recognised as ionised helium.

## What remains to be explained {#resta}

Ottavia observes that the page of calculations has reproduced the spectrum of hydrogen almost perfectly. Mireille adds the list of what is missing: the model works only with one electron, predicts for the ground state an angular momentum $\hbar$ where full quantum mechanics gives zero, ignores spin and the fine structure of the lines, and leaves unexplained the intensities of the lines and the reasons why an electron on a circular orbit should stop radiating. Schrödinger’s equation solves all these problems and keeps Bohr’s energies.

## Summary {#riassunto}

With the electric force as the centripetal force and with the condition that the electron’s wave closes on the orbit, the permitted radii are $n^2 a_0$, with $a_0 \approx 0.0529$ nm, and the energies are $-13.6\ \text{eV}/n^2$. The speed in the ground state is $\alpha c$, with $\alpha \approx 1/137$. The differences between the levels give Rydberg’s formula with the measured constant, and the red line at 656 nm. The reduced mass explains the shift of the lines of deuterium, the correspondence principle links the model to classical physics for large $n$, and ions with a single electron follow the same formulas with the charge $Z$. The model fails with more electrons, with spin and with the angular momentum of the ground state.

## Check questions {#controllo}

::: esercizio The first Lyman line [base]
Calculate the wavelength of the photon emitted in the jump from $n = 2$ to $n = 1$.
>>> soluzione
$\Delta E = 13.6 \times (1 - 1/4) = 10.2$ eV, and $\lambda = 1240/10.2 \approx 122$ nm, in the ultraviolet.
:::

::: esercizio A giant atom [medio]
How large is a hydrogen atom with its electron in the state $n = 100$, and how much energy is needed to ionise it?
>>> soluzione
$r = 10^4 a_0 \approx 0.53\ \mu$m: the atom is about one micrometre wide, as much as a bacterium. The ionisation energy is $13.6/10^4 = 1.36$ meV.
:::

::: esercizio The Balmer limit [medio]
What is the longest wavelength that can ionise a hydrogen atom that is in the state $n = 2$?
>>> soluzione
At least $13.6/4 = 3.4$ eV are needed, so $\lambda \le 1240/3.4 \approx 365$ nm.
:::

::: esercizio The lithium ion [avanzato]
Calculate the radius of the ground orbit and the ionisation energy of the lithium ion with a single electron, $Z = 3$.
>>> soluzione
$r_1 = a_0/3 \approx 0.018$ nm and $E_1 = -13.6 \times 9 \approx -122$ eV: about 122 eV are needed to tear off the last electron.
:::

::: esercizio The reduced mass [avanzato]
By what percentage does the Rydberg constant change in going from the mass of the electron to the reduced mass of hydrogen?
>>> soluzione
$\mu/m = 1/(1 + m/M) \approx 1 - 1/1836$, so the constant decreases by about 0.054%, from $1.0974 \times 10^{7}$ to $1.0968 \times 10^{7}$ per metre.
:::
