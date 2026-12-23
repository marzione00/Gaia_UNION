---
id: m09
titolo: From the string to the atom
sottotitolo: Deriving the levels of a particle in a box and those of the Bohr atom from de Broglie’s hypothesis, and putting the result to the test with coloured molecules
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: particle in a box; de Broglie wavelength; Bohr model; energy levels and transitions; ionisation energy
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 7, example on beta-carotene; H. Kuhn, A quantum-mechanical theory of light absorption of organic dyes and similar compounds, Journal of Chemical Physics 17 (1949) 1198-1212; E. Tiesinga et al., CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; Book of the galaxy, chapter “Atomic levels and spectra”, box “Bohr’s calculation”
---
## What we want to prove {#obiettivo}

In the abandoned workshop of the first base on {{pianeta}}, which the school uses as a classroom for outdoor lessons, a slate blackboard has survived everything. Raffaele Gentile writes three aims on it. To derive the energy levels of a particle closed in a box using only de Broglie’s hypothesis and the idea of a standing wave. To derive with the same reasoning the radii and energies of the Bohr atom, down to the numerical value of the Rydberg constant. To put the first result to the test on real molecules, to see where it works and where it does not. The proof requires only algebra and a few notions of mechanics; its merit is to show where the integers of spectroscopy come from.

## First step: standing waves {#onde}

Consider a particle that can move along a segment of length $L$, with walls it cannot get past, and no force inside. If a wave is associated with the particle, the wave must vanish at the walls, like a string fixed at both ends. The waves that respect this condition contain a whole number of half wavelengths:

$$L = n\,\frac{\lambda_n}{2}\qquad\Longrightarrow\qquad \lambda_n = \frac{2L}{n},\qquad n = 1, 2, 3, \dots$$

The case $n = 0$ is ruled out, because it would correspond to a wave that is zero everywhere, that is, to the absence of the particle.

## Second step: from wavelength to energy {#energia}

For de Broglie the momentum is $p = h/\lambda$, hence $p_n = nh/(2L)$. Inside the box the energy is all kinetic, $E = p^2/(2m)$:

$$E_n = \frac{p_n^2}{2m} = \frac{n^2h^2}{8mL^2}.$$

The result coincides with the exact solution of the Schrödinger equation for the same problem. It contains three consequences. The levels grow as $n^2$. They are the further apart the lighter the particle and the narrower the box. The lowest level has an energy different from zero, the zero-point energy: a confined particle cannot be at rest. For an electron in a one-nanometre box the first level is about 0.376 electronvolts; in a box of half a nanometre, four times as much.

## Third step: the orbit as a closed wave {#bohr}

For the hydrogen atom one supposes, with Bohr, that the electron travels on a circular orbit of radius $r$ around the proton. The associated wave must close after one turn, and the circumference must contain a whole number of wavelengths:

$$2\pi r = n\lambda = \frac{nh}{m_ev}\qquad\Longrightarrow\qquad m_evr = n\hbar.$$

The second condition comes from mechanics: the electrical attraction provides the centripetal force,

$$\frac{e^2}{4\pi\varepsilon_0r^2} = \frac{m_ev^2}{r}.$$

Obtaining $v = n\hbar/(m_er)$ from the first and substituting in the second gives

$$r_n = n^2\,\frac{4\pi\varepsilon_0\hbar^2}{m_ee^2} = n^2a_0.$$

The total energy is the sum of the kinetic and the potential. From the balance of forces the kinetic energy is half the absolute value of the potential energy, and the sum is

$$E_n = -\frac{e^2}{8\pi\varepsilon_0r_n} = -\frac{m_ee^4}{8\varepsilon_0^2h^2}\cdot\frac{1}{n^2}.$$

## Fourth step: the numbers {#numeri}

With the values of the fundamental constants the Bohr radius is $a_0 \simeq 5.2918\cdot10^{-11}$ metres and the energy of the ground state $E_1 \simeq -2.1799\cdot10^{-18}$ joules, that is, $-13.606$ electronvolts. Dividing the absolute value by $hc$ gives the Rydberg constant for an infinitely heavy nucleus, $R_\infty \simeq 1.09737\cdot10^{7}$ per metre.

The proton is not infinitely heavy, and the electron and the proton revolve around their centre of mass. The correction is made by replacing the mass of the electron with the reduced mass of the system, that is, by dividing by $1 + m_e/m_p$: the result is $R_\mathrm{H} \simeq 1.09678\cdot10^{7}$ per metre, the value that the lines of the star gave in the module on the observatory’s data. A constant measured by spectroscopists to six figures comes out of a calculation that uses only the mass and charge of the electron, the mass of the proton, the Planck constant, the speed of light and the permittivity of free space.

## What the proof leaves open {#aperto}

The second result must be read with caution. The reasoning uses circular orbits, a speed and a radius defined at the same instant, that is, the very things the uncertainty principle rules out. That the energies come out exact is partly a stroke of luck of the Coulomb potential: the Schrödinger equation, solved without orbits, gives the same energies with a completely different description of the state, in which the ground state has zero angular momentum where Bohr assigns it $\hbar$. The proof makes the levels and the Rydberg constant plausible; it does not make true the image of the electron going round.

## A test with coloured molecules {#coloranti}

The first result can be put to the test on molecules with a chain of carbon atoms joined alternately by single and double bonds. In these molecules some electrons, called pi electrons, move along the whole chain, and the simplest model treats them as particles in a box as long as the chain. With $N$ pi electrons, arranged two per level, the last occupied level is $n = N/2$, and the first allowed jump takes an electron to the next level:

$$\Delta E = \frac{(N+1)\,h^2}{8m_eL^2}.$$

For butadiene, with four pi electrons and a box of about 0.56 nanometres, the model predicts an absorption around 207 nanometres; the measured value is about 217. For hexatriene, with six electrons and a box of 0.84 nanometres, it predicts about 330 nanometres, against about 260 measured. For beta-carotene, with twenty-two electrons, it predicts over 1300 nanometres, while the molecule absorbs in the blue, around 450.

The model therefore captures the trend, because longer chains absorb at longer wavelengths, and is more and more wrong as the chain grows. The reason is chemical: in long chains single and double bonds keep different lengths, and the electrons meet along the chain a succession of small barriers instead of a flat floor. At the end of the 1940s Hans Kuhn showed that the model works much better for a family of dyes, the cyanines, in which the bonds of the chain all have the same length. It is a general lesson about proofs: a result that is exact for a model is a prediction for nature only in so far as the model resembles it.

## Questions {#esercizi}

::: esercizio A narrower box [base]
Calculate the energy of the first level and of the jump from the first to the second for an electron in a box of 0.5 nanometres. To what wavelength does the jump correspond?
>>> soluzione
$E_1 = 0.376 \times 4 \approx 1.50$ electronvolts; the jump is $3E_1 \approx 4.51$ electronvolts, that is, about 275 nanometres, in the ultraviolet.
:::

::: esercizio The speed in the first orbit [medio]
Use $m_evr = \hbar$ with $r = a_0$ to calculate the speed of the electron in the first Bohr orbit. What fraction of the speed of light does it represent?
>>> soluzione
$v = \hbar/(m_ea_0) \approx 1.055\cdot10^{-34}/(9.109\cdot10^{-31} \times 5.29\cdot10^{-11}) \approx 2.19\cdot10^{6}$ metres per second, about 1/137 of the speed of light.
:::

::: esercizio The helium ion [medio]
Repeat Bohr’s calculation for the ion $\mathrm{He^+}$, in which the nucleus has charge $2e$. How do the radius of the first orbit and the energy of the ground state change?
>>> soluzione
Replacing $e^2$ with $2e^2$ in the attraction, the radius becomes $a_0/2$, about 26.5 picometres, and the energy four times more negative, about $-54.4$ electronvolts.
:::
